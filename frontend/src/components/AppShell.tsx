import { useState, type ReactNode } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Search,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ProfileView } from './ProfileView';
import { GloveboxSearchView } from './GloveboxSearchView';
import { LearnView } from './LearnView';
import { ExamsView } from './ExamsView';
import { CecovePortalView } from './CecovePortalView';
import { InstallPwaButton } from './InstallPwaButton';

type TabId = 'learn' | 'exams' | 'search' | 'profile' | 'cecove';

interface NavItem {
  id: TabId;
  label: string;
  icon: ReactNode;
}

const BASE_NAV_ITEMS: NavItem[] = [
  { id: 'learn', label: 'Aprender', icon: <BookOpen className="h-5 w-5" /> },
  { id: 'exams', label: 'Exámenes', icon: <ClipboardCheck className="h-5 w-5" /> },
  { id: 'search', label: 'Buscador', icon: <Search className="h-5 w-5" /> },
  { id: 'profile', label: 'Perfil', icon: <UserIcon className="h-5 w-5" /> },
];

function BrandTrafficLogoSvg() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-10 w-10 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#1E3A8A" />
      {/* Semáforo digital estilizado */}
      <rect x="8.5" y="7" width="11" height="26" rx="4" fill="#0F172A" fillOpacity="0.45" />
      <circle cx="14" cy="12.5" r="2.6" fill="#EF4444" />
      <circle cx="14" cy="20" r="2.6" fill="#F59E0B" />
      <circle cx="14" cy="27.5" r="2.6" fill="#059669" />
      {/* Ruta vial en verde esmeralda */}
      <path
        d="M23 33C23 25.5 26 22.5 31.5 18.5C33.5 17 34 14.5 32.5 12.5C31 10.5 28 10.5 26 12.5"
        stroke="#059669"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M27 33C27 27.5 29 24.5 32.5 22"
        stroke="#34D399"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="2.5 2.5"
      />
    </svg>
  );
}

function LicenseCardIconSvg() {
  return (
    <svg
      viewBox="0 0 28 20"
      className="h-4 w-5.5 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="18"
        rx="3"
        fill="#FFFFFF"
        stroke="#94A3B8"
        strokeWidth="1.5"
      />
      <path d="M1.75 4C1.75 2.75736 2.75736 1.75 4 1.75H24C25.2426 1.75 26.25 2.75736 26.25 4V6H1.75V4Z" fill="#1E3A8A" />
      <rect x="3.5" y="8" width="7" height="8" rx="1.5" fill="#E2E8F0" />
      <circle cx="7" cy="10.6" r="1.4" fill="#64748B" />
      <path
        d="M4.8 15C4.8 13.7 5.75 12.8 7 12.8C8.25 12.8 9.2 13.7 9.2 15"
        fill="#64748B"
      />
      <rect x="12.5" y="8.8" width="11" height="1.8" rx="0.9" fill="#64748B" />
      <rect x="12.5" y="12" width="8.5" height="1.6" rx="0.8" fill="#94A3B8" />
      <rect x="12.5" y="14.8" width="6" height="1.4" rx="0.7" fill="#CBD5E1" />
    </svg>
  );
}

function StreakFlameIconSvg() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4.5 w-4.5 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12.6 2.4C12.8 5.2 11 7.1 9.5 8.7C8 10.3 6.5 12 6.5 14.6C6.5 18.1 9.1 20.8 12.5 20.8C16.2 20.8 18.8 17.9 18.8 14.2C18.8 11.4 17.4 9.1 15.6 7.5C15.5 9.1 14.6 10.1 13.6 10.3C14.3 8.1 14.1 4.9 12.6 2.4Z"
        fill="#EA580C"
        stroke="#C2410C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M12.4 10.8C11.2 12.1 10.1 13.3 10.1 15.1C10.1 17 11.4 18.4 13.1 18.4C14.9 18.4 16.1 17 16.1 15C16.1 13.4 15.2 12 13.9 11.1C13.7 12.1 13.1 12.6 12.4 10.8Z"
        fill="#F59E0B"
      />
      <circle cx="13" cy="15.5" r="1.3" fill="#FEF3C7" />
    </svg>
  );
}

function HeartsIconSvg() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4.5 w-4.5 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 20.3C12 20.3 4 15.1 4 9.4C4 6.6 6.2 4.5 8.8 4.5C10.4 4.5 11.8 5.3 12 6.5C12.2 5.3 13.6 4.5 15.2 4.5C17.8 4.5 20 6.6 20 9.4C20 15.1 12 20.3 12 20.3Z"
        fill="#EF4444"
        stroke="#DC2626"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 8.2C7.4 7.3 8.2 6.7 9.1 6.7"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AppShell() {
  const { user } = useAuth();
  const isCecoveStaff =
    user?.role === 'EXAMINER' || user?.role === 'CENTER_ADMIN' || user?.role === 'SUPER_ADMIN';

  const navItems: NavItem[] = isCecoveStaff
    ? [
        ...BASE_NAV_ITEMS,
        { id: 'cecove', label: 'Portal CECOVE', icon: <ShieldCheck className="h-5 w-5" /> },
      ]
    : BASE_NAV_ITEMS;

  const [activeTab, setActiveTab] = useState<TabId>(isCecoveStaff ? 'cecove' : 'learn');

  const license = user?.profile?.targetLicense ?? 'C';
  const streak = user?.profile?.streakDays ?? 0;
  const hearts = user?.profile?.hearts ?? 5;

  const renderContent = () => {
    switch (activeTab) {
      case 'learn':
        return <LearnView onNavigateToExams={() => setActiveTab('exams')} />;
      case 'exams':
        return <ExamsView />;
      case 'search':
        return <GloveboxSearchView />;
      case 'profile':
        return <ProfileView />;
      case 'cecove':
        return isCecoveStaff ? <CecovePortalView /> : <LearnView />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Barra superior móvil con identidad E-Vial y píldoras táctiles */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2.5 md:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('learn')}
          className="flex items-center gap-2 text-left"
          aria-label="Ir al inicio de E-Vial"
        >
          <BrandTrafficLogoSvg />
          <span className="text-sm font-extrabold tracking-tight text-slate-900">E-Vial</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            title="Cambiar categoría de licencia"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-200 border-b-[4px] bg-white px-2.5 py-1 text-xs font-bold text-slate-800 shadow-2xs transition hover:border-slate-300 active:translate-y-0.5"
          >
            <LicenseCardIconSvg />
            <span>
              Licencia:{' '}
              <span className="font-extrabold text-emerald-600">{license}</span>
            </span>
          </button>

          <div className="inline-flex items-center gap-1 rounded-full border-2 border-slate-200 border-b-[4px] bg-white px-2.5 py-1 text-xs font-bold text-slate-800 shadow-2xs">
            <StreakFlameIconSvg />
            <span>{streak}</span>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border-2 border-slate-200 border-b-[4px] bg-white px-2.5 py-1 text-xs font-bold text-slate-800 shadow-2xs">
            <HeartsIconSvg />
            <span>{hearts}</span>
          </div>
        </div>
      </header>

      <div className="flex min-h-screen">
        {/* Barra lateral escritorio */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5 md:flex">
          <div className="flex items-center gap-3 px-2">
            <BrandTrafficLogoSvg />
            <div>
              <p className="text-base font-extrabold leading-tight tracking-tight text-slate-900">
                E-Vial
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Educación Vial · Guatemala
              </p>
            </div>
          </div>

          <nav className="mt-8 space-y-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Área principal */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Cabecera escritorio */}
          <header className="hidden items-center justify-between border-b border-slate-200 bg-white px-8 py-4 md:flex">
            <h1 className="text-lg font-bold text-slate-900">
              {navItems.find((item) => item.id === activeTab)?.label}
            </h1>

            <div className="flex items-center gap-3 text-sm">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                title="Cambiar categoría de licencia en tu perfil"
                className="inline-flex items-center gap-2 rounded-full border-2 border-slate-200 border-b-[4px] bg-white px-3.5 py-1.5 font-bold text-slate-800 shadow-2xs transition hover:border-slate-300 active:translate-y-0.5"
              >
                <LicenseCardIconSvg />
                <span>
                  Licencia:{' '}
                  <span className="font-extrabold text-emerald-600">{license}</span>
                </span>
              </button>

              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-200 border-b-[4px] bg-white px-3.5 py-1.5 font-bold text-slate-800 shadow-2xs">
                <StreakFlameIconSvg />
                <span>Racha: {streak}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-slate-200 border-b-[4px] bg-white px-3.5 py-1.5 font-bold text-slate-800 shadow-2xs">
                <HeartsIconSvg />
                <span>Vidas: {hearts}</span>
              </div>
            </div>
          </header>

          <main className="flex-1 bg-white px-4 py-6 pb-36 md:px-8 md:py-8 md:pb-10">
            <div className="mx-auto max-w-6xl">
              <InstallPwaButton variant="banner" />
              {renderContent()}
            </div>
          </main>
        </div>
      </div>

      {/* Navegación inferior fija móvil */}
      <nav
        className={`fixed inset-x-0 bottom-0 z-20 grid border-t border-slate-200 bg-white md:hidden ${
          navItems.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
        }`}
      >
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium transition ${
                active ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
