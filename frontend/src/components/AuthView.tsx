import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Car, KeyRound, ShieldCheck, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiError } from '../lib/api';
import { LICENSE_OPTIONS, type LicenseType } from '../types/auth';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: { theme?: string; size?: string; width?: number; text?: string },
          ) => void;
        };
      };
    };
  }
}

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '';

type AuthMode = 'login' | 'register';

interface AuthViewProps {
  onOpenOfficialExam: () => void;
  onOpenVerify: () => void;
}

export function AuthView({ onOpenOfficialExam, onOpenVerify }: AuthViewProps) {
  const { login, loginWithGoogle, register } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [targetLicense, setTargetLicense] = useState<LicenseType>('C');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [showDevGoogle, setShowDevGoogle] = useState(false);
  const [devGoogleName, setDevGoogleName] = useState('');
  const [devGoogleEmail, setDevGoogleEmail] = useState('');
  const googleButtonRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !googleButtonRef.current) return;

    const initGis = () => {
      if (!window.google?.accounts?.id || !googleButtonRef.current) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (res) => {
          setError(null);
          setSubmitting(true);
          void loginWithGoogle({ credential: res.credential })
            .catch((err) => {
              setError(
                err instanceof ApiError
                  ? err.message
                  : 'No se pudo iniciar sesión con Google.',
              );
            })
            .finally(() => setSubmitting(false));
        },
      });
      googleButtonRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: 'outline',
        size: 'large',
        width: 360,
        text: 'continue_with',
      });
    };

    if (window.google?.accounts?.id) {
      initGis();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGis;
    document.head.appendChild(script);
  }, [loginWithGoogle]);

  const handleDevGoogleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await loginWithGoogle({
        devProfile: {
          email: devGoogleEmail.trim(),
          fullName: devGoogleName.trim(),
        },
      });
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'No se pudo iniciar sesión con Google.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (mode === 'register' && fullName.trim().length < 2) {
      setError('Ingresa tu nombre completo (mínimo 2 caracteres).');
      return;
    }

    if (mode === 'register' && password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email: email.trim(), password });
      } else {
        await register({
          fullName: fullName.trim(),
          email: email.trim(),
          password,
          targetLicense,
        });
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('No se pudo conectar con el servidor. Intenta de nuevo.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-600">
            <Car className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            Plataforma Vial Guatemala
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Aprende la Ley de Tránsito y prepárate para tu licencia
          </p>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                mode === 'login'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                mode === 'register'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Crear Cuenta
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
                  Nombre completo
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ej. María José Morales"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === 'register' ? 'Mínimo 8 caracteres' : 'Tu contraseña'}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {mode === 'register' && (
              <div>
                <span className="block text-sm font-medium text-slate-700">
                  Licencia objetivo
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {LICENSE_OPTIONS.map((option) => {
                    const selected = targetLicense === option.code;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        onClick={() => setTargetLicense(option.code)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                          selected
                            ? 'border-emerald-500 bg-emerald-50/70 text-emerald-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                              selected
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {option.code}
                          </span>
                          <div>
                            <p className="text-sm font-semibold">
                              [{option.code}] {option.label}
                            </p>
                            <p className="text-xs text-slate-500">{option.description}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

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
              disabled={submitting}
              className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? 'Procesando...'
                : mode === 'login'
                  ? 'Iniciar Sesión'
                  : 'Crear Cuenta'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium text-slate-400">o continúa con</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {GOOGLE_CLIENT_ID ? (
            <div ref={googleButtonRef} className="flex justify-center" />
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={() => setShowDevGoogle(true)}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.37 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              Continuar con Google
            </button>
          )}

          <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Sesión segura con cookie cifrada
          </p>
        </section>

        {showDevGoogle && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4">
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">Acceso rápido con Google</h2>
                <button
                  type="button"
                  onClick={() => setShowDevGoogle(false)}
                  className="rounded-lg border border-slate-200 p-1 text-slate-500 hover:bg-slate-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Modo desarrollo local. Al ingresar, se solicitarán tus datos personales y DPI.
              </p>

              <form onSubmit={handleDevGoogleSubmit} className="mt-4 space-y-3">
                <div>
                  <label htmlFor="dev-g-name" className="block text-xs font-semibold text-slate-700">
                    Nombre de tu cuenta Google
                  </label>
                  <input
                    id="dev-g-name"
                    type="text"
                    required
                    value={devGoogleName}
                    onChange={(e) => setDevGoogleName(e.target.value)}
                    placeholder="Ej. Ana Lucía Gómez"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label htmlFor="dev-g-email" className="block text-xs font-semibold text-slate-700">
                    Correo Gmail / Google
                  </label>
                  <input
                    id="dev-g-email"
                    type="email"
                    required
                    value={devGoogleEmail}
                    onChange={(e) => setDevGoogleEmail(e.target.value)}
                    placeholder="analucia@gmail.com"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
                >
                  {submitting ? 'Ingresando...' : 'Continuar con esta cuenta'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Acceso institucional CECOVE y verificación pública */}
        <div className="mt-5 space-y-2.5 text-center">
          <button
            type="button"
            onClick={onOpenOfficialExam}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50/50"
          >
            <KeyRound className="h-4 w-4 text-emerald-600" />
            ¿Tienes un PIN de Examen Oficial CECOVE?
          </button>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">
            <button
              type="button"
              onClick={onOpenVerify}
              className="font-medium text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
            >
              Verificar certificado por folio
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setEmail('evaluador@cecove.gt');
                setPassword('Evaluador2026!');
                setError(null);
              }}
              className="font-medium text-emerald-700 hover:underline"
            >
              Demo Evaluador CECOVE
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

