import React, { useState } from 'react';
import { OfflineIndicator } from './components/common/PWAInstallPrompt';
import { ToastContainer } from './components/common/ToastContainer';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppleGamePage } from './games/AppleGame/AppleGamePage';
import { CupsGamePage } from './games/CupsGame/CupsGamePage';
import { DragonGamePage } from './games/DragonGame/DragonGamePage';
import { EasternGamePage } from './games/EasternGame/EasternGamePage';
import { GemsGamePage } from './games/GemsGame/GemsGamePage';
import { KamikazGamePage } from './games/KamikazGame/KamikazGamePage';
import { RoyalFeastGamePage } from './games/RoyalFeastGame/RoyalFeastGamePage';
import { AppRoute, DashboardLayout } from './layouts/DashboardLayout';
import { DashboardPage } from './pages/DashboardPage';
import { HistoryPage } from './pages/HistoryPage';
import { LoginPage } from './pages/LoginPage';

const AppRouter: React.FC = () => {
  const { session, loading } = useAuth();
  const [route, setRoute] = useState<AppRoute>('dashboard');

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F5F0F8] via-[#EAE0F1] to-[#E2D4EC] text-sm font-bold text-[#2B063E]">
        جاري تهيئة 『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』...
      </div>
    );
  }

  if (!session) {
    return <LoginPage />;
  }

  return (
    <DashboardLayout currentRoute={route} onNavigate={setRoute}>
      {route === 'dashboard' && <DashboardPage onNavigate={setRoute} />}
      {route === 'apple' && <AppleGamePage />}
      {route === 'dragon' && <DragonGamePage />}
      {route === 'eastern' && <EasternGamePage />}
      {route === 'gems' && <GemsGamePage />}
      {route === 'royal' && <RoyalFeastGamePage />}
      {route === 'kamikaz' && <KamikazGamePage />}
      {route === 'cups' && <CupsGamePage />}
      {route === 'history' && <HistoryPage />}
    </DashboardLayout>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <ToastContainer />
      <OfflineIndicator />
      <AppRouter />
    </AuthProvider>
  );
}
