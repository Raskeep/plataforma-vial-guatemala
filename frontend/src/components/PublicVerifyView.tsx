import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Search, ShieldCheck, XCircle } from 'lucide-react';
import { apiFetch } from '../lib/api';
import type { PublicVerifyResponse } from '../types/cecove';

interface PublicVerifyViewProps {
  initialFolio?: string;
  onBack: () => void;
}

export function PublicVerifyView({ initialFolio = '', onBack }: PublicVerifyViewProps) {
  const [folio, setFolio] = useState(initialFolio);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PublicVerifyResponse | null>(null);

  const verifyFolio = async (target: string) => {
    const clean = target.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    try {
      const data = await apiFetch<PublicVerifyResponse>(
        `/api/public/verify/${encodeURIComponent(clean)}`,
      );
      setResult(data);
    } catch {
      setResult({ status: 'NOT_FOUND' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialFolio) {
      void verifyFolio(initialFolio);
    }
  }, [initialFolio]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void verifyFolio(folio);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
      <div className="w-full max-w-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </button>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Verificación Pública de Certificados
              </h1>
              <p className="text-xs text-slate-500">
                Consulta oficial para Maycom, Departamento de Tránsito y validación QR
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={folio}
                onChange={(e) => setFolio(e.target.value.toUpperCase())}
                placeholder="CECOVE-2026-XXXXXX"
                className="w-full rounded-xl border border-slate-200 py-2.5 pr-3 pl-9 font-mono text-sm text-slate-900 uppercase outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {loading ? 'Validando...' : 'Verificar'}
            </button>
          </form>

          {result && (
            <div className="mt-6">
              {result.status === 'VALID' ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span className="text-sm font-bold">CERTIFICADO VÁLIDO Y AUTÉNTICO</span>
                  </div>

                  <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-slate-500">Folio</dt>
                      <dd className="font-mono font-bold text-slate-900">
                        {result.certificateFolio}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">CUI / DPI (protegido)</dt>
                      <dd className="font-mono font-bold text-slate-900">{result.maskedCui}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Aspirante</dt>
                      <dd className="font-semibold text-slate-900">{result.candidateName}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Licencia Aprobada</dt>
                      <dd className="font-bold text-emerald-700">
                        Tipo {result.licenseType} ({result.scorePercent}%)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Centro Evaluador</dt>
                      <dd className="font-semibold text-slate-900">
                        {result.tenantName} ({result.tenantCode})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Fecha de Emisión</dt>
                      <dd className="font-semibold text-slate-900">
                        {result.issuedAt
                          ? new Date(result.issuedAt).toLocaleDateString('es-GT')
                          : '—'}
                      </dd>
                    </div>
                  </dl>

                  {result.auditHash && (
                    <div className="mt-4 rounded-xl border border-emerald-200 bg-white p-3 text-[11px]">
                      <p className="font-semibold text-slate-700">Hash SHA-256</p>
                      <p className="mt-0.5 break-all font-mono text-slate-500">{result.auditHash}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                  <div>
                    <p className="font-bold">Certificado no encontrado</p>
                    <p className="text-xs text-rose-700">
                      El folio ingresado no corresponde a ningún certificado aprobado registrado.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

