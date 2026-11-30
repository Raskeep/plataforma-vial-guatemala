import { useState, type FormEvent } from 'react';
import { IdCard, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiError } from '../lib/api';
import { validateGuatemalaCui } from '../lib/cui';
import { LICENSE_OPTIONS, GUATEMALA_DEPARTMENTS, type LicenseType } from '../types/auth';

export function CompleteProfileView() {
  const { user, updateProfile, logout } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [cui, setCui] = useState(user?.cui ?? '');
  const [targetLicense, setTargetLicense] = useState<LicenseType>(
    user?.profile?.targetLicense ?? 'C',
  );
  const [municipality, setMunicipality] = useState(user?.profile?.municipality ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) return null;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const cleanName = fullName.trim();
    const cleanCui = cui.trim();
    const cleanMunicipality = municipality.trim();

    if (cleanName.length < 2) {
      setError('Ingresa tu nombre completo (mínimo 2 caracteres).');
      return;
    }

    const cuiCheck = validateGuatemalaCui(cleanCui);
    if (!cuiCheck.valid) {
      setError(cuiCheck.reason ?? 'Tu número de DPI / CUI no es válido.');
      return;
    }

    if (!cleanMunicipality) {
      setError('Selecciona tu departamento de residencia.');
      return;
    }

    setSaving(true);
    try {
      await updateProfile({
        fullName: cleanName,
        cui: cleanCui,
        targetLicense,
        municipality: cleanMunicipality,
      });
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudieron guardar tus datos. Intenta de nuevo.');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-10">
      <div className="w-full max-w-lg">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
                <IdCard className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Completa tus datos</h1>
                <p className="text-xs text-slate-500">
                  Sesión iniciada como <span className="font-semibold">{user.email}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Salir
            </button>
          </div>

          <p className="mt-3 text-sm text-slate-600">
            Para personalizar tu ruta de aprendizaje y preparar tu perfil de evaluación, ingresa tu
            DPI (CUI), departamento y licencia objetivo.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="onb-name" className="block text-sm font-medium text-slate-700">
                Nombre completo (según DPI)
              </label>
              <input
                id="onb-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ej. María José Morales"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="onb-cui" className="block text-sm font-medium text-slate-700">
                  DPI / CUI (13 dígitos) <span className="text-rose-500">*</span>
                </label>
                <input
                  id="onb-cui"
                  type="text"
                  required
                  inputMode="numeric"
                  maxLength={13}
                  value={cui}
                  onChange={(e) => setCui(e.target.value.replace(/\D/g, '').slice(0, 13))}
                  placeholder="13 dígitos sin espacios"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  {cui.length}/13 dígitos
                  {cui.length === 13 && (
                    <span
                      className={`ml-1.5 font-semibold ${
                        validateGuatemalaCui(cui).valid ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      · {validateGuatemalaCui(cui).valid ? 'DPI válido' : 'DPI inválido'}
                    </span>
                  )}
                </p>
              </div>

              <div>
                <label htmlFor="onb-muni" className="block text-sm font-medium text-slate-700">
                  Departamento <span className="text-rose-500">*</span>
                </label>
                <select
                  id="onb-muni"
                  required
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                >
                  <option value="" disabled>
                    Selecciona un departamento...
                  </option>
                  {GUATEMALA_DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-700">
                Licencia objetivo
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {LICENSE_OPTIONS.map((option) => {
                  const selected = targetLicense === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => setTargetLicense(option.code)}
                      className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                        selected
                          ? 'border-emerald-500 bg-emerald-50/70 text-emerald-950'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          selected
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {option.code}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{option.label}</p>
                        <p className="truncate text-xs text-slate-500">{option.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {saving ? 'Guardando datos...' : 'Continuar a la plataforma'}
            </button>
          </form>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Tu CUI se valida y resguarda de forma confidencial
          </p>
        </section>
      </div>
    </main>
  );
}

