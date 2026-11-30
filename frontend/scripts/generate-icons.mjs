import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c ^= buf[i];
    for (let k = 0; k < 8; k += 1) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * stride] = 0;
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function drawIcon(size, maskable) {
  const buf = Buffer.alloc(size * size * 4);
  const setPixel = (x, y, r, g, b, a = 255) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    buf[i] = r;
    buf[i + 1] = g;
    buf[i + 2] = b;
    buf[i + 3] = a;
  };

  // Fondo blanco #FFFFFF
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      setPixel(x, y, 255, 255, 255, 255);
    }
  }

  const pad = maskable ? Math.round(size * 0.14) : Math.round(size * 0.06);
  const radius = Math.round(size * 0.18);
  const innerMin = pad;
  const innerMax = size - pad;

  // Tarjeta azul institucional #1E3A8A (30, 58, 138)
  for (let y = innerMin; y < innerMax; y += 1) {
    for (let x = innerMin; x < innerMax; x += 1) {
      const dx = Math.max(innerMin + radius - x, 0, x - (innerMax - radius));
      const dy = Math.max(innerMin + radius - y, 0, y - (innerMax - radius));
      if (dx * dx + dy * dy <= radius * radius) {
        setPixel(x, y, 30, 58, 138, 255);
      }
    }
  }

  // Carretera blanca trapezoidal centrada
  const topY = Math.round(size * 0.24);
  const botY = Math.round(size * 0.76);
  for (let y = topY; y <= botY; y += 1) {
    const t = (y - topY) / (botY - topY);
    const halfW = size * (0.09 + 0.15 * t);
    const cx = size / 2;
    for (let x = Math.round(cx - halfW); x <= Math.round(cx + halfW); x += 1) {
      setPixel(x, y, 255, 255, 255, 255);
    }
  }

  // Línea central verde aprobación #059669 (5, 150, 105)
  const dashW = Math.max(4, Math.round(size * 0.025));
  const cx = Math.round(size / 2);
  for (let y = Math.round(size * 0.30); y <= Math.round(size * 0.70); y += 1) {
    const rel = (y - size * 0.30) / (size * 0.40);
    if (rel < 0.36 || rel > 0.56) {
      for (let x = cx - dashW; x <= cx + dashW; x += 1) {
        setPixel(x, y, 5, 150, 105, 255);
      }
    }
  }

  // Sello circular verde inferior derecho
  const badgeCx = Math.round(size * 0.71);
  const badgeCy = Math.round(size * 0.71);
  const badgeR = Math.round(size * 0.12);
  const borderR = badgeR + Math.max(3, Math.round(size * 0.02));
  for (let y = badgeCy - borderR; y <= badgeCy + borderR; y += 1) {
    for (let x = badgeCx - borderR; x <= badgeCx + borderR; x += 1) {
      const d2 = (x - badgeCx) ** 2 + (y - badgeCy) ** 2;
      if (d2 <= badgeR ** 2) {
        setPixel(x, y, 5, 150, 105, 255);
      } else if (d2 <= borderR ** 2) {
        setPixel(x, y, 255, 255, 255, 255);
      }
    }
  }

  return encodePng(size, size, buf);
}

const outDir = path.resolve(process.cwd(), 'public/icons');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon-192.png'), drawIcon(192, false));
fs.writeFileSync(path.join(outDir, 'icon-512.png'), drawIcon(512, false));
fs.writeFileSync(path.join(outDir, 'icon-512-maskable.png'), drawIcon(512, true));
console.log('Generated PWA icons in', outDir);

