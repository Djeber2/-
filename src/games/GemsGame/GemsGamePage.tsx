import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, Sparkles, Trophy, XCircle } from 'lucide-react';
import { GemsIcon3D, GemsLogo3D, MineBombIcon3D } from '../../components/icons/GameIcons';
import { useAuth } from '../../contexts/AuthContext';
import {
  createSimulationSession,
  finishSimulationSession,
  generateGemsBoard,
} from '../../services/simulationEngine';
import { PredictionStep, RoundStatus } from '../../types';

export const GemsGamePage: React.FC = () => {
  const { session, pushToast } = useAuth();
  const [bombCount, setBombCount] = useState<number>(3);
  const [status, setStatus] = useState<RoundStatus>('idle');
  const [bombs, setBombs] = useState<Set<number>>(new Set());
  const [revealedSafe, setRevealedSafe] = useState<Set<number>>(new Set());
  const [revealedBomb, setRevealedBomb] = useState<number | null>(null);
  const [lastRevealedCell, setLastRevealedCell] = useState<number | null>(null);
  const [roundNumber, setRoundNumber] = useState<number | null>(null);

  const sessionIdRef = useRef<string | null>(null);
  const stepsRef = useRef<PredictionStep[]>([]);
  const bombsRef = useRef<Set<number>>(new Set());
  const recommendedOrderRef = useRef<number[]>([]);

  const totalSafe = 25 - bombCount;

  const resetBoardState = () => {
    setStatus('idle');
    setBombs(new Set());
    setRevealedSafe(new Set());
    setRevealedBomb(null);
    setLastRevealedCell(null);
    setRoundNumber(null);
    sessionIdRef.current = null;
    stepsRef.current = [];
    bombsRef.current = new Set();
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

    const { bombs: generatedBombs, recommendedOrder } = generateGemsBoard(bombCount);
    bombsRef.current = generatedBombs;
    recommendedOrderRef.current = recommendedOrder;
    setBombs(generatedBombs);
    setStatus('running');

    const created = await createSimulationSession({
      userId: session.user.id,
      userCode: session.user.userCode,
      gameSlug: 'gems',
      settings: { bombCount, gridSize: '5x5' },
      totalStages: 25 - bombCount,
    });

    sessionIdRef.current = created.id;
    setRoundNumber(created.roundNumber);
    return created.id;
  };

  const revealSinglePredictedSquare = async () => {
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

    if (nextSafe.size >= totalSafe) {
      await finalizeRound(
        'completed',
        nextSafe.size,
        `تم كشف جميع الجواهر الآمنة (${nextSafe.size}) مع ${bombCount} قنابل`
      );
      pushToast('success', 'تم كشف جميع الجواهر الآمنة بنجاح.');
    }
  };

  const handleTileClick = async (index: number) => {
    if (status === 'lost' || status === 'completed' || revealedSafe.has(index)) return;
    const activeId = await ensureRoundStarted();
    if (!activeId) return;

    if (bombsRef.current.has(index)) {
      setRevealedBomb(index);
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
        `خسارة عند الخانة ${index + 1} بعد كشف ${revealedSafe.size} جواهر`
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

    if (nextSafe.size >= totalSafe) {
      await finalizeRound(
        'completed',
        nextSafe.size,
        `تم كشف جميع الجواهر الآمنة (${nextSafe.size}) مع ${bombCount} قنابل`
      );
      pushToast('success', 'تم كشف جميع الجواهر الآمنة بنجاح.');
    }
  };

  const restartGame = async () => {
    if (status === 'running' && sessionIdRef.current) {
      await finalizeRound(
        'lost',
        revealedSafe.size,
        `إعادة البدء بعد كشف ${revealedSafe.size} جواهر مع ${bombCount} قنابل`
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
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#530a77]/20 bg-white/90 p-1 shadow-[0_8px_18px_rgba(83,10,119,0.14)]">
            <GemsLogo3D className="h-full w-full" />
          </div>
          <div>
            <h1 className="text-xl font-black text-[#2B063E] sm:text-2xl">
              لعبة GEMS & MINES
            </h1>
            <p className="mt-0.5 text-xs text-[#6D577A] sm:text-sm">
              اضغط «كشف مربع» لإظهار مربع واحد في كل ضغطة على شبكة 5×5
            </p>
          </div>
        </div>
        {roundNumber && (
          <span className="font-mono-tabular self-start text-xs font-bold text-[#530a77] sm:self-center">
            جولة #{roundNumber}
          </span>
        )}
      </div>

      {/* Controls */}
      <div className="glass-panel grid grid-cols-1 gap-5 rounded-2xl p-5 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="mb-2 flex items-center justify-between text-xs font-bold">
            <span className="text-[#4B325C]">عدد القنابل (1 إلى 24):</span>
            <span className="font-mono-tabular text-[#2B063E]">
              {bombCount} قنبلة · {totalSafe} جوهرة آمنة
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={24}
            disabled={status !== 'idle'}
            value={bombCount}
            onChange={(e) => setBombCount(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-[#530a77] disabled:cursor-not-allowed disabled:opacity-50"
          />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {[1, 3, 5, 10, 15, 20, 24].map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={status !== 'idle'}
                onClick={() => setBombCount(preset)}
                className={`font-mono-tabular min-h-[34px] rounded-lg border px-3 py-1 text-xs font-bold transition ${
                  bombCount === preset
                    ? 'border-[#530a77] bg-[#530a77] text-white shadow-[0_3px_0_#3B0656]'
                    : 'border-[#530a77]/15 bg-white/85 text-[#5A4269] shadow-[0_2px_0_rgba(83,10,119,0.1)] hover:border-[#530a77]/35 hover:text-[#2B063E]'
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-around gap-4 border-t border-[#530a77]/12 pt-3 lg:col-span-5 lg:border-t-0 lg:border-r lg:pt-0">
          <div className="text-center">
            <div className="text-[11px] text-[#6D577A]">القنابل</div>
            <div className="font-mono-tabular mt-0.5 text-lg font-black text-rose-600">
              {bombCount}
            </div>
          </div>
          <div className="text-center">
            <div className="text-[11px] text-[#6D577A]">المربعات المكشوفة</div>
            <div className="font-mono-tabular mt-0.5 text-lg font-black text-[#530a77]">
              {revealedSafe.size} / {totalSafe}
            </div>
          </div>
        </div>
      </div>

      {/* 5x5 3D Grid */}
      <div className="glass-panel stage-3d-perspective rounded-2xl p-4 sm:p-6">
        <div className="mx-auto max-w-lg">
          <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
            {Array.from({ length: 25 }, (_, idx) => {
              const isGem = revealedSafe.has(idx);
              const showBomb =
                revealedBomb === idx || (isFinished && bombs.has(idx));
              const isLatest = lastRevealedCell === idx;

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={isFinished || isGem}
                  whileTap={!isFinished && !isGem ? { scale: 0.95 } : undefined}
                  onClick={() => handleTileClick(idx)}
                  className={`relative flex aspect-square min-h-[48px] items-center justify-center rounded-xl p-1.5 transition ${
                    isGem
                      ? isLatest
                        ? 'tile-3d-safe border-2 border-[#530a77] bg-gradient-to-br from-cyan-50 via-[#EFE4F9] to-indigo-100'
                        : 'tile-3d-safe border border-[#530a77]/40 bg-gradient-to-br from-white via-[#F3EAFA] to-[#E6D6F3]'
                      : showBomb
                      ? 'tile-3d-hazard border-2 border-rose-500 bg-gradient-to-br from-rose-50 to-rose-100'
                      : 'tile-3d-idle cursor-pointer'
                  }`}
                >
                  {isGem ? (
                    <motion.div
                      initial={{ scale: 0.45, rotateX: 55, opacity: 0 }}
                      animate={{ scale: 1, rotateX: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className="h-full w-full"
                    >
                      <GemsIcon3D className="h-full w-full" />
                    </motion.div>
                  ) : showBomb ? (
                    <motion.div
                      initial={{ scale: 0.45, rotateX: -45, opacity: 0 }}
                      animate={{ scale: [1.14, 1], rotateX: 0, opacity: 1 }}
                      transition={{ duration: 0.28 }}
                      className="h-full w-full"
                    >
                      <MineBombIcon3D className="h-full w-full" />
                    </motion.div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-lg border border-white/70 bg-gradient-to-b from-white/70 to-[#E9DAF5]/50 shadow-inner">
                      <span className="font-mono-tabular text-xs font-extrabold text-[#5A4269]">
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
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-rose-300 bg-rose-50/90 px-4 py-3 text-xs font-bold text-rose-800">
              <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
              خسارة! انكشفت قنبلة — اضغط «إعادة البدء» لبدء جولة جديدة
            </div>
          )}

          {status === 'completed' && (
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#530a77]/25 bg-[#530a77]/10 px-4 py-3 text-xs font-bold text-[#3B0855]">
              <Trophy className="h-4 w-4 shrink-0 text-[#530a77]" />
              فوز كامل! تم كشف جميع الجواهر الآمنة ({revealedSafe.size}) بنجاح
            </div>
          )}

          {/* Action Buttons right below the 5x5 grid */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {status === 'idle' && (
              <button
                type="button"
                onClick={revealSinglePredictedSquare}
                className="btn-emerald flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm sm:w-auto sm:min-w-[230px]"
              >
                <Play className="h-4 w-4" />
                كشف مربع (ابدأ التوقع)
              </button>
            )}

            {status === 'running' && (
              <>
                <button
                  type="button"
                  onClick={revealSinglePredictedSquare}
                  className="btn-emerald flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm sm:flex-none sm:min-w-[210px]"
                >
                  <Sparkles className="h-4 w-4" />
                  كشف مربع التالي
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
        </div>
      </div>
    </div>
  );
};
