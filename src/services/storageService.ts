import {
  AccessKeyRecord,
  ActivityLog,
  AdminSettings,
  GameConfig,
  GameSession,
  UserProfile,
} from '../types';

const KEYS = {
  USERS: 'elite_acca_users_v1',
  ACCESS_KEYS: 'elite_acca_keys_v1',
  GAMES: 'elite_acca_games_v1',
  SESSIONS: 'elite_acca_sessions_v1',
  LOGS: 'elite_acca_logs_v1',
  SETTINGS: 'golden_bet_settings_v2',
};

const DEFAULT_GAMES: GameConfig[] = [
  {
    slug: 'apple',
    nameAr: 'لعبة APPLE OF FORTUNE',
    nameEn: 'APPLE OF FORTUNE',
    descriptionAr: 'مسار وحيد من 5 خانات عبر 10 سطور متدرجة سطراً بسطر.',
    enabled: true,
    maxStages: 10,
  },
  {
    slug: 'dragon',
    nameAr: "لعبة Dragon's Gold",
    nameEn: "DRAGON'S GOLD",
    descriptionAr: 'مسار وحيد من 5 خانات عبر 10 سطور: عملات ذهبية آمنة وتنين ينفث نار.',
    enabled: true,
    maxStages: 10,
  },
  {
    slug: 'eastern',
    nameAr: 'لعبة EASTERN NIGHTS',
    nameEn: 'EASTERN NIGHTS',
    descriptionAr: 'مسار وحيد من 5 خانات عبر 10 سطور: مصباح علاء الدين الآمن والمارد.',
    enabled: true,
    maxStages: 10,
  },
  {
    slug: 'gems',
    nameAr: 'لعبة GEMS & MINES',
    nameEn: 'GEMS & MINES',
    descriptionAr: 'شبكة 5×5 ذكية مع تحكم مرن بعدد القنابل من 1 إلى 24.',
    enabled: true,
    maxStages: 25,
  },
  {
    slug: 'royal',
    nameAr: 'لعبة Royal Feast',
    nameEn: 'ROYAL FEAST',
    descriptionAr: 'شبكة 5×5 ملكية بـ 24 طبقاً شهياً وقارورة سم بنفسجية واحدة فقط.',
    enabled: true,
    maxStages: 24,
  },
  {
    slug: 'kamikaz',
    nameAr: 'لعبة KAMIKAZE',
    nameEn: 'KAMIKAZE',
    descriptionAr: 'مسار جوي من 12 سطراً ومضاعفات من ×1.2 حتى ×10.',
    enabled: true,
    maxStages: 12,
  },
  {
    slug: 'cups',
    nameAr: 'لعبة THIMBLES',
    nameEn: 'THIMBLES',
    descriptionAr: 'ثلاثة كؤوس بتأثيرات خلط واقعية مع وضع الكرة الواحدة وإعداد الكرتين.',
    enabled: true,
    maxStages: 1,
  },
];

const DEFAULT_SETTINGS: AdminSettings = {
  appName: '『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』',
  tagline: 'منصة التوقعات الذكية',
  promoCode: 'MX200',
  minRefEgp: 300,
  rateDzd: 6,
  rateMad: 6,
  simulationSpeedMs: 420,
  maintenanceMode: false,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function ensureAppInitialized(): void {
  const games = readJson<GameConfig[]>(KEYS.GAMES, []);
  const settings = readJson<AdminSettings | null>(KEYS.SETTINGS, null);

  if (games.length === 0) writeJson(KEYS.GAMES, DEFAULT_GAMES);
  if (!settings) writeJson(KEYS.SETTINGS, DEFAULT_SETTINGS);
}

export function getUsers(): UserProfile[] {
  ensureAppInitialized();
  return readJson<UserProfile[]>(KEYS.USERS, []);
}

export function saveUsers(users: UserProfile[]): void {
  writeJson(KEYS.USERS, users);
}

export function getOrCreatePlayerProfile(playerId: string): UserProfile {
  const users = getUsers();
  const existing = users.find((u) => u.userCode === playerId);
  if (existing) return existing;

  const created: UserProfile = {
    id: crypto.randomUUID(),
    userCode: playerId,
    fullName: `لاعب ${playerId.slice(-4)}`,
    role: 'user',
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  saveUsers([created, ...users]);
  return created;
}

export function getAccessKeys(): AccessKeyRecord[] {
  ensureAppInitialized();
  return readJson<AccessKeyRecord[]>(KEYS.ACCESS_KEYS, []);
}

export function saveAccessKeys(keys: AccessKeyRecord[]): void {
  writeJson(KEYS.ACCESS_KEYS, keys);
}

export function getGames(): GameConfig[] {
  ensureAppInitialized();
  const stored = readJson<GameConfig[]>(KEYS.GAMES, DEFAULT_GAMES);
  return DEFAULT_GAMES.map((def) => {
    const existing = stored.find((g) => g.slug === def.slug);
    return existing ? { ...def, enabled: existing.enabled } : def;
  });
}

export function saveGames(games: GameConfig[]): void {
  writeJson(KEYS.GAMES, games);
}

export function getSessions(): GameSession[] {
  return readJson<GameSession[]>(KEYS.SESSIONS, []);
}

export function saveSessions(sessions: GameSession[]): void {
  writeJson(KEYS.SESSIONS, sessions);
}

export function getActivityLogs(): ActivityLog[] {
  return readJson<ActivityLog[]>(KEYS.LOGS, []);
}

export function appendActivityLog(entry: Omit<ActivityLog, 'id' | 'createdAt'>): ActivityLog {
  const logs = getActivityLogs();
  const next: ActivityLog = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  writeJson(KEYS.LOGS, [next, ...logs].slice(0, 200));
  return next;
}

export function getAdminSettings(): AdminSettings {
  ensureAppInitialized();
  return readJson<AdminSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS);
}

export function saveAdminSettings(settings: AdminSettings): void {
  writeJson(KEYS.SETTINGS, settings);
}
