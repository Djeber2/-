export type GameSlug = 'apple' | 'dragon' | 'eastern' | 'gems' | 'royal' | 'kamikaz' | 'cups';
export type RoundStatus = 'idle' | 'running' | 'completed' | 'stopped' | 'lost';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type UserRole = 'user' | 'admin';
export type UserAccountStatus = 'active' | 'disabled';
export type AccessKeyStatus = 'active' | 'disabled' | 'revoked' | 'expired';

export interface UserProfile {
  id: string;
  userCode: string;
  fullName: string;
  role: UserRole;
  status: UserAccountStatus;
  createdAt: string;
}

export interface AccessKeyRecord {
  id: string;
  keyCode: string;
  userId: string | null;
  status: AccessKeyStatus;
  expiresAt: string;
  createdAt: string;
  notes?: string;
}

export interface GameConfig {
  slug: GameSlug;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  enabled: boolean;
  maxStages: number;
}

export interface PredictionStep {
  id: string;
  sessionId: string;
  stepIndex: number;
  selectedChoice: number;
  safeChoices: number[];
  isSafe: boolean;
  createdAt: string;
}

export interface GameSession {
  id: string;
  roundNumber: number;
  userId: string;
  gameSlug: GameSlug;
  status: RoundStatus;
  settings: Record<string, unknown>;
  resultSummary: string;
  safeCount: number;
  totalStages: number;
  startedAt: string;
  endedAt: string | null;
  steps?: PredictionStep[];
}

export interface ActivityLog {
  id: string;
  userId: string;
  userCode: string;
  action: string;
  details: string;
  createdAt: string;
}

export interface AdminSettings {
  appName: string;
  tagline: string;
  promoCode: string;
  minRefEgp: number;
  rateDzd: number;
  rateMad: number;
  simulationSpeedMs: number;
  maintenanceMode: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

export interface AuthSession {
  user: UserProfile;
  accessKey: AccessKeyRecord;
  mode: 'supabase' | 'demo';
  adminToken?: string;
}
