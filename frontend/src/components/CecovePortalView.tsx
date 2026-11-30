import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Eye,
  KeyRound,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { apiFetch, ApiError } from '../lib/api';
import { LICENSE_OPTIONS, type LicenseType } from '../types/auth';
import type {
  CecoveAuditDetail,
  CecoveKpis,
  CecoveSessionItem,
  CecoveSessionsResponse,
  OfficialSessionStatus,
} from '../types/cecove';

const STATUS_BADGE: Record<OfficialSessionStatus, { label: string; className: string }> = {
  PENDING: { label: 'PIN Activo', className: 'border-sky-200 bg-sky-50 text-sky-700' },
  IN_PROGRESS: { label: 'En Sala', className: 'border-amber-200 bg-amber-50 text-amber-800' },
  COMPLETED: { label: 'Finalizado', className: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  EXPIRED: { label: 'Expirado', className: 'border-slate-200 bg-slate-100 text-slate-500' },
  CANCELLED: { label: 'Cancelado', className: 'border-rose-200 bg-rose-50 text-rose-700' },
};

export function CecovePortalView() {
  const [kpis, setKpis] = useState<CecoveKpis | null>(null);
  const [sessions, setSessions] = useState<CecoveSessionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [candidateCui, setCandidateCui] = useState('');
  const [candidateName, setCandidateName] = useState('');
  const [receiptNumber, setReceiptNumber] = useState('');
  const [licenseType, setLicenseType] = useState<LicenseType>('C');
  const [creating, setCreating] = useState(false);
  const [createdPin, setCreatedPin] = useState<CecoveSessionItem | null>(null);
  const [copiedPin, setCopiedPin] = useState(false);

  const [auditModal, setAuditModal] = useState<CecoveAuditDetail | null>(null);
  const [loadingAudit, setLoadingAudit] = useState(false);

  const loadSessions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<CecoveSessionsResponse>('/api/cecove/sessions');
      setKpis(data.kpis);
      setSessions(data.sessions);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudieron cargar las sesiones del centro evaluador.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSessions();
  }, [loadSessions]);

  const handleCreateSession = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setCreatedPin(null);

    if (!/^\d{13}$/.test(candidateCui.trim())) {
      setError('El CUI debe tener exactamente 13 dígitos numéricos.');
      return;
    }

    setCreating(true);
    try {
      const data = await apiFetch<{ session: CecoveSessionItem }>('/api/cecove/sessions', {
        method: 'POST',
        body: JSON.stringify({
          candidateCui: candidateCui.trim(),
          candidateName: candidateName.trim(),
          receiptNumber: receiptNumber.trim(),
          licenseType,
        }),
      });
      setCreatedPin(data.session);
      setCandidateCui('');
      setCandidateName('');
      setReceiptNumber('');
      void loadSessions();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo generar el PIN oficial.');
      }
    } finally {
      setCreating(false);
    }
  };

  const handleOpenAudit = async (sessionId: string) => {
    setLoadingAudit(true);
    try {
      const data = await apiFetch<{ audit: CecoveAuditDetail }>(
        `/api/cecove/sessions/${sessionId}/audit`,
      );
      setAuditModal(data.audit);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      }
    } finally {
      setLoadingAudit(false);
    }
  };

  const handleCopyPin = (pin: string) => {
    void navigator.clipboard?.writeText(pin);
    setCopiedPin(true);
    window.setTimeout(() => setCopiedPin(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* KPIs del Centro Evaluador */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Users className="h-4 w-4 text-slate-600" />
            Evaluados
          </div>
          <p className="mt-1.5 text-2xl font-bold text-slate-900">{kpis?.totalEvaluated ?? 0}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Aprobación
          </div>
          <p className="mt-1.5 text-2xl font-bold text-emerald-700">
            {kpis?.passRatePercent ?? 0}%
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <KeyRound className="h-4 w-4 text-sky-600" />
            PINs Activos
          </div>
          <p className="mt-1.5 text-2xl font-bold text-slate-900">{kpis?.activePinsCount ?? 0}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <ShieldAlert className="h-4 w-4 text-amber-600" />
            Alertas Proctoring
          </div>
          <p className="mt-1.5 text-2xl font-bold text-amber-700">
            {kpis?.totalProctoringAlerts ?? 0}
          </p>
        </div>
      </section>

      {/* Generador de PIN Oficial */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <form
          onSubmit={handleCreateSession}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-3"
        >
          <div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              Centro Evaluador CECOVE
            </span>
            <h2 className="mt-2 text-lg font-bold text-slate-900">
              Habilitar Examen Oficial por PIN
            </h2>
            <p className="text-xs text-slate-500">
              El PIN tiene validez de 60 minutos y aplica regla anti-abuso de 24h si reprobó.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cui" className="block text-xs font-semibold text-slate-700">
                CUI / DPI del aspirante (13 dígitos)
              </label>
              <input
                id="cui"
                type="text"
                required
                inputMode="numeric"
                maxLength={13}
                value={candidateCui}
                onChange={(e) => setCandidateCui(e.target.value.replace(/\D/g, '').slice(0, 13))}
                placeholder="2987654320101"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label htmlFor="receipt" className="block text-xs font-semibold text-slate-700">
                No. de Boleta / Factura
              </label>
              <input
                id="receipt"
                type="text"
                required
                value={receiptNumber}
                onChange={(e) => setReceiptNumber(e.target.value)}
                placeholder="BOL-2026-00412"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="candName" className="block text-xs font-semibold text-slate-700">
                Nombre completo del aspirante
              </label>
              <input
                id="candName"
                type="text"
                required
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Juan Carlos Pérez"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label htmlFor="licType" className="block text-xs font-semibold text-slate-700">
                Licencia a evaluar
              </label>
              <select
                id="licType"
                value={licenseType}
                onChange={(e) => setLicenseType(e.target.value as LicenseType)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                {LICENSE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    [{opt.code}] {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={creating}
            className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {creating ? 'Generando PIN...' : 'Generar PIN Oficial'}
          </button>
        </form>

        {/* Tarjeta del PIN recién generado */}
        <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center lg:col-span-2">
          {createdPin ? (
            <>
              <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                PIN Generado · Válido 60 min
              </span>
              <p className="mt-3 font-mono text-4xl font-extrabold tracking-widest text-slate-900">
                {createdPin.pinCode}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{createdPin.candidateName}</p>
              <p className="text-xs text-slate-500">
                CUI: {createdPin.candidateCui} · Lic. {createdPin.licenseType}
              </p>
              <button
                type="button"
                onClick={() => handleCopyPin(createdPin.pinCode)}
                className="mx-auto mt-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {copiedPin ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    PIN Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copiar PIN
                  </>
                )}
              </button>
            </>
          ) : (
            <div className="text-slate-400">
              <KeyRound className="mx-auto h-10 w-10" />
              <p className="mt-3 text-sm font-semibold text-slate-700">
                Aquí aparecerá el PIN generado
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Díctalo o entrégalo al aspirante junto con su número de CUI para iniciar en sala.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Tabla de sesiones */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">Sesiones del centro evaluador</h3>
          <button
            type="button"
            onClick={() => void loadSessions()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Actualizar
          </button>
        </div>

        {loading ? (
          <div className="mt-4 h-32 animate-pulse rounded-xl bg-slate-50" />
        ) : sessions.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">
            No hay sesiones registradas aún en este centro evaluador.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-3 font-semibold">PIN</th>
                  <th className="pb-3 font-semibold">Aspirante / CUI</th>
                  <th className="pb-3 font-semibold">Lic.</th>
                  <th className="pb-3 font-semibold">Estado</th>
                  <th className="pb-3 font-semibold">Nota</th>
                  <th className="pb-3 font-semibold">Alertas</th>
                  <th className="pb-3 font-semibold">Folio</th>
                  <th className="pb-3 text-right font-semibold">Auditoría</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sessions.map((s) => {
                  const badge = STATUS_BADGE[s.status];
                  return (
                    <tr key={s.id} className="hover:bg-slate-50/50">
                      <td className="py-3 font-mono font-bold text-slate-900">{s.pinCode}</td>
                      <td className="py-3">
                        <p className="font-semibold text-slate-900">{s.candidateName}</p>
                        <p className="text-slate-500">{s.candidateCui}</p>
                      </td>
                      <td className="py-3 font-bold text-slate-700">{s.licenseType}</td>
                      <td className="py-3">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 font-semibold ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="py-3 font-bold text-slate-900">
                        {s.attempt ? `${s.attempt.scorePercent}%` : '—'}
                      </td>
                      <td className="py-3">
                        {s.tabSwitchCount > 0 ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            {s.tabSwitchCount}
                          </span>
                        ) : (
                          <span className="text-slate-400">0</span>
                        )}
                      </td>
                      <td className="py-3 font-mono text-[11px] text-slate-600">
                        {s.certificateFolio ?? '—'}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          disabled={loadingAudit}
                          onClick={() => void handleOpenAudit(s.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-slate-700 hover:bg-white"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Bitácora
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Modal de Bitácora de Auditoría */}
      {auditModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  Bitácora de Auditoría · PIN {auditModal.pinCode}
                </h4>
                <p className="text-xs text-slate-500">
                  {auditModal.tenant.name} ({auditModal.tenant.code})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAuditModal(null)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <div>
                <p className="text-slate-500">Aspirante</p>
                <p className="font-semibold text-slate-900">{auditModal.candidateName}</p>
              </div>
              <div>
                <p className="text-slate-500">CUI / DPI</p>
                <p className="font-mono font-semibold text-slate-900">{auditModal.candidateCui}</p>
              </div>
              <div>
                <p className="text-slate-500">Boleta</p>
                <p className="font-semibold text-slate-900">{auditModal.receiptNumber}</p>
              </div>
              <div>
                <p className="text-slate-500">Evaluador</p>
                <p className="font-semibold text-slate-900">{auditModal.examiner.fullName}</p>
              </div>
              <div>
                <p className="text-slate-500">Resultado</p>
                <p className="font-bold text-slate-900">
                  {auditModal.attempt
                    ? `${auditModal.attempt.scorePercent}% (${
                        auditModal.attempt.passed ? 'APROBADO' : 'REPROBADO'
                      })`
                    : auditModal.status}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Folio Certificado</p>
                <p className="font-mono font-semibold text-emerald-700">
                  {auditModal.certificateFolio ?? 'N/A'}
                </p>
              </div>
            </div>

            {auditModal.auditHash && (
              <div className="mt-4 rounded-xl border border-slate-200 p-3 text-xs">
                <p className="font-semibold text-slate-700">Hash SHA-256 de Integridad</p>
                <p className="mt-1 break-all font-mono text-[11px] text-slate-500">
                  {auditModal.auditHash}
                </p>
              </div>
            )}

            <div className="mt-4">
              <p className="text-xs font-bold text-slate-800">
                Alertas Anti-Fraude ({auditModal.tabSwitchCount})
              </p>
              {Array.isArray(auditModal.proctoringAlerts) &&
              auditModal.proctoringAlerts.length > 0 ? (
                <ul className="mt-2 space-y-1.5 text-xs">
                  {auditModal.proctoringAlerts.map((alert, idx) => (
                    <li
                      key={`${alert.timestamp}-${idx}`}
                      className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900"
                    >
                      <span className="font-semibold">{alert.eventType}</span>
                      <span className="text-[11px] text-amber-700">
                        {new Date(alert.timestamp).toLocaleTimeString('es-GT')}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-slate-500">
                  Sin eventos sospechosos registrados durante la sesión.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

