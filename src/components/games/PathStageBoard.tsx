import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Play, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { StageRowData } from '../../hooks/usePathStageGame';
import { getStageMultiplier, getStageSafeCount } from '../../services/simulationEngine';
import { RoundStatus } from '../../types';
import {
  AppleIcon3D,
  FireDragonIcon3D,
  GameIconBySlug,
  GenieHazardIcon3D,
  GoldCoinsIcon3D,
  MagicLampIcon3D,
  PlaneCrashedIcon3D,
  PlaneIntactIcon3D,
  RottenAppleIcon3D,
} from '../icons/GameIcons';

interface PathStageBoardProps {
  theme: 'apple' | 'dragon' | 'eastern' | 'kamikaz';
  titleAr: string;
  subtitleAr: string;
  colsCount: number;
  totalStages: number;
  status: RoundStatus;
  currentStage: number;
  currentRow: StageRowData | null;
  roundNumber: number | null;
  onStartPrediction: () => void;
  onPickCell: (colIndex: number) => void;
  onNext: () => void;
  onRestart: () => void;
}

export const PathStageBoard: React.FC<PathStageBoardProps> = ({
  theme,
  titleAr,
  subtitleAr,
  colsCount,
  totalStages,
  status,
  currentStage,
  currentRow,
  roundNumber,
  onStartPrediction,
  onPickCell,
  onNext,
  onRestart,
}) => {
  const isKamikaz = theme === 'kamikaz';
  const isDragon = theme === 'dragon';
  const isEastern = theme === 'eastern';
  const safeTotal = getStageSafeCount(theme, currentStage);
  const hazardTotal = colsCount - safeTotal;
  const multiplier = getStageMultiplier(theme, currentStage);
  const isLastStage = currentStage + 1 >= totalStages;

  const canAdvance =
    currentRow !== null && currentRow.isSafe === true && status !== 'completed';

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Compact Header */}
      <div className="glass-panel flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#530a77]/15 bg-white/85 p-1 shadow-sm">
            <GameIconBySlug slug={theme} className="h-full w-full" />
          </div>
          <div>
            <h1 className="text-xl font-black text-[#2B063E] sm:text-2xl">{titleAr}</h1>
            <p className="mt-0.5 text-xs text-[#6D577A] sm:text-sm">{subtitleAr}</p>
          </div>
        </div>

        {roundNumber && (
          <span className="font-mono-tabular self-start text-xs font-bold text-[#530a77] sm:self-center">
            جولة #{roundNumber}
          </span>
        )}
      </div>

      {/* Stage Progress Bar */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-black text-[#2B063E]">
              السطر {currentStage + 1} من {totalStages}
            </span>
            <span className="font-mono-tabular rounded-lg border border-[#530a77]/20 bg-white/85 px-2.5 py-0.5 text-xs font-extrabold text-[#530a77]">
              {multiplier}
            </span>
          </div>
          <div className="text-xs font-bold text-[#6D577A]">
            <span className="text-[#530a77]">
              {safeTotal}{' '}
              {isDragon ? 'عملة ذهبية' : isEastern ? 'مصباح آمن' : 'سليمة'}
            </span>
            <span className="mx-1.5 text-[#530a77]/30">·</span>
            <span className="text-rose-600">
              {hazardTotal}{' '}
              {isKamikaz
                ? 'محطمة'
                : isDragon
                ? 'تنين نار'
                : isEastern
                ? 'المارد'
                : 'معضوضة'}
            </span>
          </div>
        </div>

        <div
          className={`grid gap-1.5 ${
            totalStages === 12 ? 'grid-cols-6 sm:grid-cols-12' : 'grid-cols-5 sm:grid-cols-10'
          }`}
        >
          {Array.from({ length: totalStages }, (_, idx) => {
            const passed =
              idx < currentStage ||
              (idx === currentStage && status === 'completed');
            const active = idx === currentStage && status !== 'completed';
            const lostHere = idx === currentStage && status === 'lost';

            return (
              <div
                key={idx}
                className={`font-mono-tabular flex h-7 items-center justify-center rounded-lg text-[11px] font-bold transition ${
                  lostHere
                    ? 'border border-rose-400 bg-rose-100 text-rose-700'
                    : passed
                    ? 'border border-[#530a77]/30 bg-[#530a77]/12 text-[#530a77]'
                    : active
                    ? 'border border-[#530a77] bg-[#530a77] text-white shadow-[0_4px_12px_rgba(83,10,119,0.28)]'
                    : 'border border-[#530a77]/12 bg-white/75 text-[#7F6A8E]'
                }`}
              >
                {idx + 1}
              </div>
            );
          })}
        </div>
      </div>

      {/* Single Active Row Card */}
      <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-7">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.65),transparent_65%)]" />

        <div className="relative z-10 space-y-6">
          <div className="text-center">
            <div className="text-xs font-semibold text-[#5A4269]">
              {currentRow === null
                ? 'اضغط «ابدأ التوقع» أو اختر إحدى الخانات الخمس مباشرة'
                : status === 'lost'
                ? isKamikaz
                  ? 'انكشفت طائرة محطمة في هذا السطر'
                  : isDragon
                  ? 'انكشف تنين ينفث نار في هذا السطر'
                  : isEastern
                  ? 'انكشف المارد في هذا السطر'
                  : 'انكشفت تفاحة معضوضة في هذا السطر'
                : status === 'completed'
                ? `تم اجتياز جميع السطور (${totalStages}) والوصول إلى النهاية بنجاح`
                : 'اختر «التالي» عند الفوز أو «إعادة البدء» عند الخسارة'}
            </div>
          </div>

          {/* 5 Slots of the Current Row Only — 3D Tactile Stage */}
          <div
            className="stage-3d-perspective grid gap-2.5 sm:gap-4"
            style={{ gridTemplateColumns: `repeat(${colsCount}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: colsCount }, (_, colIdx) => {
              const revealed = currentRow !== null;
              const isSafeSlot = currentRow?.safeIndices.includes(colIdx) ?? false;
              const isSelected = currentRow?.selectedCol === colIdx;

              return (
                <motion.button
                  key={`${currentStage}-${colIdx}`}
                  type="button"
                  disabled={revealed}
                  whileTap={!revealed ? { scale: 0.95 } : undefined}
                  initial={revealed ? { scale: 0.72, rotateX: 48, opacity: 0.4 } : false}
                  animate={{ scale: 1, rotateX: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  onClick={() => onPickCell(colIdx)}
                  className={`relative flex aspect-square min-h-[72px] items-center justify-center rounded-2xl p-1.5 transition sm:p-2 ${
                    !revealed
                      ? isDragon
                        ? 'tile-3d-gold cursor-pointer'
                        : 'tile-3d-idle cursor-pointer'
                      : isSelected && isSafeSlot
                      ? 'tile-3d-safe border-2 border-[#530a77] bg-gradient-to-br from-white via-[#F5EAFC] to-[#E5CEF6]'
                      : isSelected && !isSafeSlot
                      ? 'tile-3d-hazard border-2 border-rose-500 bg-gradient-to-br from-rose-50 to-rose-100'
                      : isSafeSlot
                      ? 'tile-3d-safe border border-[#530a77]/30 bg-white/90'
                      : 'tile-3d-hazard border border-rose-300 bg-rose-50/80'
                  }`}
                >
                  {!revealed ? (
                    <div className="flex h-full w-full items-center justify-center rounded-xl border border-white/75 bg-gradient-to-b from-white/75 to-[#E9DAF5]/45 shadow-inner">
                      <span className="font-mono-tabular text-sm font-black text-[#5A4269]">
                        {colIdx + 1}
                      </span>
                    </div>
                  ) : isKamikaz ? (
                    isSafeSlot ? (
                      <motion.div
                        animate={isSelected ? { y: [-2, 2, -2], x: [0, 3, 0] } : undefined}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="flex h-full w-full items-center justify-center"
                      >
                        <PlaneIntactIcon3D className="h-12 w-12 sm:h-16 sm:w-16" />
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0.65, rotate: -10 }}
                        animate={{ scale: [1, 1.12, 1], rotate: 0 }}
                        transition={{ duration: 0.35 }}
                        className="flex h-full w-full items-center justify-center"
                      >
                        <PlaneCrashedIcon3D className="h-12 w-12 sm:h-16 sm:w-16" />
                      </motion.div>
                    )
                  ) : isDragon ? (
                    isSafeSlot ? (
                      <GoldCoinsIcon3D className="h-12 w-12 sm:h-16 sm:w-16" />
                    ) : (
                      <motion.div
                        initial={{ scale: 0.78 }}
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{ duration: 0.35 }}
                        className="h-full w-full"
                      >
                        <FireDragonIcon3D className="h-full w-full" />
                      </motion.div>
                    )
                  ) : isEastern ? (
                    isSafeSlot ? (
                      <MagicLampIcon3D className="h-full w-full" />
                    ) : (
                      <motion.div
                        initial={{ scale: 0.78 }}
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{ duration: 0.35 }}
                        className="h-full w-full"
                      >
                        <GenieHazardIcon3D className="h-full w-full" />
                      </motion.div>
                    )
                  ) : isSafeSlot ? (
                    <AppleIcon3D className="h-full w-full" />
                  ) : (
                    <RottenAppleIcon3D className="h-full w-full" />
                  )}

                  {isSelected && (
                    <span
                      className={`absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-black shadow-sm ${
                        isSafeSlot
                          ? 'bg-[#530a77] text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {isSafeSlot
                        ? isDragon
                          ? 'ذهب آمن'
                          : isEastern
                          ? 'مصباح آمن'
                          : 'آمن'
                        : isKamikaz
                        ? 'محطمة'
                        : isDragon
                        ? 'تنين نار'
                        : isEastern
                        ? 'المارد'
                        : 'معضوضة'}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Result Banners */}
          {status === 'lost' && (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-rose-300 bg-rose-50/90 px-4 py-3 text-xs font-bold text-rose-800">
              <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
              خسارة في السطر {currentStage + 1} — اضغط إعادة البدء للعودة إلى السطر الأول
            </div>
          )}

          {status === 'completed' && (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-[#530a77]/25 bg-[#530a77]/10 px-4 py-3 text-xs font-bold text-[#3B0855]">
              <Trophy className="h-4 w-4 shrink-0 text-[#530a77]" />
              فوز كامل! اكتملت السطور الـ {totalStages} بنجاح ({multiplier})
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {currentRow === null && (
              <>
                <button
                  type="button"
                  onClick={onStartPrediction}
                  className="btn-emerald flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm sm:flex-none sm:min-w-[200px]"
                >
                  <Play className="h-4 w-4" />
                  ابدأ التوقع
                </button>
                {currentStage > 0 && (
                  <button
                    type="button"
                    onClick={onRestart}
                    className="flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#530a77]/20 bg-white/80 px-5 py-3 text-sm font-bold text-[#3D0A57] transition hover:bg-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                    إعادة البدء
                  </button>
                )}
              </>
            )}

            {canAdvance && (
              <>
                <button
                  type="button"
                  onClick={onNext}
                  className="btn-emerald flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm sm:flex-none sm:min-w-[200px]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {isLastStage ? 'فوز · إنهاء الجولة' : `التالي (السطر ${currentStage + 2})`}
                </button>
                <button
                  type="button"
                  onClick={onRestart}
                  className="flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-rose-300 bg-rose-50 px-6 py-3 text-sm font-extrabold text-rose-700 transition hover:bg-rose-100 sm:flex-none sm:min-w-[180px]"
                >
                  <RotateCcw className="h-4 w-4" />
                  إعادة البدء
                </button>
              </>
            )}

            {(status === 'lost' || status === 'completed') && (
              <button
                type="button"
                onClick={onRestart}
                className="btn-gold flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm sm:w-auto sm:min-w-[220px]"
              >
                <RotateCcw className="h-4 w-4" />
                إعادة البدء
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Compact Legend */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#6D577A]">
        {isKamikaz ? (
          <>
            <span className="flex items-center gap-2">
              <PlaneIntactIcon3D className="h-6 w-6" />
              <strong className="text-[#2B063E]">طائرة سليمة</strong>
            </span>
            <span className="flex items-center gap-2">
              <PlaneCrashedIcon3D className="h-6 w-6" />
              <strong className="text-rose-600">طائرة محطمة</strong>
            </span>
          </>
        ) : isDragon ? (
          <>
            <span className="flex items-center gap-2">
              <GoldCoinsIcon3D className="h-6 w-6" />
              <strong className="text-[#2B063E]">عملات ذهبية آمنة</strong>
            </span>
            <span className="flex items-center gap-2">
              <FireDragonIcon3D className="h-6 w-6" />
              <strong className="text-rose-600">تنين ينفث نار</strong>
            </span>
          </>
        ) : isEastern ? (
          <>
            <span className="flex items-center gap-2">
              <MagicLampIcon3D className="h-6 w-6" />
              <strong className="text-[#2B063E]">مصباح علاء الدين آمن</strong>
            </span>
            <span className="flex items-center gap-2">
              <GenieHazardIcon3D className="h-6 w-6" />
              <strong className="text-rose-600">المارد</strong>
            </span>
          </>
        ) : (
          <>
            <span className="flex items-center gap-2">
              <AppleIcon3D className="h-6 w-6" />
              <strong className="text-[#2B063E]">تفاحة سليمة</strong>
            </span>
            <span className="flex items-center gap-2">
              <RottenAppleIcon3D className="h-6 w-6" />
              <strong className="text-rose-600">تفاحة معضوضة</strong>
            </span>
          </>
        )}
      </div>
    </div>
  );
};
