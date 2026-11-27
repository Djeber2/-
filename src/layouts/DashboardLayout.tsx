import React, { useState } from 'react';
import {
  AlertTriangle,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { LuxuryBackground } from '../components/background/LuxuryBackground';
import { PWAInstallButton } from '../components/common/PWAInstallPrompt';
import { BrandEmblem3D, GameIconBySlug } from '../components/icons/GameIcons';
import { useAuth } from '../contexts/AuthContext';
import { isSupabaseConfigured } from '../database/supabaseClient';
import { getGames } from '../services/storageService';
import { GameSlug } from '../types';

export type AppRoute =
  | 'dashboard'
  | 'apple'
  | 'dragon'
  | 'eastern'
  | 'gems'
  | 'royal'
  | 'kamikaz'
  | 'cups'
  | 'history';

interface DashboardLayoutProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  const { session, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const games = getGames();

  const bgVariant: 'dashboard' | GameSlug =
    currentRoute === 'apple' ||
    currentRoute === 'dragon' ||
    currentRoute === 'eastern' ||
    currentRoute === 'gems' ||
    currentRoute === 'royal' ||
    currentRoute === 'kamikaz' ||
    currentRoute === 'cups'
      ? currentRoute
      : 'dashboard';

  const handleNav = (route: AppRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="mb-6 flex items-center gap-3 border-b border-[#530a77]/12 pb-4">
          <BrandEmblem3D className="h-12 w-12 shrink-0" />
          <div>
            <div className="text-sm font-black tracking-wide text-[#2B063E]">『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』</div>
            <div className="text-[11px] font-medium text-[#6D577A]">منصة التوقعات الذكية</div>
          </div>
        </div>

        <nav className="space-y-1">
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className={`flex min-h-[42px] w-full items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-bold transition ${
              currentRoute === 'dashboard'
                ? 'border border-[#530a77]/25 bg-gradient-to-l from-[#530a77]/14 to-white/90 text-[#530a77] shadow-[0_4px_14px_rgba(83,10,119,0.08)]'
                : 'text-[#5A4269] hover:bg-[#530a77]/[0.06] hover:text-[#2B063E]'
            }`}
          >
            <LayoutDashboard className="h-5 w-5 shrink-0" />
            لوحة التحكم الرئيسية
          </button>

          <div className="px-3 pt-4 pb-1 text-[11px] font-bold text-[#7F6A8E]">
            ألعاب المحاكاة
          </div>

          {games.map((g) => (
            <button
              key={g.slug}
              type="button"
              disabled={!g.enabled}
              onClick={() => handleNav(g.slug)}
              className={`flex min-h-[42px] w-full items-center justify-between whitespace-nowrap rounded-xl px-3 py-2 text-sm font-bold transition ${
                currentRoute === g.slug
                  ? 'border border-[#530a77]/25 bg-gradient-to-l from-[#530a77]/14 to-white/90 text-[#530a77] shadow-[0_4px_14px_rgba(83,10,119,0.08)]'
                  : 'text-[#5A4269] hover:bg-[#530a77]/[0.06] hover:text-[#2B063E]'
              } ${!g.enabled ? 'cursor-not-allowed opacity-40' : ''}`}
            >
              <span className="flex items-center gap-2.5">
                <GameIconBySlug slug={g.slug} className="h-7 w-7 shrink-0" />
                <span>{g.nameAr}</span>
              </span>
              {!g.enabled && <span className="text-[11px] text-rose-600">معطلة</span>}
            </button>
          ))}

          <div className="px-3 pt-4 pb-1 text-[11px] font-bold text-[#7F6A8E]">
            السجلات
          </div>

          <button
            type="button"
            onClick={() => handleNav('history')}
            className={`flex min-h-[42px] w-full items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-bold transition ${
              currentRoute === 'history'
                ? 'border border-[#530a77]/25 bg-gradient-to-l from-[#530a77]/14 to-white/90 text-[#530a77] shadow-[0_4px_14px_rgba(83,10,119,0.08)]'
                : 'text-[#5A4269] hover:bg-[#530a77]/[0.06] hover:text-[#2B063E]'
            }`}
          >
            <History className="h-5 w-5 shrink-0" />
            سجل الجولات
          </button>
        </nav>
      </div>

      <div className="space-y-3 border-t border-[#530a77]/12 pt-4">
        <div className="space-y-0.5 px-1 text-xs">
          <div className="font-bold text-[#2B063E]">{session?.user.fullName}</div>
          <div className="font-mono-tabular text-[#6D577A]">ID: {session?.user.userCode}</div>
          <div className="text-[11px] text-[#7F6A8E]">
            {isSupabaseConfigured ? 'قاعدة بيانات سحابية (Supabase)' : 'حفظ محلي نشط'}
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="flex min-h-[40px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#530a77]/20 bg-white/75 py-2 text-xs font-bold text-[#3D0A57] transition hover:border-[#530a77]/40 hover:bg-white"
        >
          <LogOut className="h-4 w-4" />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );

  return (
    <LuxuryBackground variant={bgVariant}>
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 border-l border-[#530a77]/12 bg-gradient-to-b from-[#FAF7FC]/90 to-[#EFE7F4]/90 backdrop-blur-xl lg:block">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-[#2B063E]/35 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 h-full w-72 border-l border-[#530a77]/15 bg-gradient-to-b from-[#FAF7FC] to-[#EFE7F4]">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="إغلاق القائمة"
                className="absolute left-3 top-3 rounded-lg p-1.5 text-[#6D577A] hover:bg-[#530a77]/10 hover:text-[#2B063E]"
              >
                <X className="h-5 w-5" />
              </button>
              {sidebarContent}
            </aside>
          </div>
        )}

        {/* Main View */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between gap-4 border-b border-[#530a77]/12 bg-[#FAF7FC]/80 px-4 py-3 backdrop-blur-md lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="فتح القائمة"
                className="min-h-[40px] min-w-[40px] rounded-xl border border-[#530a77]/20 bg-white/70 p-2 text-[#2B063E] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <BrandEmblem3D className="h-8 w-8 shrink-0 lg:hidden" />
              <span className="whitespace-nowrap text-xs font-bold text-[#3D0A57]">
                منصة التوقعات الذكية
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="hidden items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-50/90 px-3 py-1.5 text-[11px] font-bold text-amber-900 md:inline-flex">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>
                  تنبيه: كل مفتاح مخصص لحساب وآيدي واحد فقط، ولا نتحمل خسارة فتحه على حساب آخر
                </span>
              </div>
              <PWAInstallButton />
            </div>
          </header>

          <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </LuxuryBackground>
  );
};
