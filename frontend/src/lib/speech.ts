const VOICE_STORAGE_KEY = 'evial_preferred_voice_uri';
const NEURAL_VOICE_STORAGE_KEY = 'evial_preferred_neural_voice';

const API_URL =
  import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:3001' : '');

export const NEURAL_VOICES = [
  { id: 'es-GT-MartaNeural', label: 'Marta · Guatemala (Femenina natural)' },
  { id: 'es-GT-AndresNeural', label: 'Andrés · Guatemala (Masculina natural)' },
  { id: 'es-MX-DaliaNeural', label: 'Dalia · Latinoamérica (Femenina natural)' },
  { id: 'es-MX-JorgeNeural', label: 'Jorge · Latinoamérica (Masculina natural)' },
] as const;

export type NeuralVoiceId = (typeof NEURAL_VOICES)[number]['id'];

const DEFAULT_NEURAL_VOICE: NeuralVoiceId = 'es-GT-MartaNeural';

const audioBlobCache = new Map<string, string>();
let activeAudio: HTMLAudioElement | null = null;
let playbackGeneration = 0;

function scoreSpanishVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('es')) return -1;

  const name = voice.name.toLowerCase();
  let score = 0;

  if (name.includes('natural')) score += 100;
  if (name.includes('neural')) score += 95;
  if (name.includes('online')) score += 85;
  if (name.includes('google')) score += 80;
  if (name.includes('siri') || name.includes('premium') || name.includes('enhanced')) score += 75;

  if (lang === 'es-gt') score += 40;
  else if (lang === 'es-419' || lang === 'es-mx' || lang === 'es-us') score += 30;
  else if (lang.startsWith('es-')) score += 15;

  if (name.includes('dalia') || name.includes('jorge') || name.includes('paulina')) score += 20;
  if (!voice.localService) score += 10;

  return score;
}

export function getSpanishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('es'))
    .sort((a, b) => scoreSpanishVoice(b) - scoreSpanishVoice(a));
}

export function getPreferredVoiceURI(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(VOICE_STORAGE_KEY);
}

export function setPreferredVoiceURI(voiceURI: string): void {
  if (typeof window === 'undefined') return;
  if (!voiceURI) {
    localStorage.removeItem(VOICE_STORAGE_KEY);
  } else {
    localStorage.setItem(VOICE_STORAGE_KEY, voiceURI);
  }
}

export function getPreferredNeuralVoice(): NeuralVoiceId {
  if (typeof window === 'undefined') return DEFAULT_NEURAL_VOICE;
  const saved = localStorage.getItem(NEURAL_VOICE_STORAGE_KEY);
  if (NEURAL_VOICES.some((v) => v.id === saved)) {
    return saved as NeuralVoiceId;
  }
  return DEFAULT_NEURAL_VOICE;
}

export function setPreferredNeuralVoice(voiceId: NeuralVoiceId): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(NEURAL_VOICE_STORAGE_KEY, voiceId);
}

export function pickBestSpanishVoice(): SpeechSynthesisVoice | null {
  const voices = getSpanishVoices();
  if (voices.length === 0) return null;

  const preferredUri = getPreferredVoiceURI();
  if (preferredUri) {
    const found = voices.find((v) => v.voiceURI === preferredUri);
    if (found) return found;
  }

  return voices[0] ?? null;
}

/**
 * Normaliza abreviaturas legales y viales guatemaltecas para una lectura natural.
 */
export function normalizeTextForSpeech(raw: string): string {
  return raw
    .replace(/___/g, 'espacio en blanco')
    .replace(/·/g, ', ')
    .replace(/\bAG[-\s]?273[-\s]?98\b/gi, 'Acuerdo Gubernativo 273 guion 98')
    .replace(/\bDEC[-\s]?132[-\s]?96\b/gi, 'Decreto 132 guion 96')
    .replace(/\bArt\.\s*/gi, 'Artículo ')
    .replace(/\bArts\.\s*/gi, 'Artículos ')
    .replace(/\bkm\/h\b/gi, 'kilómetros por hora')
    .replace(/\bQ\s?(\d[\d,]*(?:\.\d{1,2})?)/g, '$1 quetzales')
    .replace(/\bLic\.\s*/gi, 'Licencia ')
    .replace(/\bPMT\b/g, 'P M T')
    .replace(/\bPNC\b/g, 'P N C')
    .replace(/\bDPI\b/g, 'D P I')
    .replace(/\bCUI\b/g, 'C U I')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stopSpeaking(): void {
  playbackGeneration += 1;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export interface SpeakCallbacks {
  onLoading?: () => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

function speakWithBrowserFallback(
  normalizedText: string,
  callbacks?: SpeakCallbacks,
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    callbacks?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();

  const startUtterance = () => {
    const utterance = new SpeechSynthesisUtterance(normalizedText);
    const voice = pickBestSpanishVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'es-GT';
    }
    utterance.rate = 0.96;
    utterance.pitch = 1.0;

    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = () => callbacks?.onError?.();

    callbacks?.onStart?.();
    window.speechSynthesis.speak(utterance);
  };

  if (window.speechSynthesis.getVoices().length > 0) {
    startUtterance();
  } else {
    const onVoices = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', onVoices);
      startUtterance();
    };
    window.speechSynthesis.addEventListener('voiceschanged', onVoices);
    setTimeout(startUtterance, 200);
  }
}

export function speakSpanish(
  rawText: string,
  callbacks?: SpeakCallbacks,
): void {
  if (typeof window === 'undefined') {
    callbacks?.onError?.();
    return;
  }

  stopSpeaking();
  const currentGen = playbackGeneration;
  const normalizedText = normalizeTextForSpeech(rawText);
  if (!normalizedText) {
    callbacks?.onEnd?.();
    return;
  }

  const voice = getPreferredNeuralVoice();
  const cacheKey = `${voice}|${normalizedText}`;

  const playBlobUrl = (blobUrl: string) => {
    if (currentGen !== playbackGeneration) return;
    const audio = new Audio(blobUrl);
    activeAudio = audio;
    audio.onplaying = () => {
      if (currentGen === playbackGeneration) {
        callbacks?.onStart?.();
      }
    };
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      callbacks?.onEnd?.();
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      speakWithBrowserFallback(normalizedText, callbacks);
    };
    void audio
      .play()
      .then(() => {
        if (currentGen === playbackGeneration) {
          callbacks?.onStart?.();
        }
      })
      .catch(() => {
        if (activeAudio === audio) activeAudio = null;
        speakWithBrowserFallback(normalizedText, callbacks);
      });
  };

  const cachedUrl = audioBlobCache.get(cacheKey);
  if (cachedUrl) {
    playBlobUrl(cachedUrl);
    return;
  }

  callbacks?.onLoading?.();

  void fetch(`${API_URL}/api/tts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ text: normalizedText, voice }),
  })
    .then(async (res) => {
      if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
      const blob = await res.blob();
      if (blob.size === 0) throw new Error('Audio vacío');
      const blobUrl = URL.createObjectURL(blob);
      if (audioBlobCache.size >= 80) {
        const oldest = audioBlobCache.entries().next().value;
        if (oldest) {
          URL.revokeObjectURL(oldest[1]);
          audioBlobCache.delete(oldest[0]);
        }
      }
      audioBlobCache.set(cacheKey, blobUrl);
      playBlobUrl(blobUrl);
    })
    .catch(() => {
      if (currentGen !== playbackGeneration) return;
      speakWithBrowserFallback(normalizedText, callbacks);
    });
}
