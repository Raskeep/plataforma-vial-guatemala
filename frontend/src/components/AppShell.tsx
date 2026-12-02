import { useState, type ReactNode } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Flame,
  Heart,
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
      {/* Barra superior móvil minimalista */}
      <header className="sticky top-0 z-20 grid grid-cols-3 items-center border-b border-slate-200 bg-white px-4 py-3 md:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className="justify-self-start text-sm font-semibold text-sky-600 transition hover:text-sky-700"
        >
          Perfil
        </button>

        <div className="justify-self-center">
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-800">
            Licencia <span className="text-emerald-700">{license}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 justify-self-end text-xs font-bold">
          <span className="inline-flex items-center gap-1 text-amber-600">
            <Flame className="h-4 w-4 fill-amber-500 text-amber-500" />
            {streak}
          </span>
          <span className="inline-flex items-center gap-1 text-rose-600">
            <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
            {hearts}
          </span>
        </div>
      </header>

      <div className="flex min-h-screen">
        {/* Barra lateral escritorio */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5 md:flex">
          <div className="flex items-center gap-2.5 px-2">
            <img
              src="/logo-evial-mark.png"
              alt="E-Vial"
              className="h-10 w-10 shrink-0 object-contain"
            />
            <div>
              <p className="text-base font-extrabold leading-tight tracking-tight text-slate-900">
                E-Vial
              </p>
              <p className="text-xs text-slate-500">Guatemala</p>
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

            <div className="flex items-center gap-3 text-sm font-semibold">
              <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700">
                Licencia objetivo: <span className="text-emerald-700">{license}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700">
                <Flame className="h-4 w-4 text-amber-500" />
                <span>Racha: {streak}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700">
                <Heart className="h-4 w-4 text-rose-500" />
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

