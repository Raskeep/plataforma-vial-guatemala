import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  History,
  Play,
} from 'lucide-react';
import { apiFetch, ApiError } from '../lib/api';
import { LICENSE_OPTIONS, type LicenseType } from '../types/auth';
import type {
  ExamHistoryItem,
  ExamMode,
  ExamsHistoryResponse,
  ExamsOverviewResponse,
  StartExamResponse,
  SubmitExamResponse,
} from '../types/exams';
import { ExamRoom } from './ExamRoom';
import { ExamResults } from './ExamResults';

export function ExamsView() {
  const [overview, setOverview] = useState<ExamsOverviewResponse | null>(null);
  const [history, setHistory] = useState<ExamHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [startingKey, setStartingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [activeExam, setActiveExam] = useState<StartExamResponse | null>(null);
  const [lastResult, setLastResult] = useState<SubmitExamResponse | null>(null);

  const loadHub = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [ov, hist] = await Promise.all([
        apiFetch<ExamsOverviewResponse>('/api/exams/overview'),
        apiFetch<ExamsHistoryResponse>('/api/exams/history'),
      ]);
      setOverview(ov);
      setHistory(hist.attempts);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo cargar el hub de exámenes.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadHub();
  }, [loadHub]);

  const handleStartExam = async (licenseType: LicenseType, mode: ExamMode) => {
    const key = `${licenseType}-${mode}`;
    setStartingKey(key);
    setError(null);
    setLastResult(null);

    try {
      const started = await apiFetch<StartExamResponse>('/api/exams/start', {
        method: 'POST',
        body: JSON.stringify({ licenseType, mode }),
      });
      setActiveExam(started);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo iniciar el examen.');
      }
    } finally {
      setStartingKey(null);
    }
  };

  if (activeExam) {
    return (
      <ExamRoom
        exam={activeExam}
        onCancel={() => setActiveExam(null)}
        onCompleted={(result) => {
          setActiveExam(null);
          setLastResult(result);
          void loadHub();
        }}
      />
    );
  }

  if (lastResult) {
    return (
      <ExamResults
        result={lastResult}
        onBackToHub={() => setLastResult(null)}
        onRetry={(lic, mode) => void handleStartExam(lic, mode)}
      />
    );
  }

  const targetLicense = overview?.targetLicense ?? 'C';
  const targetInfo = LICENSE_OPTIONS.find((opt) => opt.code === targetLicense);
  const targetStats = overview?.categories.find((cat) => cat.licenseType === targetLicense);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Tarjeta destacada de la licencia objetivo del usuario */}
      <section className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 via-white to-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                Tu licencia objetivo
              </span>
              {targetStats && (
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                  {targetStats.availableQuestions} preguntas disponibles
                </span>
              )}
            </div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Licencia Tipo {targetLicense} · {targetInfo?.label ?? ''}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600">
              20 preguntas teóricas (60% normas generales y 40% de tu categoría). Apruebas con 80% o más.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:shrink-0 sm:flex-row">
            <button
              type="button"
              disabled={startingKey !== null}
              onClick={() => void handleStartExam(targetLicense, 'TIMED_SIMULATION')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
            >
              <Clock className="h-4 w-4" />
              {startingKey === `${targetLicense}-TIMED_SIMULATION`
                ? 'Preparando...'
                : 'Examen con tiempo (30 min)'}
            </button>
            <button
              type="button"
              disabled={startingKey !== null}
              onClick={() => void handleStartExam(targetLicense, 'PRACTICE')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
            >
              <BookOpenCheck className="h-4 w-4 text-slate-500" />
              {startingKey === `${targetLicense}-PRACTICE`
                ? 'Preparando...'
                : 'Práctica libre (sin tiempo)'}
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Cuadrícula de las 5 categorías de licencia */}
      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Todas las categorías</h3>
          <p className="text-xs text-slate-500">
            Elige cualquier tipo de licencia para evaluar tus conocimientos.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-slate-50"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LICENSE_OPTIONS.map((option) => {
              const stat = overview?.categories.find((c) => c.licenseType === option.code);
              const isTarget = option.code === targetLicense;

              return (
                <article
                  key={option.code}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                    isTarget
                      ? 'border-emerald-300 bg-emerald-50/20 shadow-sm'
                      : 'border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${
                          isTarget
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        Tipo {option.code}
                      </span>
                      {stat?.hasPassed ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Aprobado
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">
                          {stat?.attemptsCount ?? 0} {(stat?.attemptsCount ?? 0) === 1 ? 'intento' : 'intentos'}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 text-sm font-semibold text-slate-900">
                      {option.label}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-500">{option.description}</p>

                    <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                      <span>{stat?.availableQuestions ?? 0} preguntas</span>
                      <span>
                        Mejor:{' '}
                        <strong className="font-semibold text-slate-700">
                          {stat?.bestScorePercent !== null && stat?.bestScorePercent !== undefined
                            ? `${stat.bestScorePercent}%`
                            : '—'}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={startingKey !== null}
                      onClick={() => void handleStartExam(option.code, 'TIMED_SIMULATION')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-white transition disabled:opacity-50 ${
                        isTarget
                          ? 'bg-emerald-600 hover:bg-emerald-700'
                          : 'bg-slate-800 hover:bg-slate-900'
                      }`}
                    >
                      <Play className="h-3 w-3 fill-current" />
                      Examen (30m)
                    </button>
                    <button
                      type="button"
                      disabled={startingKey !== null}
                      onClick={() => void handleStartExam(option.code, 'PRACTICE')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                    >
                      <ClipboardCheck className="h-3.5 w-3.5 text-slate-500" />
                      Práctica
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Historial de últimos 10 intentos */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-slate-500" />
          <h3 className="text-base font-semibold text-slate-900">Historial reciente</h3>
        </div>

        {history.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Todavía no tienes evaluaciones registradas. Elige una categoría arriba para empezar.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    {item.licenseType}
                  </span>
                  <div>
                    <p className="font-medium text-slate-900">
                      {item.mode === 'PRACTICE' ? 'Práctica libre' : 'Examen con tiempo'} ·{' '}
                      {item.correctAnswers}/{item.totalQuestions}
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(item.completedAt).toLocaleDateString('es-GT', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}{' '}
                      · {Math.floor(item.durationSeconds / 60)}m {item.durationSeconds % 60}s
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">{item.scorePercent}%</span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      item.passed
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {item.passed && <Award className="h-3 w-3" />}
                    {item.passed ? 'Aprobado' : 'Reprobado'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

