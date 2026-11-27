import React, { useMemo, useState } from 'react';
import { Calendar, Filter, History } from 'lucide-react';
import { GameIconBySlug } from '../components/icons/GameIcons';
import { useAuth } from '../contexts/AuthContext';
import { getGames, getSessions } from '../services/storageService';
import { GameSlug, RoundStatus } from '../types';

export const HistoryPage: React.FC = () => {
  const { session } = useAuth();
  const games = getGames();
  const allSessions = getSessions().filter((s) => s.userId === session?.user.id);

  const [gameFilter, setGameFilter] = useState<'all' | GameSlug>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | RoundStatus>('all');
  const [dateFilter, setDateFilter] = useState<string>('');

  const filtered = useMemo(() => {
    return allSessions.filter((s) => {
      if (gameFilter !== 'all' && s.gameSlug !== gameFilter) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (dateFilter && s.startedAt.slice(0, 10) !== dateFilter) return false;
      return true;
    });
  }, [allSessions, dateFilter, gameFilter, statusFilter]);

  const gameLabel = (slug: GameSlug) =>
    games.find((g) => g.slug === slug)?.nameAr ?? slug.toUpperCase();

  return (
    <div className="space-y-6">
      <div className="glass-panel flex flex-col gap-4 rounded-2xl p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#530a77]/15 bg-[#530a77]/10 text-[#530a77]">
            <History className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-[#2B063E]">سجل الجولات</h1>
            <p className="text-xs text-[#6D577A]">
              عرض وتصفية جميع جولات المحاكاة المنفذة حسب اللعبة والتاريخ والحالة
            </p>
          </div>
        </div>
        <span className="font-mono-tabular text-xs font-bold text-[#530a77]">
          إجمالي النتائج: {filtered.length}
        </span>
      </div>

      {/* Filters */}
      <div className="glass-panel grid grid-cols-1 gap-4 rounded-2xl p-5 md:grid-cols-3">
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#4B325C]">
            <Filter className="h-3.5 w-3.5" /> اللعبة
          </label>
          <select
            value={gameFilter}
            onChange={(e) => setGameFilter(e.target.value as 'all' | GameSlug)}
            className="min-h-[42px] w-full rounded-xl border border-[#530a77]/20 bg-white/85 px-3 py-2 text-xs font-bold text-[#2B063E] outline-none focus:border-[#530a77]"
          >
            <option value="all">جميع الألعاب</option>
            {games.map((g) => (
              <option key={g.slug} value={g.slug}>
                {g.nameAr}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#4B325C]">
            <Filter className="h-3.5 w-3.5" /> حالة الجولة
          </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | RoundStatus)}
            className="min-h-[42px] w-full rounded-xl border border-[#530a77]/20 bg-white/85 px-3 py-2 text-xs font-bold text-[#2B063E] outline-none focus:border-[#530a77]"
          >
            <option value="all">جميع الحالات</option>
            <option value="completed">ناجحة / مكتملة</option>
            <option value="stopped">متوقفة</option>
            <option value="lost">خيار خطر / منتهية</option>
            <option value="running">قيد التشغيل</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#4B325C]">
            <Calendar className="h-3.5 w-3.5" /> التاريخ
          </label>
          <div className="flex gap-2">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-[#530a77]/20 bg-white/85 px-3 py-2 text-xs font-bold text-[#2B063E] outline-none focus:border-[#530a77]"
            />
            {dateFilter && (
              <button
                type="button"
                onClick={() => setDateFilter('')}
                className="min-h-[42px] whitespace-nowrap rounded-xl border border-[#530a77]/20 bg-white/80 px-3 text-xs font-bold text-[#530a77] hover:bg-white"
              >
                مسح
              </button>
            )}
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="glass-panel overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="border-b border-[#530a77]/12 bg-[#530a77]/[0.05] text-[#4B325C]">
              <tr>
                <th className="p-4">اسم اللعبة</th>
                <th className="p-4">رقم الجولة</th>
                <th className="p-4">التاريخ</th>
                <th className="p-4">وقت التنفيذ</th>
                <th className="p-4">إعدادات الجولة</th>
                <th className="p-4">نتيجة المحاكاة</th>
                <th className="p-4">حالة الجولة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#530a77]/10">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#6D577A]">
                    لا توجد جولات مطابقة لمعايير التصفية الحالية.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-white/60">
                    <td className="p-4">
                      <div className="flex items-center gap-2.5 font-bold text-[#2B063E]">
                        <GameIconBySlug slug={item.gameSlug} className="h-8 w-8 shrink-0" />
                        <span>{gameLabel(item.gameSlug)}</span>
                      </div>
                    </td>
                    <td className="font-mono-tabular p-4 font-extrabold text-[#530a77]">
                      #{item.roundNumber}
                    </td>
                    <td className="font-mono-tabular p-4 text-[#6D577A]">
                      {new Date(item.startedAt).toLocaleDateString('ar-EG')}
                    </td>
                    <td className="font-mono-tabular p-4 text-[#6D577A]">
                      {new Date(item.startedAt).toLocaleTimeString('ar-EG')}
                    </td>
                    <td className="font-mono-tabular p-4 text-[11px] text-[#6D577A]" dir="ltr">
                      {JSON.stringify(item.settings)}
                    </td>
                    <td className="p-4 text-[#2B063E]">{item.resultSummary}</td>
                    <td className="p-4">
                      <span
                        className={`font-bold ${
                          item.status === 'completed'
                            ? 'text-[#530a77]'
                            : item.status === 'stopped'
                            ? 'text-[#6D577A]'
                            : 'text-rose-600'
                        }`}
                      >
                        {item.status === 'completed'
                          ? 'مكتملة'
                          : item.status === 'stopped'
                          ? 'متوقفة'
                          : item.status === 'lost'
                          ? 'خسارة'
                          : 'جارية'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
