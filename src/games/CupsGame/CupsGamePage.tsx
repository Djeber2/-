import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw } from 'lucide-react';
import {
  CupsLogo3D,
  ThimbleBall3D,
  ThimbleCup3D,
} from '../../components/icons/GameIcons';
import { useAuth } from '../../contexts/AuthContext';
import {
  createSimulationSession,
  finishSimulationSession,
  generateCupShuffleOutcome,
} from '../../services/simulationEngine';
import { RoundStatus } from '../../types';

type CupMode = 'single_ball' | 'two_balls_config';

export const CupsGamePage: React.FC = () => {
  const { session, pushToast } = useAuth();
  const [mode, setMode] = useState<CupMode>('single_ball');
  const [status, setStatus] = useState<RoundStatus>('idle');
  const [cupPositions, setCupPositions] = useState<number[]>([0, 1, 2]);
  const [ballCupId, setBallCupId] = useState<number>(1);
  const [cupsLifted, setCupsLifted] = useState<boolean>(true);
  const [roundNumber, setRoundNumber] = useState<number | null>(null);
  const [resultText, setResultText] = useState<string>('');

  const sleep = (ms: number) => new Promise((res) => window.setTimeout(res, ms));

  const startShufflePrediction = async () => {
    if (!session || status === 'running') return;
    setStatus('running');
    setResultText('');

    const { ballCupIndex, swapSequence } = generateCupShuffleOutcome();
    // Strictly ONE ball is created and displayed during shuffle, even when mode === 'two_balls_config'
    setBallCupId(ballCupIndex);
    setCupsLifted(true);
    await sleep(450);

    setCupsLifted(false);
    await sleep(380);

    const created = await createSimulationSession({
      userId: session.user.id,
      userCode: session.user.userCode,
      gameSlug: 'cups',
      settings: {
        mode,
        visibleBallsDuringShuffle: 1,
      },
      totalStages: 1,
    });
    setRoundNumber(created.roundNumber);

    let currentPos = [0, 1, 2];
    for (const [slotA, slotB] of swapSequence) {
      const next = [...currentPos];
      const idxA = next.indexOf(slotA);
      const idxB = next.indexOf(slotB);
      [next[idxA], next[idxB]] = [next[idxB], next[idxA]];
      currentPos = next;
      setCupPositions([...currentPos]);
      await sleep(300);
    }

    setCupsLifted(true);
    const visualPosition = currentPos[ballCupIndex] + 1;
    const summary = `الكأس المتوقع يحتوي الكرة في الموضع رقم ${visualPosition} (${
      mode === 'two_balls_config' ? 'إعداد كرتين – كرة واحدة ظاهرة أثناء الخلط' : 'وضع كرة واحدة'
    })`;
    setResultText(summary);
    setStatus('completed');

    await finishSimulationSession({
      sessionId: created.id,
      userId: session.user.id,
      userCode: session.user.userCode,
      status: 'completed',
      safeCount: 1,
      resultSummary: summary,
    });
    pushToast('success', 'تمت محاكاة خلط الكؤوس وحفظ الجولة في السجل.');
  };

  const resetCups = () => {
    setStatus('idle');
    setCupPositions([0, 1, 2]);
    setBallCupId(1);
    setCupsLifted(true);
    setResultText('');
    setRoundNumber(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel flex flex-col gap-4 rounded-2xl p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#530a77]/15 bg-white/85 p-1 shadow-sm">
            <CupsLogo3D className="h-full w-full" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-[#2B063E]">لعبة THIMBLES</h1>
            <p className="mt-0.5 text-sm text-[#6D577A]">
              ثلاثة كؤوس بتأثيرات خلط حية مع وضع الكرة الواحدة وإعداد الكرتين
            </p>
          </div>
        </div>
        {roundNumber && (
          <span className="font-mono-tabular text-xs font-bold text-[#530a77]">
            جولة #{roundNumber}
          </span>
        )}
      </div>

      {/* Mode Selection & Buttons */}
      <div className="glass-panel grid grid-cols-1 gap-4 rounded-2xl p-5 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <label className="mb-2 block text-xs font-bold text-[#4B325C]">اختر وضع اللعب</label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              disabled={status === 'running'}
              onClick={() => setMode('single_ball')}
              className={`min-h-[48px] rounded-xl border px-4 py-2.5 text-right text-xs font-bold transition ${
                mode === 'single_ball'
                  ? 'border-[#530a77]/45 bg-[#530a77]/12 text-[#2B063E] shadow-sm'
                  : 'border-[#530a77]/15 bg-white/75 text-[#6D577A] hover:border-[#530a77]/35 hover:text-[#2B063E]'
              }`}
            >
              <div>الوضع الأول: كرة واحدة</div>
              <div className="mt-0.5 text-[11px] font-normal opacity-85">
                ثلاثة كؤوس وكرة واحدة مخفية أثناء الخلط
              </div>
            </button>

            <button
              type="button"
              disabled={status === 'running'}
              onClick={() => setMode('two_balls_config')}
              className={`min-h-[48px] rounded-xl border px-4 py-2.5 text-right text-xs font-bold transition ${
                mode === 'two_balls_config'
                  ? 'border-[#530a77]/45 bg-[#530a77]/12 text-[#2B063E] shadow-sm'
                  : 'border-[#530a77]/15 bg-white/75 text-[#6D577A] hover:border-[#530a77]/35 hover:text-[#2B063E]'
              }`}
            >
              <div>الوضع الثاني: إعداد كرتين</div>
              <div className="mt-0.5 text-[11px] font-normal opacity-85">
                إعداد الكرتين مع إظهار كرة واحدة فقط أثناء الخلط
              </div>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
          <button
            type="button"
            disabled={status === 'running'}
            onClick={startShufflePrediction}
            className="btn-emerald flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-2.5 text-sm sm:flex-none"
          >
            <Play className="h-4 w-4" />
            {status === 'running' ? 'جاري خلط الكؤوس...' : 'ابدأ التوقع'}
          </button>

          <button
            type="button"
            disabled={status === 'running'}
            onClick={resetCups}
            className="flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#530a77]/20 bg-white/80 px-6 py-2.5 text-sm font-bold text-[#3D0A57] transition hover:bg-white sm:flex-none"
          >
            <RotateCcw className="h-4 w-4" />
            إعادة البدأ
          </button>
        </div>
      </div>

      {/* 3D Cups Stage */}
      <div className="glass-panel stage-3d-perspective relative overflow-hidden rounded-2xl px-4 py-14">
        {/* 3D Table Surface Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 bottom-6 h-24 rounded-full bg-gradient-to-b from-[#530a77]/12 via-[#530a77]/22 to-transparent blur-md"
        />

        <div className="relative z-10 mx-auto grid max-w-2xl grid-cols-3 gap-4 text-center">
          {[0, 1, 2].map((cupId) => {
            const slotIndex = cupPositions[cupId];
            const offsetPercent = (cupId - slotIndex) * 106;
            const hasSingleBall = cupId === ballCupId;

            return (
              <div key={cupId} className="relative flex h-52 flex-col items-center justify-end">
                <motion.div
                  animate={{ x: `${offsetPercent}%` }}
                  transition={{ type: 'spring', stiffness: 210, damping: 22 }}
                  className="relative flex flex-col items-center"
                >
                  {/* Contact Ground Shadow */}
                  <motion.div
                    animate={{
                      scale: cupsLifted ? 0.78 : 1.05,
                      opacity: cupsLifted ? 0.25 : 0.48,
                    }}
                    className="absolute -bottom-1 z-0 h-4 w-24 rounded-full bg-[#2B063E] blur-[4px]"
                  />

                  {/* Strictly ONE 3D Pearl-Gold Ball rendered inside the stage */}
                  {hasSingleBall && (
                    <motion.div
                      animate={{
                        opacity: cupsLifted ? 1 : 0,
                        scale: cupsLifted ? 1 : 0.55,
                      }}
                      className="absolute bottom-1 z-0"
                    >
                      <ThimbleBall3D className="h-10 w-10" />
                    </motion.div>
                  )}

                  {/* 3D Metallic Royal-Gold Cup */}
                  <motion.div
                    animate={{ y: cupsLifted ? -50 : 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                    className="relative z-10"
                  >
                    <ThimbleCup3D
                      className="h-32 w-32 sm:h-36 sm:w-36"
                      gradientId={`stageCup-${cupId}`}
                    />
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* 3D Table Edge */}
        <div className="mx-auto mt-3 h-2 max-w-2xl rounded-full bg-gradient-to-r from-transparent via-[#530a77]/28 to-transparent shadow-inner" />

        {resultText && (
          <div className="mt-6 text-center">
            <span className="inline-block rounded-xl border border-[#530a77]/25 bg-white/90 px-5 py-2.5 text-sm font-extrabold text-[#2B063E] shadow-sm">
              {resultText}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
