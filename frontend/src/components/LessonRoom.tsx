import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  Heart,
  Loader2,
  Sparkles,
  Square,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiFetch, ApiError } from '../lib/api';
import type {
  AnswerResponse,
  CompleteSessionResponse,
  ExerciseType,
  LearnSessionResponse,
  SessionExercise,
} from '../types/learn';
import type { UserProfile } from '../types/auth';
import { ExerciseImage } from './ExerciseImage';
import { speakSpanish, stopSpeaking } from '../lib/speech';
import { playCorrectSound, playIncorrectSound } from '../lib/sounds';

interface LessonRoomProps {
  session: LearnSessionResponse;
  onExit: () => void;
}

const TYPE_META: Record<ExerciseType, { label: string; badgeClass: string }> = {
  CLOZE: {
    label: 'Completar Norma',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-700',
  },
  ARTICLE_MATCH: {
    label: 'Cazador de Artículos',
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-700',
  },
  MYTH_BUSTER: {
    label: 'Mito Callejero',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  SCENARIO: {
    label: 'Caso Vial',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  },
};

export function LessonRoom({ session, onExit }: LessonRoomProps) {
  const { user, syncProfile } = useAuth();
  const audioEnabled = user?.profile?.audioEnabled ?? true;
  const hearts = user?.profile?.hearts ?? 5;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<AnswerResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [sessionResults, setSessionResults] = useState<
    { exerciseId: string; isCorrect: boolean }[]
  >([]);
  const [sessionOutcome, setSessionOutcome] = useState<CompleteSessionResponse | null>(null);
  const [finished, setFinished] = useState(false);
  const [speechState, setSpeechState] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [refilling, setRefilling] = useState(false);

  const exercises = session.exercises;
  const total = exercises.length;
  const currentExercise: SessionExercise | undefined = exercises[currentIndex];

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const stopSpeech = useCallback(() => {
    stopSpeaking();
    setSpeechState('idle');
  }, []);

  const handleSpeak = () => {
    if (!currentExercise) return;
    if (speechState !== 'idle') {
      stopSpeech();
      return;
    }

    speakSpanish(currentExercise.questionText, {
      onLoading: () => setSpeechState('loading'),
      onStart: () => setSpeechState('playing'),
      onEnd: () => setSpeechState('idle'),
      onError: () => setSpeechState('idle'),
    });
  };

  const handleCheck = useCallback(async () => {
    if (!currentExercise || !selectedOptionId || submitting || feedback) return;

    setSubmitting(true);
    setError(null);
    stopSpeech();

    try {
      const result = await apiFetch<AnswerResponse>('/api/learn/answer', {
        method: 'POST',
        body: JSON.stringify({
          exerciseId: currentExercise.id,
          selectedOptionId,
          deferMastery: session.mode === 'module',
          isReinforce: session.mode === 'reinforce',
        }),
      });

      setFeedback(result);
      syncProfile(result.updatedProfile);
      setSessionResults((prev) => [
        ...prev,
        { exerciseId: currentExercise.id, isCorrect: result.isCorrect },
      ]);

      if (audioEnabled) {
        if (result.isCorrect) {
          playCorrectSound();
        } else {
          playIncorrectSound();
        }
      }

      if (result.isCorrect) {
        setCorrectTotal((prev) => prev + 1);
        setXpEarned((prev) => prev + 10);
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo verificar la respuesta. Intenta de nuevo.');
      }
    } finally {
      setSubmitting(false);
    }
  }, [currentExercise, selectedOptionId, submitting, feedback, stopSpeech, syncProfile]);

  const handleContinue = useCallback(async () => {
    stopSpeech();
    setFeedback(null);
    setSelectedOptionId(null);
    setError(null);

    if (currentIndex + 1 >= total) {
      if (session.mode === 'module') {
        try {
          const outcome = await apiFetch<CompleteSessionResponse>('/api/learn/complete-session', {
            method: 'POST',
            body: JSON.stringify({
              moduleId: session.module.id,
              isReinforce: false,
              results: sessionResults,
            }),
          });
          setSessionOutcome(outcome);
        } catch {
          setSessionOutcome({
            passed: correctTotal > total / 2,
            correctCount: correctTotal,
            total,
            advanced: correctTotal > total / 2,
          });
        }
      }
      setFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, total, stopSpeech, session.mode, session.module.id, sessionResults, correctTotal]);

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

  // Atajos de teclado: 1-4 para opciones, Enter para comprobar / continuar
  useEffect(() => {
    if (finished || !currentExercise) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (!feedback && ['1', '2', '3', '4'].includes(event.key)) {
        const idx = Number(event.key) - 1;
        const opt = currentExercise.options[idx];
        if (opt) {
          setSelectedOptionId(opt.id);
        }
      } else if (event.key === 'Enter') {
        if (feedback) {
          event.preventDefault();
          handleContinue();
        } else if (selectedOptionId && !submitting) {
          event.preventDefault();
          void handleCheck();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, currentExercise, feedback, selectedOptionId, submitting, handleCheck, handleContinue]);

  if (total === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="text-lg font-bold text-slate-900">Sin ejercicios pendientes</h2>
        <p className="mt-2 text-sm text-slate-500">
          No hay ejercicios disponibles en esta sesión por ahora.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="mt-6 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Volver al camino
        </button>
      </div>
    );
  }

  if (finished) {
    const accuracy = Math.round((correctTotal / total) * 100);
    const isReinforce = session.mode === 'reinforce';
    const isModule = session.mode === 'module';
    const passedMajority = sessionOutcome ? sessionOutcome.passed : correctTotal > total / 2;

    const summaryTitle = isReinforce
      ? '¡Refuerzo completado!'
      : isModule && !passedMajority
        ? 'No alcanzaste la mayoría'
        : '¡Lección completada!';

    const summarySubtitle = isReinforce
      ? `${session.module.title} · Tu avance sigue protegido al 100%`
      : isModule && !passedMajority
        ? `Necesitas más de la mitad de respuestas correctas para avanzar en ${session.module.title}.`
        : `${session.module.title}${isModule ? ' · ¡Avance registrado!' : ''}`;

    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
            isModule && !passedMajority && !isReinforce
              ? 'bg-amber-50 text-amber-600'
              : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {isModule && !passedMajority && !isReinforce ? (
            <XCircle className="h-9 w-9" />
          ) : (
            <Award className="h-9 w-9" />
          )}
        </div>
        <h2 className="mt-4 text-2xl font-bold text-slate-900">{summaryTitle}</h2>
        <p className="mt-1 text-sm text-slate-500">{summarySubtitle}</p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 p-3.5">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              XP Ganados
            </div>
            <p className="mt-1 text-xl font-bold text-emerald-700">+{xpEarned}</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5">
            <p className="text-xs font-medium text-slate-500">Precisión</p>
            <p className="mt-1 text-xl font-bold text-slate-900">{accuracy}%</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
              <Flame className="h-3.5 w-3.5 text-amber-500" />
              Racha
            </div>
            <p className="mt-1 text-xl font-bold text-slate-900">
              {user?.profile?.streakDays ?? 1} d
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="mt-7 w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Volver al árbol de módulos
        </button>
      </div>
    );
  }

  if (!currentExercise) return null;

  const progressPercent = Math.round(((currentIndex + (feedback ? 1 : 0)) / total) * 100);
  const typeMeta = TYPE_META[currentExercise.type];
  const selectedOptionText =
    currentExercise.options.find((opt) => opt.id === selectedOptionId)?.text ?? null;

  const renderQuestionText = () => {
    if (currentExercise.type !== 'CLOZE' || !currentExercise.questionText.includes('___')) {
      return <p className="text-lg font-semibold leading-snug text-slate-900">{currentExercise.questionText}</p>;
    }

    const parts = currentExercise.questionText.split('___');
    return (
      <p className="text-lg font-semibold leading-relaxed text-slate-900">
        {parts[0]}
        <span
          className={`mx-1 inline-block min-w-20 rounded-lg border-b-2 px-2.5 py-0.5 text-center text-base font-bold transition ${
            selectedOptionText
              ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
              : 'border-slate-300 bg-slate-100 text-slate-400'
          }`}
        >
          {selectedOptionText ?? '______'}
        </span>
        {parts.slice(1).join('___')}
      </p>
    );
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col pb-32">
      {/* Barra superior de lección */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onExit();
          }}
          aria-label="Salir de la lección"
          className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex-1">
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <span className="text-xs font-semibold text-slate-500">
          {currentIndex + 1}/{total}
        </span>

        <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700">
          <Heart className="h-4 w-4 text-rose-500" />
          {hearts}
        </div>
      </div>

      {hearts === 0 && !feedback && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <span>Te quedaste sin vidas, pero puedes recargarlas gratis para seguir practicando.</span>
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

      {/* Tarjeta de ejercicio */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${typeMeta.badgeClass}`}
          >
            {typeMeta.label}
          </span>

          {audioEnabled && (
            <button
              type="button"
              onClick={handleSpeak}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                speechState === 'playing'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : speechState === 'loading'
                    ? 'border-amber-300 bg-amber-50 text-amber-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {speechState === 'loading' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Cargando...
                </>
              ) : speechState === 'playing' ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Detener
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  Escuchar
                </>
              )}
            </button>
          )}
        </div>

        <ExerciseImage imageUrl={currentExercise.imageUrl} />

        <div className="mt-4">{renderQuestionText()}</div>

        <div className="mt-6 space-y-3">
          {currentExercise.options.map((option, idx) => {
            const isSelected = selectedOptionId === option.id;
            const isCorrectOption = feedback?.correctOptionId === option.id;
            const isWrongSelected = feedback && isSelected && !feedback.isCorrect;

            let optionStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/50';
            if (feedback) {
              if (isCorrectOption) {
                optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              } else if (isWrongSelected) {
                optionStyle = 'border-rose-400 bg-rose-50 text-rose-950';
              } else {
                optionStyle = 'border-slate-200 bg-white text-slate-400 opacity-75';
              }
            } else if (isSelected) {
              optionStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-2 ring-emerald-100';
            }

            return (
              <button
                key={option.id}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => setSelectedOptionId(option.id)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left text-sm font-medium transition ${optionStyle}`}
              >
                <span
                  className={`hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold sm:inline-flex ${
                    isSelected && !feedback
                      ? 'border-emerald-500 bg-emerald-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="flex-1">{option.text}</span>
              </button>
            );
          })}
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
            {error}
          </div>
        )}

        {!feedback && (
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              disabled={!selectedOptionId || submitting}
              onClick={() => void handleCheck()}
              className="w-full rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {submitting ? 'Comprobando...' : 'Comprobar'}
            </button>
          </div>
        )}
      </section>

      {/* Bottom Sheet de retroalimentación */}
      {feedback && (
        <div
          className={`fixed inset-x-0 bottom-0 z-30 border-t p-4 shadow-lg sm:p-6 ${
            feedback.isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-rose-200 bg-rose-50 text-rose-950'
          }`}
        >
          <div className="mx-auto flex max-w-2xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              {feedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
              )}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-base font-bold">
                    {feedback.isCorrect ? '¡Excelente! +10 XP' : 'Respuesta incorrecta'}
                  </p>
                  <span className="rounded-md bg-white/80 px-2 py-0.5 text-xs font-semibold text-slate-700">
                    {feedback.articleReference}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed opacity-90">{feedback.explanation}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleContinue}
              className={`shrink-0 rounded-xl px-6 py-3 text-sm font-semibold text-white transition ${
                feedback.isCorrect
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              Continuar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

