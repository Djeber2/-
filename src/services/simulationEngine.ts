import { isSupabaseConfigured, supabase } from '../database/supabaseClient';
import {
  GameSession,
  GameSlug,
  PredictionStep,
  RoundStatus,
} from '../types';
import {
  appendActivityLog,
  getSessions,
  saveSessions,
} from './storageService';

export interface StartRoundInput {
  userId: string;
  userCode: string;
  gameSlug: GameSlug;
  settings: Record<string, unknown>;
  totalStages: number;
}

export const APPLE_STAGE_SAFE_COUNTS = [4, 4, 4, 4, 3, 3, 3, 2, 2, 1] as const;
export const APPLE_STAGE_MULTIPLIERS = [
  '×1.23',
  '×1.54',
  '×1.93',
  '×2.41',
  '×4.02',
  '×6.71',
  '×11.18',
  '×27.97',
  '×69.93',
  '×349.68',
] as const;

export const KAMIKAZ_STAGE_SAFE_COUNTS = [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4] as const;
export const KAMIKAZ_STAGE_MULTIPLIERS = [
  '×1.2',
  '×1.4',
  '×1.6',
  '×2',
  '×2.5',
  '×3',
  '×3.5',
  '×4',
  '×5',
  '×6',
  '×8',
  '×10',
] as const;

export function getTotalStages(gameSlug: 'apple' | 'dragon' | 'eastern' | 'kamikaz'): number {
  return gameSlug === 'kamikaz' ? KAMIKAZ_STAGE_SAFE_COUNTS.length : APPLE_STAGE_SAFE_COUNTS.length;
}

export function getStageSafeCount(
  gameSlug: 'apple' | 'dragon' | 'eastern' | 'kamikaz',
  stageIndex: number
): number {
  const list = gameSlug === 'kamikaz' ? KAMIKAZ_STAGE_SAFE_COUNTS : APPLE_STAGE_SAFE_COUNTS;
  return list[stageIndex] ?? 1;
}

export function getStageMultiplier(
  gameSlug: 'apple' | 'dragon' | 'eastern' | 'kamikaz',
  stageIndex: number
): string {
  const list = gameSlug === 'kamikaz' ? KAMIKAZ_STAGE_MULTIPLIERS : APPLE_STAGE_MULTIPLIERS;
  return list[stageIndex] ?? '';
}

function secureRandomInt(maxExclusive: number): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % maxExclusive;
}

export function generatePathStageOutcome(
  stageIndex: number,
  totalCols = 5,
  gameSlug: 'apple' | 'dragon' | 'eastern' | 'kamikaz' = 'apple'
): { safeIndices: number[]; recommendedCol: number } {
  const safeCount = Math.min(totalCols, getStageSafeCount(gameSlug, stageIndex));

  const pool = Array.from({ length: totalCols }, (_, i) => i);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const safeIndices = pool.slice(0, safeCount).sort((a, b) => a - b);
  const recommendedCol = safeIndices[secureRandomInt(safeIndices.length)];
  return { safeIndices, recommendedCol };
}

export function generateGemsBoard(bombCount: number): {
  bombs: Set<number>;
  recommendedOrder: number[];
} {
  const clamped = Math.min(24, Math.max(1, bombCount));
  const all = Array.from({ length: 25 }, (_, i) => i);
  for (let i = all.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [all[i], all[j]] = [all[j], all[i]];
  }
  const bombs = new Set(all.slice(0, clamped));
  const safeCells = all.slice(clamped);
  return { bombs, recommendedOrder: safeCells };
}

export function generateCupShuffleOutcome(): {
  ballCupIndex: number;
  swapSequence: Array<[number, number]>;
} {
  const ballCupIndex = secureRandomInt(3);
  const swapSequence: Array<[number, number]> = [];
  for (let i = 0; i < 6; i++) {
    const a = secureRandomInt(3);
    let b = secureRandomInt(3);
    while (b === a) b = secureRandomInt(3);
    swapSequence.push([a, b]);
  }
  return { ballCupIndex, swapSequence };
}

export async function createSimulationSession(
  input: StartRoundInput
): Promise<GameSession> {
  const sessions = getSessions();
  const nextRoundNumber =
    sessions.length > 0
      ? Math.max(...sessions.map((s) => s.roundNumber)) + 1
      : 1001;

  const newSession: GameSession = {
    id: crypto.randomUUID(),
    roundNumber: nextRoundNumber,
    userId: input.userId,
    gameSlug: input.gameSlug,
    status: 'running',
    settings: input.settings,
    resultSummary: 'جولة قيد التشغيل...',
    safeCount: 0,
    totalStages: input.totalStages,
    startedAt: new Date().toISOString(),
    endedAt: null,
    steps: [],
  };

  saveSessions([newSession, ...sessions]);
  appendActivityLog({
    userId: input.userId,
    userCode: input.userCode,
    action: `بدء جولة محاكاة (${input.gameSlug})`,
    details: `رقم الجولة #${nextRoundNumber}`,
  });

  if (isSupabaseConfigured && supabase) {
    await supabase.from('game_sessions').insert({
      id: newSession.id,
      user_id: input.userId,
      game_slug: input.gameSlug,
      status: 'running',
      settings: input.settings,
      result_summary: newSession.resultSummary,
      safe_count: 0,
      total_stages: input.totalStages,
      started_at: newSession.startedAt,
    });
  }

  return newSession;
}

export async function finishSimulationSession(params: {
  sessionId: string;
  userId: string;
  userCode: string;
  status: Exclude<RoundStatus, 'idle' | 'running'>;
  safeCount: number;
  resultSummary: string;
  steps?: PredictionStep[];
}): Promise<GameSession | null> {
  const sessions = getSessions();
  const endedAt = new Date().toISOString();
  let updatedSession: GameSession | null = null;

  const updatedList = sessions.map((s) => {
    if (s.id !== params.sessionId) return s;
    updatedSession = {
      ...s,
      status: params.status,
      safeCount: params.safeCount,
      resultSummary: params.resultSummary,
      endedAt,
      steps: params.steps ?? s.steps,
    };
    return updatedSession;
  });

  saveSessions(updatedList);
  appendActivityLog({
    userId: params.userId,
    userCode: params.userCode,
    action:
      params.status === 'completed'
        ? 'اكتمال جولة محاكاة'
        : params.status === 'stopped'
        ? 'إيقاف جولة محاكاة'
        : 'انتهاء جولة محاكاة (خيار خطر)',
    details: params.resultSummary,
  });

  if (isSupabaseConfigured && supabase && updatedSession) {
    await supabase
      .from('game_sessions')
      .update({
        status: params.status,
        safe_count: params.safeCount,
        result_summary: params.resultSummary,
        ended_at: endedAt,
      })
      .eq('id', params.sessionId);

    if (params.steps && params.steps.length > 0) {
      await supabase.from('predictions').insert(
        params.steps.map((st) => ({
          id: st.id,
          session_id: params.sessionId,
          step_index: st.stepIndex,
          selected_choice: st.selectedChoice,
          safe_choices: st.safeChoices,
          is_safe: st.isSafe,
        }))
      );
    }
  }

  return updatedSession;
}
