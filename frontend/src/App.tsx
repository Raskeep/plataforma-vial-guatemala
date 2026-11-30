import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthView } from './components/AuthView';
import { AppShell } from './components/AppShell';
import { OfficialExamView } from './components/OfficialExamView';
import { PublicVerifyView } from './components/PublicVerifyView';
import { CompleteProfileView } from './components/CompleteProfileView';
import { OfflineBanner } from './components/OfflineBanner';

type PublicRoute = 'auth' | 'official-exam' | 'verify';

function AppContent() {
  const { user, isLoading, refreshUser } = useAuth();
  const [publicRoute, setPublicRoute] = useState<PublicRoute>('auth');
  const [verifyFolio, setVerifyFolio] = useState<string>('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const folioParam = params.get('verify');
    if (folioParam) {
      setVerifyFolio(folioParam);
      setPublicRoute('verify');
    }
  }, []);

  if (publicRoute === 'verify') {
    return (
      <PublicVerifyView
        initialFolio={verifyFolio}
        onBack={() => {
          setPublicRoute('auth');
          setVerifyFolio('');
          if (window.location.search) {
            window.history.replaceState({}, '', window.location.pathname);
          }
        }}
      />
    );
  }

  if (publicRoute === 'official-exam') {
    return (
      <OfficialExamView
        onBack={() => setPublicRoute('auth')}
        onOpenVerify={(folio) => {
          setVerifyFolio(folio);
          setPublicRoute('verify');
        }}
      />
    );
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-emerald-600" />
          <p className="mt-3 text-sm font-medium text-slate-500">Cargando sesión...</p>
        </div>
      </main>
    );
  }

  return (
    <>
      <OfflineBanner onReconnect={() => void refreshUser()} />
      {!user ? (
        <AuthView
          onOpenOfficialExam={() => setPublicRoute('official-exam')}
          onOpenVerify={() => setPublicRoute('verify')}
        />
      ) : user.role === 'STUDENT' && !user.cui ? (
        <CompleteProfileView />
      ) : (
        <AppShell />
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
