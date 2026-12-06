import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Award,
  Bike,
  BookOpen,
  ClipboardCheck,
  FileText,
  Flame,
  Gauge,
  Heart,
  Receipt,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  TrafficCone,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiFetch, ApiError } from '../lib/api';
import type { UserProfile } from '../types/auth';
import type { LearnModuleNode, LearnSessionResponse, LearnTreeResponse } from '../types/learn';
import { LessonRoom } from './LessonRoom';

interface LearnViewProps {
  onNavigateToExams?: () => void;
}

interface NodeTheme {
  bg: string;
  borderBottom: string;
  hoverBg: string;
  shortTitle: string;
}

const MODULE_THEMES: Record<number, NodeTheme> = {
  1: {
    bg: 'bg-sky-500',
    borderBottom: 'border-b-sky-700',
    hoverBg: 'hover:bg-sky-400',
    shortTitle: 'Fundamentos',
  },
  2: {
    bg: 'bg-emerald-500',
    borderBottom: 'border-b-emerald-700',
    hoverBg: 'hover:bg-emerald-400',
    shortTitle: 'Señalización',
  },
  3: {
    bg: 'bg-amber-500',
    borderBottom: 'border-b-amber-700',
    hoverBg: 'hover:bg-amber-400',
    shortTitle: 'Velocidad',
  },
  4: {
    bg: 'bg-indigo-500',
    borderBottom: 'border-b-indigo-700',
    hoverBg: 'hover:bg-indigo-400',
    shortTitle: 'Moto y Carga',
  },
  5: {
    bg: 'bg-rose-500',
    borderBottom: 'border-b-rose-700',
    hoverBg: 'hover:bg-rose-400',
    shortTitle: 'Multas',
  },
  6: {
    bg: 'bg-teal-500',
    borderBottom: 'border-b-teal-700',
    hoverBg: 'hover:bg-teal-400',
    shortTitle: 'Seguridad Civil',
  },
};

const MODULE_ICONS: Record<string, ReactNode> = {
  FileText: <FileText className="h-10 w-10 text-white sm:h-11 sm:w-11" strokeWidth={2.2} />,
  TrafficCone: <TrafficCone className="h-10 w-10 text-white sm:h-11 sm:w-11" strokeWidth={2.2} />,
  Gauge: <Gauge className="h-10 w-10 text-white sm:h-11 sm:w-11" strokeWidth={2.2} />,
  Bike: <Bike className="h-10 w-10 text-white sm:h-11 sm:w-11" strokeWidth={2.2} />,
  Receipt: <Receipt className="h-10 w-10 text-white sm:h-11 sm:w-11" strokeWidth={2.2} />,
  ShieldAlert: <ShieldAlert className="h-10 w-10 text-white sm:h-11 sm:w-11" strokeWidth={2.2} />,
};

function CircularSegmentedRing({
  totalExercises,
  masteredCount,
  animateFrom,
  moduleOrder,
}: {
  totalExercises: number;
  masteredCount: number;
  animateFrom?: number;
  moduleOrder: number;
}) {
  const totalSegments = Math.max(1, totalExercises);
  const targetFilled = Math.min(totalSegments, Math.max(0, masteredCount));
  const initialFilled =
    typeof animateFrom === 'number' && animateFrom < targetFilled
      ? Math.max(0, animateFrom)
      : targetFilled;

  const [visibleFilled, setVisibleFilled] = useState(initialFilled);

  useEffect(() => {
    if (initialFilled < targetFilled) {
      setVisibleFilled(initialFilled);
      const timer = window.setTimeout(() => {
        setVisibleFilled(targetFilled);
      }, 160);
      return () => window.clearTimeout(timer);
    }
    setVisibleFilled(targetFilled);
  }, [initialFilled, targetFilled]);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const gapLength = totalSegments > 20 ? 3.5 : totalSegments > 10 ? 5 : 8;
  const slotLength = circumference / totalSegments;
  const segmentLength = Math.max(2.5, slotLength - gapLength);

  return (
    <svg
      viewBox="0 0 120 120"
      className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
      aria-label={`Progreso del módulo ${moduleOrder}`}
    >
      {Array.from({ length: totalSegments }, (_, idx) => {
        const isFilled = idx < visibleFilled;
        const isNewlyGained =
          typeof animateFrom === 'number' && idx >= animateFrom && idx < targetFilled;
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
      <title>{`Módulo ${moduleOrder}: ${targetFilled}/${totalSegments}`}</title>
    </svg>
  );
}

export function LearnView({ onNavigateToExams }: LearnViewProps) {
  const { user, syncProfile } = useAuth();
  const [tree, setTree] = useState<LearnTreeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSession, setActiveSession] = useState<LearnSessionResponse | null>(null);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [refilling, setRefilling] = useState(false);
  const [reinforceTarget, setReinforceTarget] = useState<LearnModuleNode | null>(null);
  const [recentGain, setRecentGain] = useState<{ moduleId: string; fromCount: number } | null>(null);
  const preSessionCountRef = useRef<{ moduleId: string; count: number } | null>(null);

  const loadTree = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<LearnTreeResponse>('/api/learn/tree');
      setTree(data);
      const prev = preSessionCountRef.current;
      if (prev) {
        const updatedMod = data.modules.find((m) => m.id === prev.moduleId);
        if (updatedMod && updatedMod.masteredCount > prev.count) {
          setRecentGain({ moduleId: prev.moduleId, fromCount: prev.count });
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
    void loadTree();
  }, [loadTree, user?.profile?.targetLicense]);

  const startModuleSession = async (moduleId: string) => {
    const currentMod = tree?.modules.find((m) => m.id === moduleId);
    if (currentMod) {
      preSessionCountRef.current = { moduleId, count: currentMod.masteredCount };
    }
    setRecentGain(null);
    setStartingId(moduleId);
    setError(null);
    try {
      const session = await apiFetch<LearnSessionResponse>(`/api/learn/session/${moduleId}`);
      setActiveSession(session);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo iniciar la lección.');
      }
    } finally {
      setStartingId(null);
    }
  };

  const startReviewSession = async () => {
    setStartingId('review');
    setError(null);
    try {
      const session = await apiFetch<LearnSessionResponse>('/api/learn/review-session');
      setActiveSession(session);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo iniciar el repaso inteligente.');
      }
    } finally {
      setStartingId(null);
    }
  };

  const handleQuickPractice = () => {
    if (!tree) return;
    if (tree.totalDueReviews > 0) {
      void startReviewSession();
      return;
    }
    const nextModule =
      tree.modules.find((m) => m.progressPercent < 100 && m.totalExercises > 0) ??
      tree.modules[0];
    if (nextModule) {
      void startModuleSession(nextModule.id);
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

  const PATH_OFFSET_CLASSES: Record<number, string> = {
    1: 'translate-x-0',
    2: '-translate-x-10 sm:-translate-x-16',
    3: '-translate-x-14 sm:-translate-x-24',
    4: '-translate-x-2 sm:-translate-x-4',
    5: 'translate-x-10 sm:translate-x-16',
    6: 'translate-x-4 sm:translate-x-6',
  };

  const renderNode = (mod: LearnModuleNode) => {
    const theme = MODULE_THEMES[mod.orderIndex] ?? MODULE_THEMES[1];
    const icon = MODULE_ICONS[mod.iconName] ?? (
      <BookOpen className="h-10 w-10 text-white sm:h-11 sm:w-11" strokeWidth={2.2} />
    );
    const isStarting = startingId === mod.id;
    const isCompleted = mod.progressPercent === 100;
    const offsetClass = PATH_OFFSET_CLASSES[mod.orderIndex] ?? 'translate-x-0';

    return (
      <div
        key={mod.id}
        className="relative flex w-full max-w-xl items-center justify-center"
      >
        {mod.orderIndex === 1 && (
          <img
            src="/assets/learn/deco_conos.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden select-none sm:block sm:absolute sm:left-6 sm:top-1/2 sm:w-28 sm:-translate-y-1/2 md:left-10 md:w-32"
          />
        )}
        {mod.orderIndex === 3 && (
          <img
            src="/assets/learn/deco_agente.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden select-none sm:block sm:absolute sm:right-6 sm:top-1/2 sm:w-28 sm:-translate-y-1/2 md:right-10 md:w-36"
          />
        )}
        {mod.orderIndex === 5 && (
          <img
            src="/assets/learn/deco_conos.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden select-none sm:block sm:absolute sm:left-6 sm:top-1/2 sm:w-28 sm:-translate-y-1/2 md:left-10 md:w-32 opacity-95"
          />
        )}

        <div className={`flex flex-col items-center text-center transition-transform ${offsetClass}`}>
        <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <CircularSegmentedRing
            totalExercises={mod.totalExercises}
            masteredCount={mod.masteredCount}
            animateFrom={recentGain?.moduleId === mod.id ? recentGain.fromCount : undefined}
            moduleOrder={mod.orderIndex}
          />

          <button
            type="button"
            disabled={startingId !== null || mod.totalExercises === 0}
            onClick={() => {
              if (isCompleted) {
                setReinforceTarget(mod);
              } else {
                void startModuleSession(mod.id);
              }
            }}
            title={`${mod.title} (${mod.masteredCount}/${mod.totalExercises})`}
            className={`group relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] transition-all active:translate-y-1 active:border-b-2 disabled:cursor-not-allowed disabled:opacity-50 sm:h-24 sm:w-24 ${theme.bg} ${theme.borderBottom} ${theme.hoverBg}`}
          >
            {isStarting ? (
              <div className="h-7 w-7 animate-spin rounded-full border-3 border-white/40 border-t-white" />
            ) : (
              icon
            )}
          </button>

          {mod.dueReviewCount > 0 && (
            <span
              title={`${mod.dueReviewCount} por repasar`}
              className="absolute top-0 right-0 flex h-7 min-w-7 items-center justify-center rounded-full border-2 border-white bg-amber-500 px-1.5 text-xs font-extrabold text-white shadow-xs"
            >
              {mod.dueReviewCount}
            </span>
          )}

          {/* Corona / nivel en la esquina inferior derecha */}
          <span
            className={`absolute right-0.5 bottom-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[11px] font-extrabold shadow-xs ${
              isCompleted
                ? 'bg-amber-400 text-amber-950'
                : 'bg-slate-200 text-slate-600'
            }`}
            title={isCompleted ? 'Módulo completado' : `Nivel ${mod.orderIndex}`}
          >
            {isCompleted ? <Award className="h-3.5 w-3.5" /> : mod.orderIndex}
          </span>
        </div>

        <p className="mt-1.5 max-w-36 text-sm font-bold text-slate-800">
          {theme.shortTitle}
        </p>
        <p className="text-[11px] font-medium text-slate-400">{mod.articleCount} arts.</p>
        </div>
      </div>
    );
  };

  const practiceLabel =
    totalDueReviews > 0
      ? `Practicar unidades débiles (${totalDueReviews})`
      : 'Práctica rápida del día';

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Columna Izquierda: Pirámide de Nodos Circulares */}
        <div className="space-y-6 lg:col-span-7 xl:col-span-8">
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

          {/* Mapa Piramidal de Nodos Circulares */}
          {loading ? (
            <div className="flex flex-col items-center space-y-8 py-8">
              <div className="h-24 w-24 animate-pulse rounded-full bg-slate-100" />
              <div className="flex gap-12">
                <div className="h-24 w-24 animate-pulse rounded-full bg-slate-100" />
                <div className="h-24 w-24 animate-pulse rounded-full bg-slate-100" />
              </div>
              <div className="flex gap-12">
                <div className="h-24 w-24 animate-pulse rounded-full bg-slate-100" />
                <div className="h-24 w-24 animate-pulse rounded-full bg-slate-100" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-6 py-4 sm:space-y-8 sm:py-6">
              {modules.map((mod) => renderNode(mod))}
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
              disabled={startingId !== null || loading}
              onClick={handleQuickPractice}
              className="mt-4 w-full rounded-full border-b-4 border-sky-600 bg-sky-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-400 active:translate-y-0.5 active:border-b-2 disabled:opacity-50"
            >
              {startingId === 'review' ? 'Cargando...' : practiceLabel}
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
          disabled={startingId !== null || loading}
          onClick={handleQuickPractice}
          className="w-full max-w-sm rounded-full border-b-4 border-sky-600 bg-sky-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-sky-400 active:translate-y-0.5 active:border-b-2 disabled:opacity-50"
        >
          {startingId === 'review' ? 'Cargando...' : practiceLabel}
        </button>
      </div>

      {/* Modal de refuerzo para módulos completados al 100% */}
      {reinforceTarget && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Award className="h-7 w-7" />
            </div>
            <h3 className="mt-3 text-lg font-bold text-slate-900">¡Nivel completado al 100%!</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Ya dominaste <strong>{reinforceTarget.title}</strong>. ¿Deseas reforzar este módulo?
              Tu avance está protegido y no retrocederá.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  const targetId = reinforceTarget.id;
                  setReinforceTarget(null);
                  void startModuleSession(targetId);
                }}
                className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Reforzar módulo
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
