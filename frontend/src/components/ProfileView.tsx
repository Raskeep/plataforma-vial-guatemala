import { useEffect, useState, type FormEvent } from 'react';
import { Flame, Heart, Loader2, LogOut, Sparkles, Square, Volume2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiError } from '../lib/api';
import { validateGuatemalaCui } from '../lib/cui';
import {
  GUATEMALA_DEPARTMENTS,
  LICENSE_OPTIONS,
  type LicenseType,
} from '../types/auth';
import { InstallPwaButton } from './InstallPwaButton';
import {
  NEURAL_VOICES,
  getPreferredNeuralVoice,
  setPreferredNeuralVoice,
  speakSpanish,
  stopSpeaking,
  type NeuralVoiceId,
} from '../lib/speech';

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'PV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfileView() {
  const { user, updateProfile, logout } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [targetLicense, setTargetLicense] = useState<LicenseType>(
    user?.profile?.targetLicense ?? 'C',
  );
  const [municipality, setMunicipality] = useState(user?.profile?.municipality ?? '');
  const [cui, setCui] = useState(user?.cui ?? '');
  const [audioEnabled, setAudioEnabled] = useState(user?.profile?.audioEnabled ?? true);
  const [selectedNeuralVoice, setSelectedNeuralVoice] = useState<NeuralVoiceId>(
    () => getPreferredNeuralVoice(),
  );
  const [testSpeechState, setTestSpeechState] = useState<'idle' | 'loading' | 'playing'>('idle');

  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  useEffect(() => {
    if (!user) return;
    setFullName(user.fullName);
    setTargetLicense(user.profile?.targetLicense ?? 'C');
    setMunicipality(user.profile?.municipality ?? '');
    setCui(user.cui ?? '');
    setAudioEnabled(user.profile?.audioEnabled ?? true);
  }, [user]);

  if (!user) return null;

  const streakDays = user.profile?.streakDays ?? 0;
  const hearts = user.profile?.hearts ?? 5;
  const xpPoints = user.profile?.xpPoints ?? 0;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    const trimmedCui = cui.trim();
    if (trimmedCui !== '') {
      const cuiCheck = validateGuatemalaCui(trimmedCui);
      if (!cuiCheck.valid) {
        setFeedback({
          type: 'error',
          text: cuiCheck.reason ?? 'El CUI / DPI ingresado no es válido.',
        });
        return;
      }
    }

    setSaving(true);
    try {
      await updateProfile({
        fullName: fullName.trim(),
        targetLicense,
        municipality: municipality.trim() || null,
        cui: trimmedCui || null,
        audioEnabled,
      });
      setFeedback({
        type: 'success',
        text: 'Cambios guardados correctamente.',
      });
    } catch (err) {
      if (err instanceof ApiError) {
        setFeedback({ type: 'error', text: err.message });
      } else {
        setFeedback({
          type: 'error',
          text: 'No se pudieron guardar los cambios.',
        });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-xl font-bold text-white">
              {getInitials(user.fullName)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{user.fullName}</h2>
              <p className="text-sm text-slate-500">{user.email}</p>
              <span className="mt-1.5 inline-block rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                Licencia objetivo: {user.profile?.targetLicense ?? 'C'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            {loggingOut ? 'Saliendo...' : 'Cerrar sesión'}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Flame className="h-4 w-4 text-amber-500" />
              Racha
            </div>
            <p className="mt-1 text-lg font-bold text-slate-900">{streakDays} días</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Heart className="h-4 w-4 text-rose-500" />
              Vidas
            </div>
            <p className="mt-1 text-lg font-bold text-slate-900">{hearts}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              Experiencia
            </div>
            <p className="mt-1 text-lg font-bold text-slate-900">{xpPoints} XP</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="text-base font-bold text-slate-900">Configuración de perfil</h3>
        <p className="mt-1 text-sm text-slate-500">
          Personaliza tu licencia objetivo, municipio y opciones de accesibilidad.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="profile-fullName" className="block text-sm font-medium text-slate-700">
              Nombre completo
            </label>
            <input
              id="profile-fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-700">Licencia objetivo</span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {LICENSE_OPTIONS.map((option) => {
                const selected = targetLicense === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => setTargetLicense(option.code)}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                      selected
                        ? 'border-emerald-500 bg-emerald-50/70 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        selected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {option.code}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{option.label}</p>
                      <p className="truncate text-xs text-slate-500">{option.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-municipality"
                className="block text-sm font-medium text-slate-700"
              >
                Departamento
              </label>
              <select
                id="profile-municipality"
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Selecciona un departamento...</option>
                {municipality && !GUATEMALA_DEPARTMENTS.includes(municipality) && (
                  <option value={municipality}>{municipality}</option>
                )}
                {GUATEMALA_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="profile-cui" className="block text-sm font-medium text-slate-700">
                CUI / DPI (opcional)
              </label>
              <input
                id="profile-cui"
                type="text"
                inputMode="numeric"
                maxLength={13}
                value={cui}
                onChange={(e) => setCui(e.target.value.replace(/\D/g, '').slice(0, 13))}
                placeholder="13 dígitos numéricos"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <Volume2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Lectura por voz</p>
                  <p className="text-xs text-slate-500">
                    Activa la narración automática (Text-to-Speech) en lecciones y preguntas.
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={audioEnabled}
                onClick={() => setAudioEnabled((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition ${
                  audioEnabled ? 'bg-emerald-600' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    audioEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {audioEnabled && (
              <div className="flex flex-col gap-2 border-t border-slate-100 pt-3 sm:flex-row sm:items-center">
                <select
                  aria-label="Voz de lectura"
                  value={selectedNeuralVoice}
                  onChange={(e) => {
                    const next = e.target.value as NeuralVoiceId;
                    setSelectedNeuralVoice(next);
                    setPreferredNeuralVoice(next);
                  }}
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none focus:border-emerald-500"
                >
                  {NEURAL_VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    if (testSpeechState !== 'idle') {
                      stopSpeaking();
                      setTestSpeechState('idle');
                      return;
                    }
                    speakSpanish(
                      'Hola, esta es la voz natural de E-Vial para leer tus lecciones de tránsito.',
                      {
                        onLoading: () => setTestSpeechState('loading'),
                        onStart: () => setTestSpeechState('playing'),
                        onEnd: () => setTestSpeechState('idle'),
                        onError: () => setTestSpeechState('idle'),
                      },
                    );
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    testSpeechState === 'playing'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : testSpeechState === 'loading'
                        ? 'border-amber-300 bg-amber-50 text-amber-700'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {testSpeechState === 'loading' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Cargando...
                    </>
                  ) : testSpeechState === 'playing' ? (
                    <>
                      <Square className="h-3.5 w-3.5 fill-current" />
                      Detener
                    </>
                  ) : (
                    'Probar voz'
                  )}
                </button>
              </div>
            )}
          </div>

          {feedback && (
            <div
              role="status"
              className={`rounded-xl border px-3.5 py-2.5 text-sm ${
                feedback.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-rose-200 bg-rose-50 text-rose-700'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {saving ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </div>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <InstallPwaButton variant="card" />
        </div>
      </section>
    </div>
  );
}

