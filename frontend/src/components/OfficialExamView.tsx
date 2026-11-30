import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import QRCode from 'qrcode';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  KeyRound,
  Maximize2,
  Send,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { apiFetch, ApiError } from '../lib/api';
import type {
  OfficialExamAccessResponse,
  OfficialExamSubmitResponse,
} from '../types/cecove';
import { ExerciseImage } from './ExerciseImage';

interface OfficialExamViewProps {
  onBack: () => void;
  onOpenVerify: (folio: string) => void;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function OfficialExamView({ onBack, onOpenVerify }: OfficialExamViewProps) {
  const [pinCode, setPinCode] = useState('');
  const [candidateCui, setCandidateCui] = useState('');
  const [accessing, setAccessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [session, setSession] = useState<OfficialExamAccessResponse | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [tabAlerts, setTabAlerts] = useState(0);
  const [proctorWarning, setProctorWarning] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [result, setResult] = useState<OfficialExamSubmitResponse | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const submittedRef = useRef(false);

  const handleAccess = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const cleanPin = pinCode.trim().toUpperCase();
    const cleanCui = candidateCui.trim();

    if (cleanPin.length !== 6) {
      setError('El PIN debe tener exactamente 6 caracteres.');
      return;
    }
    if (!/^\d{13}$/.test(cleanCui)) {
      setError('El CUI debe tener exactamente 13 dígitos numéricos.');
      return;
    }

    setAccessing(true);
    try {
      const data = await apiFetch<OfficialExamAccessResponse>('/api/official-exam/access', {
        method: 'POST',
        body: JSON.stringify({ pinCode: cleanPin, candidateCui: cleanCui }),
      });

      const storageKey = `evial_official_${data.pinCode}`;
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as { answers?: Record<string, string> };
          if (parsed.answers) setAnswers(parsed.answers);
        } catch {
          // Ignorar respaldo corrupto
        }
      } else {
        localStorage.setItem(storageKey, JSON.stringify({ session: data, answers: {} }));
      }

      setSession(data);
      setTabAlerts(data.tabSwitchCount);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo validar el PIN oficial.');
      }
    } finally {
      setAccessing(false);
    }
  };

  // Respaldo automático en localStorage
  useEffect(() => {
    if (!session || result) return;
    const storageKey = `evial_official_${session.pinCode}`;
    localStorage.setItem(storageKey, JSON.stringify({ session, answers }));
  }, [session, answers, result]);

  const submitOfficial = useCallback(
    async (finalDuration: number) => {
      if (!session || submittedRef.current) return;
      submittedRef.current = true;
      setSubmitting(true);
      setError(null);

      try {
        const res = await apiFetch<OfficialExamSubmitResponse>(
          `/api/official-exam/${session.pinCode}/submit`,
          {
            method: 'POST',
            body: JSON.stringify({
              durationSeconds: finalDuration,
              answers: session.questions.map((q) => ({
                exerciseId: q.id,
                selectedOptionId: answers[q.id] ?? null,
                timeSpentSeconds: 0,
              })),
            }),
          },
        );
        localStorage.removeItem(`evial_official_${session.pinCode}`);
        setResult(res);

        if (res.certificateFolio) {
          const verifyUrl = `${window.location.origin}/?verify=${encodeURIComponent(res.certificateFolio)}`;
          const dataUrl = await QRCode.toDataURL(verifyUrl, { width: 180, margin: 1 });
          setQrDataUrl(dataUrl);
        }
      } catch (err) {
        submittedRef.current = false;
        setSubmitting(false);
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('Error al enviar el examen oficial.');
        }
      }
    },
    [answers, session],
  );

  // Temporizador oficial 30 min
  useEffect(() => {
    if (!session || result) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= session.timeLimitSeconds && !submittedRef.current) {
          void submitOfficial(session.timeLimitSeconds);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [session, result, submitOfficial]);

  // Proctoring anti-fraude: cambio de pestaña, pérdida de foco y copia
  useEffect(() => {
    if (!session || result) return;

    const sendAlert = (
      eventType: 'TAB_HIDDEN' | 'WINDOW_BLUR' | 'COPY_ATTEMPT',
      warningMsg: string,
    ) => {
      setProctorWarning(warningMsg);
      void apiFetch<{ tabSwitchCount: number }>(
        `/api/official-exam/${session.pinCode}/proctor-event`,
        {
          method: 'POST',
          body: JSON.stringify({ eventType }),
        },
      )
        .then((res) => setTabAlerts(res.tabSwitchCount))
        .catch(() => undefined);
    };

    const onVisibility = () => {
      if (document.hidden) {
        sendAlert(
          'TAB_HIDDEN',
          'Alerta de proctoring: Se registró un cambio de pestaña durante el examen oficial.',
        );
      }
    };

    const onBlur = () => {
      sendAlert(
        'WINDOW_BLUR',
        'Alerta de proctoring: Se detectó pérdida de foco de la ventana del examen.',
      );
    };

    const onCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      sendAlert('COPY_ATTEMPT', 'Acción bloqueada: No está permitido copiar contenido del examen.');
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('copy', onCopy);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('copy', onCopy);
    };
  }, [session, result]);

  const requestFullscreen = () => {
    if (document.documentElement.requestFullscreen) {
      void document.documentElement.requestFullscreen().catch(() => undefined);
    }
  };

  // Vista 3: Resultado Oficial y Certificado QR
  if (result) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
        <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
              result.passed ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
            }`}
          >
            {result.passed ? <Award className="h-9 w-9" /> : <XCircle className="h-9 w-9" />}
          </div>

          <span
            className={`mt-4 inline-block rounded-full border px-3 py-1 text-xs font-bold ${
              result.passed
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-rose-200 bg-rose-50 text-rose-700'
            }`}
          >
            {result.passed ? 'EXAMEN OFICIAL APROBADO' : 'EXAMEN OFICIAL NO APROBADO'}
          </span>

          <h1 className="mt-3 text-4xl font-extrabold text-slate-900">{result.scorePercent}%</h1>
          <p className="mt-1 text-sm text-slate-600">
            {result.candidateName} · Licencia Tipo {result.licenseType}
          </p>
          <p className="text-xs text-slate-500">
            {result.tenantName} · {result.correctAnswers}/{result.totalQuestions} aciertos · Alertas:{' '}
            {result.tabSwitchCount}
          </p>

          {result.certificateFolio && (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                Folio de Certificado Oficial
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-slate-900">
                {result.certificateFolio}
              </p>

              {qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt={`Código QR del certificado ${result.certificateFolio}`}
                  className="mx-auto mt-3 h-36 w-36 rounded-xl border border-slate-200 bg-white p-2"
                />
              )}

              <button
                type="button"
                onClick={() => onOpenVerify(result.certificateFolio!)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" />
                Verificar certificado público
              </button>
            </div>
          )}

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-[11px]">
            <p className="font-semibold text-slate-700">Hash SHA-256 de Auditoría</p>
            <p className="mt-0.5 break-all font-mono text-slate-500">{result.auditHash}</p>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="mt-6 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Salir al inicio
          </button>
        </section>
      </main>
    );
  }

  // Vista 2: Sala Oficial Anti-Fraude Activa
  if (session) {
    const q = session.questions[currentIndex];
    const remaining = Math.max(0, session.timeLimitSeconds - elapsedSeconds);
    const answeredCount = Object.keys(answers).length;

    return (
      <main className="min-h-screen select-none bg-white px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-5">
          <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                  Sala Oficial · {session.tenantName}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-bold text-slate-900">
                {session.candidateName} · Lic. {session.licenseType} (PIN {session.pinCode})
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={requestFullscreen}
                title="Pantalla completa"
                className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
              <span className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800">
                <Clock className="h-3.5 w-3.5" />
                {formatTimer(remaining)}
              </span>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void submitOfficial(elapsedSeconds)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                {submitting ? 'Enviando...' : `Finalizar (${answeredCount}/${session.totalQuestions})`}
              </button>
            </div>
          </header>

          {proctorWarning && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                <span>{proctorWarning}</span>
              </div>
              <span className="shrink-0 rounded-md bg-amber-200/70 px-2 py-0.5 font-bold">
                Alertas: {tabAlerts}
              </span>
            </div>
          )}

          {/* Navegador */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-3.5">
            {session.questions.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
                  idx === currentIndex
                    ? 'bg-slate-900 text-white'
                    : answers[item.id]
                      ? 'border border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border border-slate-200 bg-white text-slate-600'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {q && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                Pregunta {currentIndex + 1} de {session.totalQuestions}
              </p>
              <ExerciseImage imageUrl={q.imageUrl} />
              <p className="mt-3 text-lg font-semibold leading-snug text-slate-900">
                {q.questionText}
              </p>

              <div className="mt-6 space-y-3">
                {q.options.map((opt, idx) => {
                  const selected = answers[q.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left text-sm font-medium transition ${
                        selected
                          ? 'border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-2 ring-emerald-100'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${
                          selected
                            ? 'border-emerald-500 bg-emerald-600 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-600'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="flex-1">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                  {error}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40"
                >
                  Anterior
                </button>
                {currentIndex + 1 < session.totalQuestions ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((prev) => Math.min(session.totalQuestions - 1, prev + 1))
                    }
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Siguiente
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void submitOfficial(elapsedSeconds)}
                    className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white"
                  >
                    Finalizar examen
                  </button>
                )}
              </div>
            </section>
          )}
        </div>
      </main>
    );
  }

  // Vista 1: Ingreso por PIN + CUI
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio de sesión
        </button>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
            <KeyRound className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Examen Oficial CECOVE
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ingresa el PIN de 6 caracteres entregado por tu evaluador y tu número de CUI (DPI).
          </p>

          <form onSubmit={handleAccess} className="mt-6 space-y-4">
            <div>
              <label htmlFor="pin" className="block text-sm font-medium text-slate-700">
                PIN de sesión (6 caracteres)
              </label>
              <input
                id="pin"
                type="text"
                required
                maxLength={6}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.toUpperCase().slice(0, 6))}
                placeholder="GT84K2"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-base font-bold uppercase tracking-widest text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label htmlFor="cui-access" className="block text-sm font-medium text-slate-700">
                CUI / DPI (13 dígitos)
              </label>
              <input
                id="cui-access"
                type="text"
                required
                inputMode="numeric"
                maxLength={13}
                value={candidateCui}
                onChange={(e) => setCandidateCui(e.target.value.replace(/\D/g, '').slice(0, 13))}
                placeholder="2987654320101"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={accessing}
              className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {accessing ? 'Validando PIN...' : 'Ingresar a Sala Oficial'}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

