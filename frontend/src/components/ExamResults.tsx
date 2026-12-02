import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { ExamMode, SubmitExamResponse } from '../types/exams';
import type { LicenseType } from '../types/auth';

interface ExamResultsProps {
  result: SubmitExamResponse;
  onBackToHub: () => void;
  onRetry: (licenseType: LicenseType, mode: ExamMode) => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

export function ExamResults({ result, onBackToHub, onRetry }: ExamResultsProps) {
  const [onlyWrong, setOnlyWrong] = useState(false);

  const visibleDetails = onlyWrong
    ? result.details.filter((item) => !item.isCorrect)
    : result.details;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Tarjeta principal de calificación */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
            result.passed
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-rose-50 text-rose-600'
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
          {result.passed ? 'APROBADO (Mínimo 80%)' : 'NO APROBADO (Mínimo 80%)'}
        </span>

        <h2 className="mt-3 text-4xl font-extrabold text-slate-900">{result.scorePercent}%</h2>
        <p className="mt-1 text-sm text-slate-500">
          {result.correctAnswers} de {result.totalQuestions} respuestas correctas · Licencia Tipo{' '}
          {result.licenseType}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mx-auto sm:max-w-sm">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              XP Ganados
            </div>
            <p className="mt-1 text-lg font-bold text-emerald-700">+{result.xpEarned} XP</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              Duración
            </div>
            <p className="mt-1 text-lg font-bold text-slate-900">
              {formatDuration(result.durationSeconds)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onBackToHub}
            className="rounded-full border border-slate-300 border-b-4 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Volver a Exámenes
          </button>
          <button
            type="button"
            onClick={() =>
              onRetry(
                result.licenseType,
                result.mode === 'PRACTICE' ? 'PRACTICE' : 'TIMED_SIMULATION',
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700 border-b-4 border-b-emerald-800 bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-500"
          >
            <RotateCcw className="h-4 w-4" />
            Reintentar prueba
          </button>
        </div>
      </section>

      {/* Desglose por módulo pedagógico */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="text-base font-bold text-slate-900">Desglose por módulo pedagógico</h3>
        <div className="mt-4 space-y-3">
          {result.moduleBreakdown
            .filter((mod) => mod.totalQuestions > 0)
            .map((mod) => (
              <div key={mod.moduleId} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700">
                    {mod.orderIndex}. {mod.title}
                  </span>
                  <span className="font-bold text-slate-900">
                    {mod.correctAnswers}/{mod.totalQuestions} ({mod.accuracyPercent}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${
                      mod.accuracyPercent >= 80 ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${mod.accuracyPercent}%` }}
                  />
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Revisión detallada pregunta por pregunta */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">Revisión detallada</h3>
          <button
            type="button"
            onClick={() => setOnlyWrong((prev) => !prev)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              onlyWrong
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {onlyWrong ? 'Mostrando solo errores' : 'Filtrar solo errores'}
          </button>
        </div>

        {visibleDetails.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            ¡No tuviste errores en esta evaluación!
          </div>
        ) : (
          visibleDetails.map((item, idx) => (
            <article
              key={`${item.exerciseId}-${idx}`}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                    item.isCorrect
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {item.isCorrect ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Correcta
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5" />
                      Incorrecta
                    </>
                  )}
                </span>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {item.articleReference}
                </span>
              </div>

              <p className="mt-3 text-sm font-bold text-slate-900">{item.questionText}</p>

              <div className="mt-3 space-y-1.5 text-xs">
                <p className="text-slate-600">
                  <span className="font-semibold">Tu respuesta:</span>{' '}
                  <span className={item.isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                    {item.selectedOptionText ?? 'Sin responder'}
                  </span>
                </p>
                {!item.isCorrect && (
                  <p className="text-slate-600">
                    <span className="font-semibold">Respuesta correcta:</span>{' '}
                    <span className="font-semibold text-emerald-700">{item.correctOptionText}</span>
                  </p>
                )}
              </div>

              <p className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                {item.explanation}
              </p>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

