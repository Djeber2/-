import React from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  LogOut,
  PauseCircle,
  Play,
} from 'lucide-react';
import { PromoCard } from '../components/common/PromoCard';
import { BrandEmblem3D, GameIconBySlug } from '../components/icons/GameIcons';
import { useAuth } from '../contexts/AuthContext';
import { isSupabaseConfigured } from '../database/supabaseClient';
import { AppRoute } from '../layouts/DashboardLayout';
import {
  getActivityLogs,
  getGames,
  getSessions,
} from '../services/storageService';

interface DashboardPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { session, logout } = useAuth();
  const games = getGames();
  const sessions = getSessions().filter((s) => s.userId === session?.user.id);
  const logs = getActivityLogs()
    .filter((l) => l.userId === session?.user.id)
    .slice(0, 5);

  const totalRounds = sessions.length;
  const successRounds = sessions.filter((s) => s.status === 'completed').length;
  const stoppedRounds = sessions.filter((s) => s.status === 'stopped').length;

  return (
    <div className="space-y-6">
      {/* Welcome & Account Info */}
      <section className="glass-panel flex flex-col gap-5 rounded-2xl p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <BrandEmblem3D className="hidden h-16 w-16 shrink-0 sm:block" />
          <div className="space-y-2">
            <div className="text-xs font-bold text-[#530a77]">
              {isSupabaseConfigured ? 'لوحة التحكم الذكية · متصل بـ Supabase' : 'لوحة التحكم الذكية'}
            </div>
            <h1 className="text-2xl font-black text-[#2B063E] sm:text-3xl">
              مرحباً، {session?.user.fullName}
            </h1>
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6D577A]">
            <span>
              ID المستخدم:{' '}
              <strong className="font-mono-tabular text-[#2B063E]">{session?.user.userCode}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              حالة الحساب:{' '}
              <strong className="text-[#2B063E]">
                {session?.user.status === 'active' ? 'نشط' : 'معطل'}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              حالة مفتاح التفعيل:{' '}
              <strong className="text-[#530a77]">
                {session?.accessKey.status === 'active' ? 'مفعّل' : session?.accessKey.status}
              </strong>
            </span>
          </div>
          <div className="mt-2 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-50/90 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              تنبيه: كل مفتاح مخصص لحساب وآيدي واحد فقط، وفي حال فتح حساب آخر والمفتاح ليس مفتاحه لا نتحمل الخسارة.
            </span>
          </div>
          </div>
        </div>

        <button
          type="button"
          onClick={logout}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#530a77]/20 bg-white/75 px-5 py-2.5 text-xs font-bold text-[#3D0A57] transition hover:border-[#530a77]/40 hover:bg-white"
        >
          <LogOut className="h-4 w-4" />
          تسجيل الخروج
        </button>
      </section>

      {/* Promotional Information Card */}
      <PromoCard />

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6D577A]">
            <span>عدد الجولات المنفذة</span>
            <Activity className="h-5 w-5 text-[#530a77]" />
          </div>
          <div className="font-mono-tabular mt-2 text-3xl font-black text-[#2B063E]">
            {totalRounds}
          </div>
        </div>

        <div className="glass-panel-emerald rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#5A4269]">
            <span>عدد الجولات الناجحة</span>
            <CheckCircle2 className="h-5 w-5 text-[#530a77]" />
          </div>
          <div className="font-mono-tabular mt-2 text-3xl font-black text-[#530a77]">
            {successRounds}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6D577A]">
            <span>عدد الجولات المتوقفة</span>
            <PauseCircle className="h-5 w-5 text-[#7F6A8E]" />
          </div>
          <div className="font-mono-tabular mt-2 text-3xl font-black text-[#4B325C]">
            {stoppedRounds}
          </div>
        </div>
      </section>

      {/* 5 Games Grid */}
      <section>
        <h2 className="mb-4 text-lg font-extrabold text-[#2B063E]">ألعاب المحاكاة المستقلة</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <motion.div
              key={game.slug}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.18 }}
              className="glass-panel flex flex-col justify-between rounded-2xl p-5 shadow-[0_12px_28px_rgba(83,10,119,0.1)] transition hover:border-[#530a77]/35 hover:shadow-[0_18px_36px_rgba(83,10,119,0.16)]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-gradient-to-br from-white to-[#F2E8FA] p-1 shadow-[0_8px_18px_rgba(83,10,119,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]">
                    <GameIconBySlug slug={game.slug} className="h-full w-full" />
                  </div>
                  <span className="text-[11px] font-bold tracking-wider text-[#530a77]">
                    {game.nameEn}
                  </span>
                </div>
                <h3 className="text-lg font-black text-[#2B063E]">{game.nameAr}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#664E75]">
                  {game.descriptionAr}
                </p>
              </div>

              <button
                type="button"
                disabled={!game.enabled}
                onClick={() => onNavigate(game.slug)}
                className="btn-gold mt-5 flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl py-2.5 text-xs disabled:opacity-40"
              >
                <Play className="h-4 w-4" />
                {game.enabled ? 'دخول اللعبة' : 'اللعبة معطلة مؤقتاً'}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Rounds & Activity Logs */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#2B063E]">سجل الجولات الأخيرة</h3>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#530a77] hover:underline"
            >
              عرض الكل <ChevronLeft className="h-4 w-4" />
            </button>
          </div>

          {sessions.length === 0 ? (
            <p className="py-8 text-center text-xs text-[#6D577A]">
              لا توجد جولات مسجلة بعد. ابدأ أي لعبة لإظهار النتائج هنا.
            </p>
          ) : (
            <div className="divide-y divide-[#530a77]/10">
              {sessions.slice(0, 5).map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <GameIconBySlug slug={s.gameSlug} className="h-8 w-8 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#2B063E]">
                        جولة #{s.roundNumber} ·{' '}
                        {games.find((g) => g.slug === s.gameSlug)?.nameEn ?? s.gameSlug.toUpperCase()}
                      </div>
                      <div className="text-[11px] text-[#6D577A]">{s.resultSummary}</div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 text-[11px] font-bold ${
                      s.status === 'completed'
                        ? 'text-[#530a77]'
                        : s.status === 'stopped'
                        ? 'text-[#6D577A]'
                        : 'text-rose-600'
                    }`}
                  >
                    {s.status === 'completed'
                      ? 'ناجحة'
                      : s.status === 'stopped'
                      ? 'متوقفة'
                      : 'منتهية'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <h3 className="mb-4 text-base font-extrabold text-[#2B063E]">آخر النشاطات</h3>
          {logs.length === 0 ? (
            <p className="py-8 text-center text-xs text-[#6D577A]">لا توجد نشاطات حديثة.</p>
          ) : (
            <div className="divide-y divide-[#530a77]/10">
              {logs.map((log) => (
                <div key={log.id} className="flex items-center justify-between gap-3 py-3 text-xs">
                  <div>
                    <div className="font-bold text-[#2B063E]">{log.action}</div>
                    <div className="text-[11px] text-[#6D577A]">{log.details}</div>
                  </div>
                  <span className="font-mono-tabular shrink-0 text-[11px] text-[#6D577A]">
                    {new Date(log.createdAt).toLocaleTimeString('ar-EG')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
