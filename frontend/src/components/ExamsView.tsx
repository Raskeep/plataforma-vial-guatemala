import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  Bike,
  BookOpenCheck,
  Car,
  CheckCircle2,
  Clock,
  History,
  Tractor,
  Truck,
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

interface CategoryVisualConfig {
  image: string;
  borderBottom: string;
  badgeBg: string;
  ringColor: string;
}

const CATEGORY_VISUALS: Record<LicenseType, CategoryVisualConfig> = {
  M: {
    image: '/assets/exams/cat_m_moto.jpg',
    borderBottom: 'border-b-rose-500',
    badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
    ringColor: 'text-rose-500',
  },
  C: {
    image: '/assets/exams/cat_c_car.jpg',
    borderBottom: 'border-b-emerald-500',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    ringColor: 'text-emerald-500',
  },
  B: {
    image: '/assets/exams/cat_b_pickup.jpg',
    borderBottom: 'border-b-amber-500',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
    ringColor: 'text-amber-500',
  },
  A: {
    image: '/assets/exams/cat_a_truck.jpg',
    borderBottom: 'border-b-sky-600',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
    ringColor: 'text-sky-600',
  },
  E: {
    image: '/assets/exams/cat_e_tractor.jpg',
    borderBottom: 'border-b-lime-600',
    badgeBg: 'bg-lime-50 text-lime-700 border-lime-200',
    ringColor: 'text-lime-600',
  },
};

function CategoryVehicleIcon({ licenseType }: { licenseType: LicenseType }) {
  if (licenseType === 'M') return <Bike className="h-4 w-4 text-rose-600" />;
  if (licenseType === 'B' || licenseType === 'A') return <Truck className="h-4 w-4 text-sky-600" />;
  if (licenseType === 'E') return <Tractor className="h-4 w-4 text-lime-600" />;
  return <Car className="h-4 w-4 text-emerald-600" />;
}

function ProgressRing({
  percent,
  colorClass,
}: {
  percent: number | null | undefined;
  colorClass: string;
}) {
  const value = typeof percent === 'number' ? Math.max(0, Math.min(100, percent)) : 0;
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div
      className="relative inline-flex h-9 w-9 items-center justify-center"
      title={typeof percent === 'number' ? `Mejor puntaje: ${percent}%` : 'Sin intentos aún'}
    >
      <svg className="h-9 w-9 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          className="text-slate-100"
        />
        {value > 0 && (
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={colorClass}
          />
        )}
      </svg>
      <span className="absolute text-[9px] font-bold text-slate-600">
        {typeof percent === 'number' ? `${percent}%` : '—'}
      </span>
    </div>
  );
}

export function ExamsView() {
  const [overview, setOverview] = useState<ExamsOverviewResponse | null>(null);
  const [history, setHistory] = useState<ExamHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [startingKey, setStartingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedLicense, setSelectedLicense] = useState<LicenseType | null>(null);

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
        setError('No se pudo cargar la sección de exámenes.');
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
        setError('No se pudo iniciar la prueba.');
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

  const activeLicense = selectedLicense ?? overview?.targetLicense ?? 'C';
  const activeInfo = LICENSE_OPTIONS.find((opt) => opt.code === activeLicense);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Tarjeta Principal Visual (Hero) */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <img
              src="/assets/exams/hero_licencia.jpg"
              alt="Ilustración de licencia de conducir"
              className="h-28 w-auto rounded-2xl object-contain mix-blend-multiply sm:h-36"
            />
            <div className="space-y-2">
              <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Licencia Tipo {activeLicense} · {activeInfo?.label ?? ''}
              </span>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Prepárate para tu examen teórico de manejo
              </h2>
            </div>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:shrink-0">
            <button
              type="button"
              disabled={startingKey !== null}
              onClick={() => void handleStartExam(activeLicense, 'TIMED_SIMULATION')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700 border-b-4 border-b-emerald-800 bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-500 active:translate-y-0.5 disabled:opacity-60"
            >
              <Clock className="h-4 w-4" />
              {startingKey === `${activeLicense}-TIMED_SIMULATION`
                ? 'Preparando...'
                : 'Prueba (30 min)'}
            </button>
            <button
              type="button"
              disabled={startingKey !== null}
              onClick={() => void handleStartExam(activeLicense, 'PRACTICE')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 border-b-4 border-b-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:translate-y-0.5 disabled:opacity-60"
            >
              <BookOpenCheck className="h-4 w-4 text-slate-500" />
              {startingKey === `${activeLicense}-PRACTICE` ? 'Preparando...' : 'Modo Práctica'}
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Tarjetas Visuales por Categoría de Licencia */}
      <section className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">Categorías de licencia</h3>

        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="h-52 animate-pulse rounded-2xl border-2 border-slate-200 bg-slate-50"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
            {LICENSE_OPTIONS.map((option) => {
              const stat = overview?.categories.find((c) => c.licenseType === option.code);
              const visual = CATEGORY_VISUALS[option.code];
              const isSelected = option.code === activeLicense;

              return (
                <div
                  key={option.code}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedLicense(option.code)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedLicense(option.code);
                    }
                  }}
                  className={`group flex cursor-pointer flex-col justify-between rounded-2xl border-2 border-b-[5px] bg-white p-5 transition-all hover:-translate-y-0.5 ${
                    visual.borderBottom
                  } ${
                    isSelected
                      ? 'border-slate-900 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border text-xs font-bold ${visual.badgeBg}`}
                    >
                      {option.code}
                    </span>
                    <ProgressRing
                      percent={stat?.bestScorePercent}
                      colorClass={visual.ringColor}
                    />
                  </div>

                  <div className="my-3 flex items-center justify-center">
                    <img
                      src={visual.image}
                      alt={option.label}
                      className="h-24 w-full object-contain mix-blend-multiply transition-transform group-hover:scale-105 sm:h-28"
                    />
                  </div>

                  <div className="space-y-2.5 text-center">
                    <h4 className="text-sm font-bold text-slate-900">{option.label}</h4>

                    {isSelected && (
                      <div
                        className="flex items-center justify-center gap-1.5 pt-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          disabled={startingKey !== null}
                          onClick={() => void handleStartExam(option.code, 'TIMED_SIMULATION')}
                          className="rounded-full border border-emerald-700 border-b-2 bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60"
                        >
                          Prueba
                        </button>
                        <button
                          type="button"
                          disabled={startingKey !== null}
                          onClick={() => void handleStartExam(option.code, 'PRACTICE')}
                          className="rounded-full border border-slate-300 border-b-2 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                        >
                          Modo Práctica
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Historial Reciente Compacto */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-slate-500" />
          <h3 className="text-sm font-bold text-slate-900">Historial reciente</h3>
        </div>

        {history.length === 0 ? (
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-500">
            <Award className="h-5 w-5 shrink-0 text-emerald-500" />
            <span>
              Aún no has realizado una prueba. ¡Elige tu categoría arriba para empezar!
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            {history.map((item) => (
              <div
                key={item.id}
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs shadow-xs"
              >
                <CategoryVehicleIcon licenseType={item.licenseType} />
                <span className="font-bold text-slate-800">Tipo {item.licenseType}</span>
                <span className="text-slate-400">·</span>
                <span className="font-semibold text-slate-900">{item.scorePercent}%</span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    item.passed
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {item.passed && <CheckCircle2 className="h-3 w-3" />}
                  {item.passed ? 'Aprobado' : 'En progreso'}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
