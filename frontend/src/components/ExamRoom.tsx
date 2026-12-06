import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  Send,
  Square,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiFetch, ApiError } from '../lib/api';
import type { StartExamResponse, SubmitExamResponse } from '../types/exams';
import { ExerciseImage } from './ExerciseImage';
import { speakSpanish, stopSpeaking } from '../lib/speech';
import { playCorrectSound, playIncorrectSound } from '../lib/sounds';

interface ExamRoomProps {
  exam: StartExamResponse;
  onCancel: () => void;
  onCompleted: (result: SubmitExamResponse) => void;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ExamRoom({ exam, onCancel, onCompleted }: ExamRoomProps) {
  const { user, syncProfile } = useAuth();
  const audioEnabled = user?.profile?.audioEnabled ?? true;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speechState, setSpeechState] = useState<'idle' | 'loading' | 'playing'>('idle');

  const submittedRef = useRef(false);
  const currentQuestion = exam.questions[currentIndex];
  const total = exam.questions.length;
  const answeredCount = Object.keys(answers).length;

  const stopSpeech = useCallback(() => {
    stopSpeaking();
    setSpeechState('idle');
  }, []);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  const submitExam = useCallback(
    async (finalDuration: number) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      setSubmitting(true);
      setError(null);
      stopSpeech();

      try {
        const payload = {
          durationSeconds: finalDuration,
          answers: exam.questions.map((q) => ({
            exerciseId: q.id,
            selectedOptionId: answers[q.id] ?? null,
            timeSpentSeconds: 0,
          })),
        };

        const result = await apiFetch<SubmitExamResponse>(
          `/api/exams/${exam.attemptId}/submit`,
          {
            method: 'POST',
            body: JSON.stringify(payload),
          },
        );
        syncProfile(result.updatedProfile);
        onCompleted(result);
      } catch (err) {
        submittedRef.current = false;
        setSubmitting(false);
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError('No se pudo calificar el examen. Intenta de nuevo.');
        }
      }
    },
    [answers, exam.attemptId, exam.questions, onCompleted, stopSpeech, syncProfile],
  );

  // Temporizador de 1s
  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (exam.timeLimitSeconds && next >= exam.timeLimitSeconds && !submittedRef.current) {
          void submitExam(exam.timeLimitSeconds);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [exam.timeLimitSeconds, submitExam]);

  // Atajos de teclado 1-4
  useEffect(() => {
    if (!currentQuestion) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (['1', '2', '3', '4'].includes(event.key)) {
        const opt = currentQuestion.options[Number(event.key) - 1];
        if (opt) {
          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt.id }));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion]);

  const handleSpeak = () => {
    if (!currentQuestion) return;
    if (speechState !== 'idle') {
      stopSpeech();
      return;
    }
    speakSpanish(currentQuestion.questionText, {
      onLoading: () => setSpeechState('loading'),
      onStart: () => setSpeechState('playing'),
      onEnd: () => setSpeechState('idle'),
      onError: () => setSpeechState('idle'),
    });
  };

  if (!currentQuestion) return null;

  const remainingSeconds = exam.timeLimitSeconds
    ? Math.max(0, exam.timeLimitSeconds - elapsedSeconds)
    : null;
  const selectedId = answers[currentQuestion.id] ?? null;
  const isPractice = exam.mode === 'PRACTICE';
  const showPracticeFeedback = isPractice && selectedId !== null && currentQuestion.correctOptionId;
  const isPracticeCorrect = showPracticeFeedback && selectedId === currentQuestion.correctOptionId;

  const selectedOptionText =
    currentQuestion.options.find((o) => o.id === selectedId)?.text ?? null;

  const renderQuestion = () => {
    if (currentQuestion.type !== 'CLOZE' || !currentQuestion.questionText.includes('___')) {
      return (
        <p className="text-lg font-semibold leading-snug text-slate-900">
          {currentQuestion.questionText}
        </p>
      );
    }
    const parts = currentQuestion.questionText.split('___');
    return (
      <p className="text-lg font-semibold leading-relaxed text-slate-900">
        {parts[0]}
        <span
          className={`mx-1 inline-block min-w-20 rounded-lg border-b-2 px-2.5 py-0.5 text-center text-base font-bold ${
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
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Cabecera de examen */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              onCancel();
            }}
            aria-label="Salir del examen"
            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
          <div>
            <p className="text-sm font-bold text-slate-900">
              {isPractice ? 'Modo Práctica' : 'Prueba (30 min)'} · Licencia {exam.licenseType}
            </p>
            <p className="text-xs text-slate-500">
              Respondidas {answeredCount} de {total}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {remainingSeconds !== null ? (
            <span
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                remainingSeconds <= 180
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-slate-50 text-slate-800'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatTimer(remainingSeconds)}
            </span>
          ) : (
            <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              Sin límite de tiempo
            </span>
          )}

          <button
            type="button"
            disabled={submitting}
            onClick={() => void submitExam(elapsedSeconds)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            {submitting ? 'Calificando...' : 'Finalizar y calificar'}
          </button>
        </div>
      </div>

      {/* Navegador de preguntas */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-3.5">
        {exam.questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = Boolean(answers[q.id]);
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                stopSpeech();
                setCurrentIndex(idx);
              }}
              className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
                isCurrent
                  ? 'bg-slate-900 text-white'
                  : isAnswered
                    ? 'border border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Pregunta actual */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Pregunta {currentIndex + 1} de {total}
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

        <ExerciseImage imageUrl={currentQuestion.imageUrl} />

        <div className="mt-4">{renderQuestion()}</div>

        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedId === opt.id;
            let style =
              'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/50';
            if (showPracticeFeedback) {
              if (opt.id === currentQuestion.correctOptionId) {
                style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              } else if (isSelected) {
                style = 'border-rose-400 bg-rose-50 text-rose-950';
              }
            } else if (isSelected) {
              style = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-2 ring-emerald-100';
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt.id }));
                  if (isPractice && audioEnabled && currentQuestion.correctOptionId) {
                    if (opt.id === currentQuestion.correctOptionId) {
                      playCorrectSound();
                    } else {
                      playIncorrectSound();
                    }
                  }
                }}
                className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left text-sm font-medium transition ${style}`}
              >
                <span
                  className={`hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold sm:inline-flex ${
                    isSelected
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

        {showPracticeFeedback && currentQuestion.explanation && (
          <div
            className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
              isPracticeCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            {isPracticeCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            )}
            <div>
              <p className="font-bold">
                {isPracticeCorrect ? 'Respuesta correcta' : 'Respuesta incorrecta'} ·{' '}
                <span className="font-medium">{currentQuestion.articleReference}</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {currentQuestion.explanation}
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
            {error}
          </div>
        )}

        {/* Controles Anterior / Siguiente */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => {
              stopSpeech();
              setCurrentIndex((prev) => Math.max(0, prev - 1));
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </button>

          {currentIndex + 1 < total ? (
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setCurrentIndex((prev) => Math.min(total - 1, prev + 1));
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={() => void submitExam(elapsedSeconds)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? 'Calificando...' : 'Finalizar y calificar'}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

