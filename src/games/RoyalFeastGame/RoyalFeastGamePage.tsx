import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, Sparkles, Trophy, XCircle } from 'lucide-react';
import {
  GoldenClocheIcon3D,
  PoisonVialIcon3D,
  RoyalFeastDishIcon3D,
  RoyalFeastLogo3D,
} from '../../components/icons/GameIcons';
import { useAuth } from '../../contexts/AuthContext';
import {
  createSimulationSession,
  finishSimulationSession,
  generateGemsBoard,
} from '../../services/simulationEngine';
import { PredictionStep, RoundStatus } from '../../types';

const POISON_COUNT = 1;
const TOTAL_SAFE = 25 - POISON_COUNT;

export const RoyalFeastGamePage: React.FC = () => {
  const { session, pushToast } = useAuth();
  const [status, setStatus] = useState<RoundStatus>('idle');
  const [poisons, setPoisons] = useState<Set<number>>(new Set());
  const [revealedSafe, setRevealedSafe] = useState<Set<number>>(new Set());
  const [revealedPoison, setRevealedPoison] = useState<number | null>(null);
  const [lastRevealedCell, setLastRevealedCell] = useState<number | null>(null);
  const [roundNumber, setRoundNumber] = useState<number | null>(null);
  const [dishSeed, setDishSeed] = useState<number>(() => Math.floor(Math.random() * 6));

  const sessionIdRef = useRef<string | null>(null);
  const stepsRef = useRef<PredictionStep[]>([]);
  const poisonsRef = useRef<Set<number>>(new Set());
  const recommendedOrderRef = useRef<number[]>([]);

  const dishVariants = useMemo(
    () => Array.from({ length: 25 }, (_, i) => (i + dishSeed) % 6),
    [dishSeed]
  );

  const resetBoardState = () => {
    setStatus('idle');
    setPoisons(new Set());
    setRevealedSafe(new Set());
    setRevealedPoison(null);
    setLastRevealedCell(null);
    setRoundNumber(null);
    setDishSeed(Math.floor(Math.random() * 6));
    sessionIdRef.current = null;
    stepsRef.current = [];
    poisonsRef.current = new Set();
    recommendedOrderRef.current = [];
  };

  const finalizeRound = async (
    finalStatus: Exclude<RoundStatus, 'idle' | 'running'>,
    safeHits: number,
    summary: string
  ) => {
    setStatus(finalStatus);
    if (session && sessionIdRef.current) {
      await finishSimulationSession({
        sessionId: sessionIdRef.current,
        userId: session.user.id,
        userCode: session.user.userCode,
        status: finalStatus,
        safeCount: safeHits,
        resultSummary: summary,
        steps: stepsRef.current,
      });
    }
  };

  const ensureRoundStarted = async (): Promise<string | null> => {
    if (!session) return null;
    if (sessionIdRef.current) return sessionIdRef.current;

    const { bombs: generatedPoisons, recommendedOrder } = generateGemsBoard(POISON_COUNT);
    poisonsRef.current = generatedPoisons;
    recommendedOrderRef.current = recommendedOrder;
    setPoisons(generatedPoisons);
    setStatus('running');

    const created = await createSimulationSession({
      userId: session.user.id,
      userCode: session.user.userCode,
      gameSlug: 'royal',
      settings: { poisonCount: POISON_COUNT, gridSize: '5x5' },
      totalStages: TOTAL_SAFE,
    });

    sessionIdRef.current = created.id;
    setRoundNumber(created.roundNumber);
    return created.id;
  };

  const revealSinglePredictedDish = async () => {
    if (status === 'lost' || status === 'completed') return;
    const activeId = await ensureRoundStarted();
    if (!activeId) return;

    const nextCell = recommendedOrderRef.current.find((idx) => !revealedSafe.has(idx));
    if (nextCell === undefined) return;

    const nextSafe = new Set(revealedSafe);
    nextSafe.add(nextCell);
    setRevealedSafe(nextSafe);
    setLastRevealedCell(nextCell);

    stepsRef.current = [
      ...stepsRef.current,
      {
        id: crypto.randomUUID(),
        sessionId: activeId,
        stepIndex: nextSafe.size,
        selectedChoice: nextCell,
        safeChoices: recommendedOrderRef.current,
        isSafe: true,
        createdAt: new Date().toISOString(),
      },
    ];

    if (nextSafe.size >= TOTAL_SAFE) {
      await finalizeRound(
        'completed',
        nextSafe.size,
        `تم كشف جميع الأطباق الآمنة (${nextSafe.size}) مع قارورة سم واحدة`
      );
      pushToast('success', 'تم كشف جميع الأطباق الملكية الآمنة بنجاح.');
    }
  };

  const handleTileClick = async (index: number) => {
    if (status === 'lost' || status === 'completed' || revealedSafe.has(index)) return;
    const activeId = await ensureRoundStarted();
    if (!activeId) return;

    if (poisonsRef.current.has(index)) {
      setRevealedPoison(index);
      setLastRevealedCell(index);
      stepsRef.current = [
        ...stepsRef.current,
        {
          id: crypto.randomUUID(),
          sessionId: activeId,
          stepIndex: revealedSafe.size + 1,
          selectedChoice: index,
          safeChoices: recommendedOrderRef.current,
          isSafe: false,
          createdAt: new Date().toISOString(),
        },
      ];
      await finalizeRound(
        'lost',
        revealedSafe.size,
        `خسارة عند الطبق ${index + 1} (قارورة السم) بعد كشف ${revealedSafe.size} أطباق`
      );
      return;
    }

    const nextSafe = new Set(revealedSafe);
    nextSafe.add(index);
    setRevealedSafe(nextSafe);
    setLastRevealedCell(index);

    stepsRef.current = [
      ...stepsRef.current,
      {
        id: crypto.randomUUID(),
        sessionId: activeId,
        stepIndex: nextSafe.size,
        selectedChoice: index,
        safeChoices: recommendedOrderRef.current,
        isSafe: true,
        createdAt: new Date().toISOString(),
      },
    ];

    if (nextSafe.size >= TOTAL_SAFE) {
      await finalizeRound(
        'completed',
        nextSafe.size,
        `تم كشف جميع الأطباق الآمنة (${nextSafe.size}) مع قارورة سم واحدة`
      );
      pushToast('success', 'تم كشف جميع الأطباق الملكية الآمنة بنجاح.');
    }
  };

  const restartGame = async () => {
    if (status === 'running' && sessionIdRef.current) {
      await finalizeRound(
        'lost',
        revealedSafe.size,
        `إعادة البدء بعد كشف ${revealedSafe.size} أطباق ملكية`
      );
    }
    resetBoardState();
  };

  const isFinished = status === 'completed' || status === 'lost';

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Header */}
      <div className="glass-panel flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-500/30 bg-white/85 p-1 shadow-sm">
            <RoyalFeastLogo3D className="h-full w-full" />
          </div>
          <div>
            <h1 className="text-xl font-black text-[#2B063E] sm:text-2xl">
              لعبة Royal Feast
            </h1>
            <p className="mt-0.5 text-xs text-[#6D577A] sm:text-sm">
              اضغط «كشف طبق» لإظهار طبق ملكي واحد في كل ضغطة على شبكة 5×5 (قارورة سم واحدة فقط)
            </p>
          </div>
        </div>
        {roundNumber && (
          <span className="font-mono-tabular self-start text-xs font-bold text-[#530a77] sm:self-center">
            جولة #{roundNumber}
          </span>
        )}
      </div>

      {/* Fixed Rule Summary Strip (No Bomb Selector) */}
      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4">
        <div className="flex items-center gap-3">
          <PoisonVialIcon3D className="h-9 w-9 shrink-0" />
          <div>
            <div className="text-[11px] font-semibold text-[#6D577A]">الخطر الوحيد</div>
            <div className="font-mono-tabular text-sm font-black text-purple-800">
              1 قارورة سم بنفسجية فقط
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-[11px] text-[#6D577A]">الأطباق الآمنة المكشوفة</div>
            <div className="font-mono-tabular mt-0.5 text-lg font-black text-[#530a77]">
              {revealedSafe.size} / {TOTAL_SAFE}
            </div>
          </div>
        </div>
      </div>

      {/* 5x5 Royal Banquet 3D Board */}
      <div className="glass-panel stage-3d-perspective rounded-2xl p-4 sm:p-6">
        <div className="mx-auto max-w-lg">
          <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
            {Array.from({ length: 25 }, (_, idx) => {
              const isSafeDish = revealedSafe.has(idx);
              const showPoison =
                revealedPoison === idx || (isFinished && poisons.has(idx));
              const isLatest = lastRevealedCell === idx;

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={isFinished || isSafeDish}
                  whileTap={!isFinished && !isSafeDish ? { scale: 0.95 } : undefined}
                  onClick={() => handleTileClick(idx)}
                  className={`relative flex aspect-square min-h-[48px] items-center justify-center rounded-xl p-1.5 transition ${
                    isSafeDish
                      ? isLatest
                        ? 'tile-3d-gold border-2 border-amber-500 bg-gradient-to-br from-amber-50 to-amber-100'
                        : 'tile-3d-safe border border-amber-400/50 bg-gradient-to-br from-white to-amber-50/80'
                      : showPoison
                      ? 'tile-3d-hazard border-2 border-purple-600 bg-gradient-to-br from-purple-100 to-purple-200'
                      : 'tile-3d-gold cursor-pointer'
                  }`}
                >
                  {isSafeDish ? (
                    <motion.div
                      initial={{ scale: 0.45, rotateY: 75, opacity: 0 }}
                      animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className="flex h-full w-full items-center justify-center"
                    >
                      <RoyalFeastDishIcon3D
                        variant={dishVariants[idx]}
                        className="h-10 w-10 sm:h-13 sm:w-13"
                      />
                    </motion.div>
                  ) : showPoison ? (
                    <motion.div
                      initial={{ scale: 0.45, rotateX: -45, opacity: 0 }}
                      animate={{ scale: [1.14, 1], rotateX: 0, opacity: 1 }}
                      transition={{ duration: 0.28 }}
                      className="h-full w-full"
                    >
                      <PoisonVialIcon3D className="h-full w-full" />
                    </motion.div>
                  ) : (
                    <div className="relative h-full w-full">
                      <GoldenClocheIcon3D className="h-full w-full" />
                      <span className="font-mono-tabular pointer-events-none absolute right-1 bottom-1 rounded bg-black/55 px-1 text-[9px] font-bold text-amber-200 backdrop-blur-[2px]">
                        {idx + 1}
                      </span>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Result Banners */}
          {status === 'lost' && (
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-purple-400 bg-purple-50/95 px-4 py-3 text-xs font-bold text-purple-900">
              <XCircle className="h-4 w-4 shrink-0 text-purple-700" />
              خسارة! ظهرت قارورة السم البنفسجية — اضغط «إعادة البدء» لبدء جولة جديدة
            </div>
          )}

          {status === 'completed' && (
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#530a77]/25 bg-[#530a77]/10 px-4 py-3 text-xs font-bold text-[#3B0855]">
              <Trophy className="h-4 w-4 shrink-0 text-[#530a77]" />
              فوز كامل! تم كشف جميع الأطباق الملكية الآمنة ({revealedSafe.size}) بنجاح
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {status === 'idle' && (
              <button
                type="button"
                onClick={revealSinglePredictedDish}
                className="btn-emerald flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm sm:w-auto sm:min-w-[230px]"
              >
                <Play className="h-4 w-4" />
                كشف طبق (ابدأ التوقع)
              </button>
            )}

            {status === 'running' && (
              <>
                <button
                  type="button"
                  onClick={revealSinglePredictedDish}
                  className="btn-emerald flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm sm:flex-none sm:min-w-[210px]"
                >
                  <Sparkles className="h-4 w-4" />
                  كشف طبق التالي
                </button>
                <button
                  type="button"
                  onClick={restartGame}
                  className="flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-rose-300 bg-rose-50 px-6 py-3 text-sm font-extrabold text-rose-700 transition hover:bg-rose-100 sm:flex-none sm:min-w-[170px]"
                >
                  <RotateCcw className="h-4 w-4" />
                  إعادة البدء
                </button>
              </>
            )}

            {isFinished && (
              <button
                type="button"
                onClick={restartGame}
                className="btn-gold flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm sm:w-auto sm:min-w-[220px]"
              >
                <RotateCcw className="h-4 w-4" />
                إعادة البدء
              </button>
            )}
          </div>

          {/* Compact Legend */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-[#530a77]/12 pt-4 text-xs text-[#5A4269]">
            <span className="inline-flex items-center gap-1.5">
              <GoldenClocheIcon3D className="h-5 w-5" />
              طبق مغطى
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <RoyalFeastDishIcon3D variant={0} className="h-5 w-5" />
              <RoyalFeastDishIcon3D variant={1} className="h-5 w-5" />
              <RoyalFeastDishIcon3D variant={2} className="h-5 w-5" />
              <RoyalFeastDishIcon3D variant={3} className="h-5 w-5" />
              أطباق ملكية آمنة
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <PoisonVialIcon3D className="h-5 w-5" />
              قارورة سم بنفسجية
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
