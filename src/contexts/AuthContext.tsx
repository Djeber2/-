import React, { createContext, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../database/supabaseClient';
import {
  computeKeyStatus,
  isActiveMasterKey,
  isValidKeyFormat,
} from '../services/accessKeyService';
import {
  appendActivityLog,
  ensureAppInitialized,
  getAccessKeys,
  getOrCreatePlayerProfile,
  saveAccessKeys,
} from '../services/storageService';
import { AccessKeyRecord, AuthSession, ToastMessage } from '../types';

interface AuthContextValue {
  session: AuthSession | null;
  loading: boolean;
  toasts: ToastMessage[];
  pushToast: (type: ToastMessage['type'], text: string) => void;
  dismissToast: (id: string) => void;
  loginWithAccessKey: (userCode: string, keyCode: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const SESSION_STORAGE_KEY = 'elite_acca_active_session_v1';
const PLAYER_ID_PATTERN = /^\d{10}$/;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = (type: ToastMessage['type'], text: string) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, type, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => {
    ensureAppInitialized();
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AuthSession;
        if (
          PLAYER_ID_PATTERN.test(parsed.user.userCode) &&
          computeKeyStatus(parsed.accessKey) === 'active' &&
          parsed.user.status === 'active'
        ) {
          setSession(parsed);
        } else {
          localStorage.removeItem(SESSION_STORAGE_KEY);
        }
      }
    } catch {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const loginWithAccessKey = async (rawCode: string, rawKey: string): Promise<boolean> => {
    const userCode = rawCode.trim();
    const keyCode = rawKey.trim().toUpperCase();

    if (!PLAYER_ID_PATTERN.test(userCode)) {
      pushToast('error', 'معرف اللاعب يجب أن يتكون من 10 أرقام فقط.');
      return false;
    }
    if (!isValidKeyFormat(keyCode)) {
      pushToast('error', 'صيغة مفتاح الدخول يجب أن تكون XXXX-XXXX-XXXX-XXXX');
      return false;
    }

    const isMasterActiveKey = await isActiveMasterKey(keyCode);

    if (!isMasterActiveKey && isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.rpc('verify_user_access_key', {
        p_user_code: userCode,
        p_key_code: keyCode,
      });

      if (!error && Array.isArray(data) && data[0]) {
        const result = data[0] as {
          valid: boolean;
          reason: string;
          profile_id: string | null;
          expires_at: string | null;
        };
        if (!result.valid) {
          pushToast('error', result.reason);
          return false;
        }
      }
    }

    let matchedKey: AccessKeyRecord | undefined;

    if (isMasterActiveKey) {
      matchedKey = {
        id: 'active-master-key',
        keyCode,
        userId: null,
        status: 'active',
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
      };
    } else {
      const keys = getAccessKeys();
      matchedKey = keys.find((k) => k.keyCode.toUpperCase() === keyCode);
      if (!matchedKey) {
        pushToast('error', 'مفتاح الدخول غير صالح أو غير مفعّل.');
        return false;
      }

      const liveStatus = computeKeyStatus(matchedKey);
      if (liveStatus !== 'active') {
        if (liveStatus === 'expired' && matchedKey.status !== 'expired') {
          saveAccessKeys(
            keys.map((k) => (k.id === matchedKey!.id ? { ...k, status: 'expired' } : k))
          );
        }
        const messages: Record<string, string> = {
          expired: 'انتهت صلاحية مفتاح التفعيل.',
          disabled: 'تم تعطيل مفتاح التفعيل مؤقتاً.',
          revoked: 'تم إلغاء مفتاح التفعيل نهائياً.',
        };
        pushToast('error', messages[liveStatus] || 'مفتاح التفعيل غير صالح.');
        return false;
      }
    }

    const playerProfile = getOrCreatePlayerProfile(userCode);
    if (playerProfile.status !== 'active') {
      pushToast('error', 'تم تعطيل هذا الحساب.');
      return false;
    }

    if (matchedKey.userId && matchedKey.userId !== playerProfile.id) {
      pushToast('error', 'هذا المفتاح مخصص لحساب آخر.');
      return false;
    }

    const nextSession: AuthSession = {
      user: playerProfile,
      accessKey: matchedKey,
      mode: isSupabaseConfigured ? 'supabase' : 'demo',
    };
    setSession(nextSession);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextSession));
    appendActivityLog({
      userId: playerProfile.id,
      userCode: playerProfile.userCode,
      action: 'تسجيل دخول ناجح',
      details: `دخول اللاعب ${playerProfile.userCode}`,
    });
    pushToast('success', `مرحباً بك في 『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』`);
    return true;
  };

  const logout = async () => {
    if (session) {
      appendActivityLog({
        userId: session.user.id,
        userCode: session.user.userCode,
        action: 'تسجيل خروج',
        details: 'أغلق المستخدم جلسته الحالية',
      });
    }
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setSession(null);
    pushToast('info', 'تم تسجيل الخروج بنجاح.');
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        toasts,
        pushToast,
        dismissToast,
        loginWithAccessKey,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
