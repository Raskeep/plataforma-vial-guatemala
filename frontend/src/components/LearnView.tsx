import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Award,
  Bike,
  BookOpen,
  Check,
  ClipboardCheck,
  FileText,
  Flame,
  Gauge,
  Heart,
  Lock,
  Receipt,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  TrafficCone,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiFetch, ApiError } from '../lib/api';
import type { UserProfile } from '../types/auth';
import type {
  LearnSessionResponse,
  LearnTreeResponse,
  LearnUnitNode,
} from '../types/learn';
import { LessonRoom } from './LessonRoom';

interface LearnViewProps {
  onNavigateToExams?: () => void;
}

interface NodeTheme {
  bg: string;
  borderBottom: string;
  hoverBg: string;
  bannerBg: string;
  bannerBorder: string;
  shortTitle: string;
}

const MODULE_THEMES: Record<number, NodeTheme> = {
  1: {
    bg: 'bg-sky-500',
    borderBottom: 'border-b-sky-700',
    hoverBg: 'hover:bg-sky-400',
    bannerBg: 'bg-sky-500',
    bannerBorder: 'border-b-sky-700',
    shortTitle: 'Fundamentos',
  },
  2: {
    bg: 'bg-emerald-500',
    borderBottom: 'border-b-emerald-700',
    hoverBg: 'hover:bg-emerald-400',
    bannerBg: 'bg-emerald-500',
    bannerBorder: 'border-b-emerald-700',
    shortTitle: 'Señalización',
  },
  3: {
    bg: 'bg-amber-500',
    borderBottom: 'border-b-amber-700',
    hoverBg: 'hover:bg-amber-400',
    bannerBg: 'bg-amber-500',
    bannerBorder: 'border-b-amber-700',
    shortTitle: 'Velocidad',
  },
  4: {
    bg: 'bg-indigo-500',
    borderBottom: 'border-b-indigo-700',
    hoverBg: 'hover:bg-indigo-400',
    bannerBg: 'bg-indigo-500',
    bannerBorder: 'border-b-indigo-700',
    shortTitle: 'Moto y Carga',
  },
  5: {
    bg: 'bg-rose-500',
    borderBottom: 'border-b-rose-700',
    hoverBg: 'hover:bg-rose-400',
    bannerBg: 'bg-rose-500',
    bannerBorder: 'border-b-rose-700',
    shortTitle: 'Multas',
  },
  6: {
    bg: 'bg-teal-500',
    borderBottom: 'border-b-teal-700',
    hoverBg: 'hover:bg-teal-400',
    bannerBg: 'bg-teal-500',
    bannerBorder: 'border-b-teal-700',
    shortTitle: 'Seguridad Civil',
  },
};

const MODULE_ICONS: Record<string, ReactNode> = {
  FileText: <FileText className="h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={2.2} />,
  TrafficCone: <TrafficCone className="h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={2.2} />,
  Gauge: <Gauge className="h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={2.2} />,
  Bike: <Bike className="h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={2.2} />,
  Receipt: <Receipt className="h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={2.2} />,
  ShieldAlert: <ShieldAlert className="h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={2.2} />,
};

const PATH_OFFSET_CLASSES = [
  'translate-x-0',
  '-translate-x-10 sm:-translate-x-14',
  '-translate-x-14 sm:-translate-x-20',
  '-translate-x-2 sm:-translate-x-4',
  'translate-x-10 sm:translate-x-14',
  'translate-x-4 sm:translate-x-6',
];

function CircularSegmentedRing({
  totalExercises,
  masteredCount,
  animateFrom,
  locked,
  label,
}: {
  totalExercises: number;
  masteredCount: number;
  animateFrom?: number;
  locked: boolean;
  label: string;
}) {
  const totalSegments = Math.max(1, totalExercises);
  const targetFilled = locked ? 0 : Math.min(totalSegments, Math.max(0, masteredCount));
  const initialFilled =
    !locked && typeof animateFrom === 'number' && animateFrom < targetFilled
      ? Math.max(0, animateFrom)
      : targetFilled;

  const [visibleFilled, setVisibleFilled] = useState(initialFilled);

  useEffect(() => {
    if (!locked && initialFilled < targetFilled) {
      setVisibleFilled(initialFilled);
      const timer = window.setTimeout(() => {
        setVisibleFilled(targetFilled);
      }, 180);
      return () => window.clearTimeout(timer);
    }
    setVisibleFilled(targetFilled);
  }, [initialFilled, targetFilled, locked]);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const gapLength = totalSegments > 12 ? 5 : 8;
  const slotLength = circumference / totalSegments;
  const segmentLength = Math.max(3, slotLength - gapLength);

  return (
    <svg
      viewBox="0 0 120 120"
      className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
      aria-label={label}
    >
      {Array.from({ length: totalSegments }, (_, idx) => {
        const isFilled = idx < visibleFilled;
        const isNewlyGained =
          !locked && typeof animateFrom === 'number' && idx >= animateFrom && idx < targetFilled;
        const offset = -(idx * slotLength);
        return (
          <circle
            key={idx}
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={isFilled ? '#FBBF24' : '#E2E8F0'}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${segmentLength} ${circumference - segmentLength}`}
            strokeDashoffset={offset}
            style={{
              transition: 'stroke 420ms ease-out',
              transitionDelay: isNewlyGained ? `${(idx - animateFrom) * 95}ms` : '0ms',
            }}
          />
        );
      })}
      <title>{label}</title>
    </svg>
  );
}

interface ReinforceTarget {
  moduleId: string;
  unitIndex: number;
  title: string;
}

export function LearnView({ onNavigateToExams }: LearnViewProps) {
  const { user, syncProfile } = useAuth();
  const [tree, setTree] = useState<LearnTreeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSession, setActiveSession] = useState<LearnSessionResponse | null>(null);
  const [startingKey, setStartingKey] = useState<string | null>(null);
  const [refilling, setRefilling] = useState(false);
  const [reinforceTarget, setReinforceTarget] = useState<ReinforceTarget | null>(null);
  const [recentGain, setRecentGain] = useState<{
    moduleId: string;
    unitIndex: number;
    fromCount: number;
  } | null>(null);

  const preSessionCountRef = useRef<{
    moduleId: string;
    unitIndex: number;
    count: number;
  } | null>(null);
  const currentNodeRef = useRef<HTMLDivElement | null>(null);
  const hasAutoScrolledRef = useRef(false);

  const loadTree = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<LearnTreeResponse>('/api/learn/tree');
      setTree(data);
      const prev = preSessionCountRef.current;
      if (prev) {
        const updatedMod = data.modules.find((m) => m.id === prev.moduleId);
        const updatedUnit = updatedMod?.units?.find((u) => u.unitIndex === prev.unitIndex);
        if (updatedUnit && updatedUnit.masteredCount > prev.count) {
          setRecentGain({
            moduleId: prev.moduleId,
            unitIndex: prev.unitIndex,
            fromCount: prev.count,
          });
        } else {
          setRecentGain(null);
        }
        preSessionCountRef.current = null;
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo cargar tu ruta de aprendizaje.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    hasAutoScrolledRef.current = false;
    void loadTree();
  }, [loadTree, user?.profile?.targetLicense]);

  useEffect(() => {
    if (!loading && tree && !activeSession && !hasAutoScrolledRef.current) {
      hasAutoScrolledRef.current = true;
      window.setTimeout(() => {
        currentNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [loading, tree, activeSession]);

  const startUnitSession = async (moduleId: string, unitIndex: number) => {
    const currentMod = tree?.modules.find((m) => m.id === moduleId);
    const currentUnit = currentMod?.units?.find((u) => u.unitIndex === unitIndex);
    if (currentUnit) {
      preSessionCountRef.current = {
        moduleId,
        unitIndex,
        count: currentUnit.masteredCount,
      };
    }
    const key = `${moduleId}-${unitIndex}`;
    setRecentGain(null);
    setStartingKey(key);
    setError(null);
    try {
      const session = await apiFetch<LearnSessionResponse>(
        `/api/learn/session/${moduleId}?unit=${unitIndex}`,
      );
      setActiveSession(session);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo iniciar la lección.');
      }
    } finally {
      setStartingKey(null);
    }
  };

  const startReviewSession = async () => {
    setStartingKey('review');
    setError(null);
    try {
      const session = await apiFetch<LearnSessionResponse>('/api/learn/review-session');
      setActiveSession(session);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo iniciar el repaso.');
      }
    } finally {
      setStartingKey(null);
    }
  };

  const handleQuickPractice = () => {
    if (!tree) return;
    if (tree.totalDueReviews > 0) {
      void startReviewSession();
      return;
    }
    for (const mod of tree.modules) {
      const activeUnit = mod.units?.find((u) => u.status === 'current');
      if (activeUnit) {
        void startUnitSession(mod.id, activeUnit.unitIndex);
        return;
      }
    }
    const firstMod = tree.modules[0];
    if (firstMod) {
      void startUnitSession(firstMod.id, 1);
    }
  };

  const handleRefillHearts = async () => {
    setRefilling(true);
    try {
      const data = await apiFetch<{ updatedProfile: UserProfile }>('/api/learn/refill-hearts', {
        method: 'POST',
      });
      syncProfile(data.updatedProfile);
    } finally {
      setRefilling(false);
    }
  };

  if (activeSession) {
    return (
      <LessonRoom
        session={activeSession}
        onExit={() => {
          setActiveSession(null);
          void loadTree();
        }}
      />
    );
  }

  const hearts = user?.profile?.hearts ?? 5;
  const streak = user?.profile?.streakDays ?? 0;
  const xpPoints = user?.profile?.xpPoints ?? 0;
  const targetLicense = tree?.targetLicense ?? user?.profile?.targetLicense ?? 'C';
  const totalDueReviews = tree?.totalDueReviews ?? 0;

  const modules = tree?.modules ?? [];
  const totalExercises = modules.reduce((acc, m) => acc + m.totalExercises, 0);
  const totalMastered = modules.reduce((acc, m) => acc + m.masteredCount, 0);
  const overallPercent =
    totalExercises > 0 ? Math.round((totalMastered / totalExercises) * 100) : 0;

  const practiceLabel =
    totalDueReviews > 0
      ? `Practicar unidades débiles (${totalDueReviews})`
      : 'Práctica rápida del día';

  const renderUnitNode = (
    modId: string,
    modOrder: number,
    modIconName: string,
    theme: NodeTheme,
    unit: LearnUnitNode,
    globalStepIdx: number,
  ) => {
    const key = `${modId}-${unit.unitIndex}`;
    const isStarting = startingKey === key;
    const isCompleted = unit.status === 'completed';
    const isCurrent = unit.status === 'current';
    const isLocked = unit.status === 'locked';
    const offsetClass = PATH_OFFSET_CLASSES[globalStepIdx % PATH_OFFSET_CLASSES.length];

    const showCones = modOrder % 2 === 1 && unit.unitIndex === 2;
    const showOfficer = modOrder % 2 === 0 && unit.unitIndex === 2;

    const moduleIcon = MODULE_ICONS[modIconName] ?? (
      <BookOpen className="h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={2.2} />
    );

    return (
      <div
        key={key}
        ref={isCurrent ? currentNodeRef : undefined}
        className="relative flex w-full max-w-xl items-center justify-center"
      >
        {showCones && (
          <img
            src="/assets/learn/deco_conos.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden select-none sm:block sm:absolute sm:left-6 sm:top-1/2 sm:w-28 sm:-translate-y-1/2 md:left-10 md:w-32"
          />
        )}
        {showOfficer && (
          <img
            src="/assets/learn/deco_agente.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden select-none sm:block sm:absolute sm:right-6 sm:top-1/2 sm:w-28 sm:-translate-y-1/2 md:right-10 md:w-32"
          />
        )}

        <div className={`flex flex-col items-center text-center transition-transform ${offsetClass}`}>
          {isCurrent && (
            <div className="mb-1.5 animate-bounce rounded-xl border-2 border-slate-200 bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 shadow-xs">
              {unit.masteredCount > 0 ? 'Continuar' : 'Empezar'}
            </div>
          )}

          <div className="relative flex h-26 w-26 items-center justify-center sm:h-28 sm:w-28">
            <CircularSegmentedRing
              totalExercises={unit.totalExercises}
              masteredCount={unit.masteredCount}
              animateFrom={
                recentGain?.moduleId === modId && recentGain?.unitIndex === unit.unitIndex
                  ? recentGain.fromCount
                  : undefined
              }
              locked={isLocked}
              label={`${theme.shortTitle} · ${unit.title}`}
            />

            <button
              type="button"
              disabled={isLocked || startingKey !== null || unit.totalExercises === 0}
              onClick={() => {
                if (isCompleted) {
                  setReinforceTarget({
                    moduleId: modId,
                    unitIndex: unit.unitIndex,
                    title: `${theme.shortTitle} · ${unit.title}`,
                  });
                } else if (isCurrent) {
                  void startUnitSession(modId, unit.unitIndex);
                }
              }}
              title={
                isLocked
                  ? 'Completa el paso anterior para desbloquear'
                  : `${theme.shortTitle} · ${unit.title}`
              }
              className={`group relative flex h-19 w-19 items-center justify-center rounded-full border-b-[6px] transition-all sm:h-21 sm:w-21 ${
                isLocked
                  ? 'cursor-not-allowed border-b-slate-300 bg-slate-200 text-slate-400'
                  : `${theme.bg} ${theme.borderBottom} ${theme.hoverBg} active:translate-y-1 active:border-b-2`
              } disabled:opacity-95`}
            >
              {isStarting ? (
                <div className="h-6 w-6 animate-spin rounded-full border-3 border-white/40 border-t-white" />
              ) : isLocked ? (
                <Lock className="h-7 w-7 text-slate-400" strokeWidth={2.2} />
              ) : isCompleted ? (
                <Check className="h-9 w-9 text-white" strokeWidth={3} />
              ) : (
                moduleIcon
              )}
            </button>

            {!isLocked && unit.dueReviewCount > 0 && (
              <span
                title={`${unit.dueReviewCount} por repasar`}
                className="absolute top-0 right-0 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-amber-500 px-1 text-[11px] font-extrabold text-white shadow-xs"
              >
                {unit.dueReviewCount}
              </span>
            )}

            <span
              className={`absolute right-0.5 bottom-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[10px] font-extrabold shadow-xs ${
                isCompleted
                  ? 'bg-amber-400 text-amber-950'
                  : isCurrent
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-200 text-slate-500'
              }`}
            >
              {isCompleted ? <Award className="h-3.5 w-3.5" /> : unit.unitIndex}
            </span>
          </div>

          <p
            className={`mt-1 text-xs font-bold ${
              isLocked ? 'text-slate-400' : 'text-slate-700'
            }`}
          >
            {unit.title}
          </p>
        </div>
      </div>
    );
  };

  let runningStepIdx = 0;

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Columna Izquierda: Camino por Unidades */}
        <div className="space-y-8 lg:col-span-7 xl:col-span-8">
          {hearts === 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
              <div className="flex items-center gap-2.5 text-rose-900">
                <Heart className="h-5 w-5 text-rose-600" />
                <span className="text-xs font-semibold">
                  Sin vidas disponibles. Recárgalas gratis para continuar.
                </span>
              </div>
              <button
                type="button"
                onClick={handleRefillHearts}
                disabled={refilling}
                className="rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
              >
                {refilling ? 'Recargando...' : 'Recargar 5 vidas'}
              </button>
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center space-y-8 py-8">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-24 w-24 animate-pulse rounded-full bg-slate-100" />
              ))}
            </div>
          ) : (
            <div className="space-y-10 pb-8">
              {modules.map((mod) => {
                const theme = MODULE_THEMES[mod.orderIndex] ?? MODULE_THEMES[1];
                const units = mod.units ?? [];
                const sectionStarted = units.some((u) => u.status !== 'locked');

                return (
                  <section key={mod.id} className="space-y-6">
                    {/* Banner de Unidad */}
                    <div
                      className={`mx-auto flex max-w-xl items-center justify-between gap-4 rounded-2xl border-b-4 px-5 py-4 text-white transition ${
                        sectionStarted
                          ? `${theme.bannerBg} ${theme.bannerBorder}`
                          : 'border-b-slate-300 bg-slate-200 text-slate-500'
                      }`}
                    >
                      <div>
                        <p
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            sectionStarted ? 'text-white/80' : 'text-slate-400'
                          }`}
                        >
                          Unidad {mod.orderIndex} · {mod.articleCount} artículos
                        </p>
                        <h2 className="mt-0.5 text-base font-extrabold sm:text-lg">
                          {theme.shortTitle}
                        </h2>
                      </div>
                      <span
                        className={`rounded-xl px-3 py-1 text-xs font-bold ${
                          sectionStarted
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-300/70 text-slate-500'
                        }`}
                      >
                        {mod.progressPercent}%
                      </span>
                    </div>

                    {/* Nodos secuenciales de la unidad */}
                    <div className="flex flex-col items-center space-y-6">
                      {units.map((unit) => {
                        const stepIdx = runningStepIdx;
                        runningStepIdx += 1;
                        return renderUnitNode(
                          mod.id,
                          mod.orderIndex,
                          mod.iconName,
                          theme,
                          unit,
                          stepIdx,
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>

        {/* Columna Derecha (Escritorio): Panel lateral de tarjetas */}
        <aside className="hidden space-y-5 lg:col-span-5 lg:block lg:sticky lg:top-6 xl:col-span-4">
          {/* 1. Tarjeta de Práctica / Repaso */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Refuerzo Inteligente</h3>
                <p className="text-xs text-slate-500">Repetición espaciada</p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {totalDueReviews > 0
                ? `Tienes ${totalDueReviews} ${
                    totalDueReviews === 1 ? 'ejercicio pendiente' : 'ejercicios pendientes'
                  } por errores recientes o repaso programado.`
                : 'No tienes errores pendientes hoy. Realiza una práctica rápida para mantener tu racha.'}
            </p>

            <button
              type="button"
              disabled={startingKey !== null || loading}
              onClick={handleQuickPractice}
              className="mt-4 w-full rounded-full border-b-4 border-sky-600 bg-sky-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-400 active:translate-y-0.5 active:border-b-2 disabled:opacity-50"
            >
              {startingKey === 'review' ? 'Cargando...' : practiceLabel}
            </button>
          </section>

          {/* 2. Tarjeta de Progreso de Licencia */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Progreso Licencia {targetLicense}
              </h3>
              <span className="text-xs font-bold text-emerald-700">{overallPercent}%</span>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                <Award className="mx-auto h-4 w-4 text-emerald-600" />
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {totalMastered}/{totalExercises}
                </p>
                <p className="text-[10px] text-slate-500">Dominados</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                <Flame className="mx-auto h-4 w-4 text-amber-500" />
                <p className="mt-1 text-sm font-bold text-slate-900">{streak} d</p>
                <p className="text-[10px] text-slate-500">Racha</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                <Sparkles className="mx-auto h-4 w-4 text-sky-600" />
                <p className="mt-1 text-sm font-bold text-slate-900">{xpPoints}</p>
                <p className="text-[10px] text-slate-500">XP</p>
              </div>
            </div>
          </section>

          {/* 3. Acceso directo a Prueba */}
          {onNavigateToExams && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ClipboardCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">¿Listo para medirte?</h3>
                  <p className="text-xs text-slate-500">Prueba teórica de 30 minutos</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onNavigateToExams}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Ir a Exámenes
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </section>
          )}
        </aside>
      </div>

      {/* Botón píldora fijo en móvil encima de la navegación inferior */}
      <div className="fixed inset-x-0 bottom-18 z-10 flex justify-center px-4 lg:hidden">
        <button
          type="button"
          disabled={startingKey !== null || loading}
          onClick={handleQuickPractice}
          className="w-full max-w-sm rounded-full border-b-4 border-sky-600 bg-sky-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-sky-400 active:translate-y-0.5 active:border-b-2 disabled:opacity-50"
        >
          {startingKey === 'review' ? 'Cargando...' : practiceLabel}
        </button>
      </div>

      {/* Modal de refuerzo para pasos completados al 100% */}
      {reinforceTarget && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Award className="h-7 w-7" />
            </div>
            <h3 className="mt-3 text-lg font-bold text-slate-900">¡Paso completado!</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Ya dominaste <strong>{reinforceTarget.title}</strong>. ¿Deseas reforzarlo? Tu avance
              está protegido y no retrocederá.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = reinforceTarget;
                  setReinforceTarget(null);
                  void startUnitSession(target.moduleId, target.unitIndex);
                }}
                className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Reforzar lección
              </button>
              <button
                type="button"
                onClick={() => setReinforceTarget(null)}
                className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
