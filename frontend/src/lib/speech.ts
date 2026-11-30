const VOICE_STORAGE_KEY = 'evial_preferred_voice_uri';

function scoreSpanishVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('es')) return -1;

  const name = voice.name.toLowerCase();
  let score = 0;

  // Priorizar voces naturales / neuronales / en línea
  if (name.includes('natural')) score += 100;
  if (name.includes('neural')) score += 95;
  if (name.includes('online')) score += 85;
  if (name.includes('google')) score += 80;
  if (name.includes('siri') || name.includes('premium') || name.includes('enhanced')) score += 75;

  // Priorizar español latinoamericano
  if (lang === 'es-gt') score += 40;
  else if (lang === 'es-419' || lang === 'es-mx' || lang === 'es-us') score += 30;
  else if (lang.startsWith('es-')) score += 15;

  // Voces conocidas más fluidas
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
 * Normaliza abreviaturas legales y viales para una lectura más natural.
 */
export function normalizeTextForSpeech(raw: string): string {
  return raw
    .replace(/___/g, 'espacio en blanco')
    .replace(/·/g, ', ')
    .replace(/\bArt\.\s*/gi, 'Artículo ')
    .replace(/\bArts\.\s*/gi, 'Artículos ')
    .replace(/\bkm\/h\b/gi, 'kilómetros por hora')
    .replace(/\bQ\s?(\d[\d,]*(?:\.\d{1,2})?)/g, '$1 quetzales')
    .replace(/\bLic\.\s*/gi, 'Licencia ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakSpanish(
  rawText: string,
  callbacks?: { onEnd?: () => void; onError?: () => void },
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    callbacks?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();

  const startUtterance = () => {
    const utterance = new SpeechSynthesisUtterance(normalizeTextForSpeech(rawText));
    const voice = pickBestSpanishVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'es-GT';
    }
    utterance.rate = 0.96;
    utterance.pitch = 1.0;

    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = () => callbacks?.onError?.();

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
    // Fallback por si el navegador no dispara voiceschanged
    window.setTimeout(() => {
      window.speechSynthesis.removeEventListener('voiceschanged', onVoices);
      if (!window.speechSynthesis.speaking) {
        startUtterance();
      }
    }, 150);
  }
}

