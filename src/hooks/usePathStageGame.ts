import { useCallback, useRef, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  createSimulationSession,
  finishSimulationSession,
  generatePathStageOutcome,
  getTotalStages,
} from '../services/simulationEngine';
import { GameSlug, PredictionStep, RoundStatus } from '../types';

export interface StageRowData {
  stageIndex: number;
  safeIndices: number[];
  selectedCol: number | null;
  isSafe: boolean | null;
}

const FIXED_COLS_COUNT = 5;

export function usePathStageGame(
  gameSlug: Extract<GameSlug, 'apple' | 'dragon' | 'eastern' | 'kamikaz'>
) {
  const { session, pushToast } = useAuth();
  const totalStages = getTotalStages(gameSlug);
  const [status, setStatus] = useState<RoundStatus>('idle');
  const [currentStage, setCurrentStage] = useState(0);
  const [currentRow, setCurrentRow] = useState<StageRowData | null>(null);
  const [interactionMode, setInteractionMode] = useState<'predict' | 'manual'>('predict');
  const [roundNumber, setRoundNumber] = useState<number | null>(null);

  const stepsRef = useRef<PredictionStep[]>([]);
  const sessionIdRef = useRef<string | null>(null);

  const ensureActiveSession = useCallback(async (): Promise<string | null> => {
    if (!session) return null;
    if (sessionIdRef.current) return sessionIdRef.current;

    const created = await createSimulationSession({
      userId: session.user.id,
      userCode: session.user.userCode,
      gameSlug,
      settings: { colsCount: FIXED_COLS_COUNT, totalStages },
      totalStages,
    });
    sessionIdRef.current = created.id;
    setRoundNumber(created.roundNumber);
    return created.id;
  }, [gameSlug, session, totalStages]);

  const finalize = useCallback(
    async (
      finalStatus: Exclude<RoundStatus, 'idle' | 'running'>,
      safeCount: number,
      summary: string
    ) => {
      setStatus(finalStatus);
      if (session && sessionIdRef.current) {
        await finishSimulationSession({
          sessionId: sessionIdRef.current,
          userId: session.user.id,
          userCode: session.user.userCode,
          status: finalStatus,
          safeCount,
          resultSummary: summary,
          steps: stepsRef.current,
        });
      }
    },
    [session]
  );

  const resetToFirstStage = useCallback(() => {
    setStatus('idle');
    setCurrentStage(0);
    setCurrentRow(null);
    sessionIdRef.current = null;
    setRoundNumber(null);
    stepsRef.current = [];
  }, []);

  const revealRow = useCallback(
    (stageIdx: number, activeSessionId: string, forcedChoice?: number): StageRowData => {
      const { safeIndices, recommendedCol } = generatePathStageOutcome(
        stageIdx,
        FIXED_COLS_COUNT,
        gameSlug
      );
      const selectedCol = forcedChoice !== undefined ? forcedChoice : recommendedCol;
      const isSafe = safeIndices.includes(selectedCol);

      const row: StageRowData = {
        stageIndex: stageIdx,
        safeIndices,
        selectedCol,
        isSafe,
      };

      const step: PredictionStep = {
        id: crypto.randomUUID(),
        sessionId: activeSessionId,
        stepIndex: stageIdx + 1,
        selectedChoice: selectedCol,
        safeChoices: safeIndices,
        isSafe,
        createdAt: new Date().toISOString(),
      };
      stepsRef.current = [...stepsRef.current, step];
      setCurrentRow(row);
      return row;
    },
    [gameSlug]
  );

  const startPrediction = useCallback(async () => {
    if (currentRow !== null && status === 'running') return;
    const activeId = await ensureActiveSession();
    if (!activeId) return;

    setInteractionMode('predict');
    setStatus('running');
    revealRow(currentStage, activeId);
  }, [currentRow, currentStage, ensureActiveSession, revealRow, status]);

  const pickCell = useCallback(
    async (colIndex: number) => {
      if (currentRow !== null || status === 'lost' || status === 'completed') return;
      const activeId = await ensureActiveSession();
      if (!activeId) return;

      setInteractionMode('manual');
      setStatus('running');
      const row = revealRow(currentStage, activeId, colIndex);

      if (!row.isSafe) {
        await finalize(
          'lost',
          currentStage,
          `خسارة في السطر ${currentStage + 1} من ${totalStages}`
        );
      } else if (currentStage + 1 >= totalStages) {
        await finalize(
          'completed',
          totalStages,
          `اكتملت جميع السطور (${totalStages}/${totalStages}) بنجاح`
        );
        pushToast('success', `تم اجتياز السطور الـ ${totalStages} بنجاح.`);
      }
    },
    [
      currentRow,
      currentStage,
      ensureActiveSession,
      finalize,
      pushToast,
      revealRow,
      status,
      totalStages,
    ]
  );

  const nextStage = useCallback(async () => {
    if (!currentRow || !currentRow.isSafe) return;

    if (currentStage + 1 >= totalStages) {
      await finalize(
        'completed',
        totalStages,
        `اكتملت جميع السطور (${totalStages}/${totalStages}) بنجاح`
      );
      pushToast('success', `تم اجتياز السطور الـ ${totalStages} بنجاح.`);
      return;
    }

    const nextIdx = currentStage + 1;
    setCurrentStage(nextIdx);

    if (interactionMode === 'predict' && sessionIdRef.current) {
      revealRow(nextIdx, sessionIdRef.current);
    } else {
      setCurrentRow(null);
    }
  }, [
    currentRow,
    currentStage,
    finalize,
    interactionMode,
    pushToast,
    revealRow,
    totalStages,
  ]);

  const restartGame = useCallback(async () => {
    if (status === 'running' && sessionIdRef.current) {
      await finalize(
        'lost',
        currentStage,
        `خسارة في السطر ${currentStage + 1} من ${totalStages}`
      );
    }
    resetToFirstStage();
  }, [currentStage, finalize, resetToFirstStage, status, totalStages]);

  return {
    colsCount: FIXED_COLS_COUNT,
    totalStages,
    status,
    currentStage,
    currentRow,
    interactionMode,
    roundNumber,
    startPrediction,
    pickCell,
    nextStage,
    restartGame,
  };
}
