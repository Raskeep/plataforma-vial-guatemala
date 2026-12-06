import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { FastifyInstance } from 'fastify';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { z } from 'zod';

const ALLOWED_VOICES = [
  'es-GT-MartaNeural',
  'es-GT-AndresNeural',
  'es-MX-DaliaNeural',
  'es-MX-JorgeNeural',
] as const;

type AllowedVoice = (typeof ALLOWED_VOICES)[number];

const ttsBodySchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, 'El texto es requerido.')
    .max(600, 'El texto excede el máximo de 600 caracteres.'),
  voice: z.enum(ALLOWED_VOICES).optional().default('es-GT-MartaNeural'),
});

const MAX_MEMORY_CACHE_ENTRIES = 250;
const memoryCache = new Map<string, Buffer>();
const diskCacheDir = path.join(os.tmpdir(), 'evial-tts-cache');

async function readDiskCache(key: string): Promise<Buffer | null> {
  try {
    return await fs.readFile(path.join(diskCacheDir, `${key}.mp3`));
  } catch {
    return null;
  }
}

async function writeDiskCache(key: string, buffer: Buffer): Promise<void> {
  try {
    await fs.mkdir(diskCacheDir, { recursive: true });
    await fs.writeFile(path.join(diskCacheDir, `${key}.mp3`), buffer);
  } catch {
    // Ignorar errores de caché en disco; el caché en memoria sigue operando
  }
}

function setMemoryCache(key: string, buffer: Buffer): void {
  if (memoryCache.size >= MAX_MEMORY_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) memoryCache.delete(oldestKey);
  }
  memoryCache.set(key, buffer);
}

async function synthesizeWithEdge(text: string, voice: AllowedVoice): Promise<Buffer> {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text);

  return await new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    const timeout = setTimeout(() => {
      reject(new Error('Tiempo de espera agotado al generar audio neural.'));
    }, 10_000);

    audioStream.on('data', (chunk: Buffer | Uint8Array) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });

    audioStream.on('end', () => {
      clearTimeout(timeout);
      const buffer = Buffer.concat(chunks);
      if (buffer.length === 0) {
        reject(new Error('Audio vacío recibido del servicio TTS.'));
        return;
      }
      resolve(buffer);
    });

    audioStream.on('close', () => {
      clearTimeout(timeout);
      if (chunks.length > 0) {
        resolve(Buffer.concat(chunks));
      }
    });

    audioStream.on('error', (err: Error) => {
      clearTimeout(timeout);
      reject(err);
    });
  });
}

export async function ttsRoutes(app: FastifyInstance): Promise<void> {
  app.post('/api/tts', async (request, reply) => {
    const parsed = ttsBodySchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Solicitud inválida',
        message: parsed.error.issues[0]?.message ?? 'Texto inválido para TTS.',
      });
    }

    const { text, voice } = parsed.data;
    const cacheKey = crypto.createHash('sha256').update(`${voice}|${text}`).digest('hex');

    const memHit = memoryCache.get(cacheKey);
    if (memHit) {
      return reply
        .header('Content-Type', 'audio/mpeg')
        .header('Cache-Control', 'public, max-age=86400')
        .send(memHit);
    }

    const diskHit = await readDiskCache(cacheKey);
    if (diskHit && diskHit.length > 0) {
      setMemoryCache(cacheKey, diskHit);
      return reply
        .header('Content-Type', 'audio/mpeg')
        .header('Cache-Control', 'public, max-age=86400')
        .send(diskHit);
    }

    try {
      const audioBuffer = await synthesizeWithEdge(text, voice);
      setMemoryCache(cacheKey, audioBuffer);
      void writeDiskCache(cacheKey, audioBuffer);

      return reply
        .header('Content-Type', 'audio/mpeg')
        .header('Cache-Control', 'public, max-age=86400')
        .send(audioBuffer);
    } catch (err) {
      request.log.warn({ err }, 'Fallo al sintetizar audio neural con msedge-tts');
      return reply.code(503).send({
        error: 'Servicio TTS temporalmente no disponible',
        message: 'Se usará la voz local del dispositivo.',
      });
    }
  });
}
