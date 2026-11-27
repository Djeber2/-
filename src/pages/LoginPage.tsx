import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { LuxuryBackground } from '../components/background/LuxuryBackground';
import { BrandEmblem3D } from '../components/icons/GameIcons';
import { useAuth } from '../contexts/AuthContext';

export const LoginPage: React.FC = () => {
  const { loginWithAccessKey } = useAuth();

  const [userCode, setUserCode] = useState('');
  const [accessKey, setAccessKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handlePlayerIdChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
    setUserCode(digitsOnly);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await loginWithAccessKey(userCode, accessKey);
    setSubmitting(false);
  };

  return (
    <LuxuryBackground variant="login">
      <div className="flex min-h-screen items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="glass-panel w-full max-w-lg rounded-3xl p-6 sm:p-8"
        >
          {/* Brand Logo */}
          <div className="text-center">
            <div className="mx-auto mb-4 flex justify-center">
              <BrandEmblem3D className="h-28 w-28" />
            </div>
            <h1 className="text-2xl font-black tracking-wide text-[#2B063E] sm:text-3xl">『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』</h1>
            <p className="mt-1.5 text-sm font-semibold text-[#664E75]">
              مرحباً بك في 『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』 · منصة التوقعات الذكية
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                <label htmlFor="player-id-input" className="text-[#4B325C]">
                  معرف اللاعب (10 أرقام)
                </label>
                <span
                  className={`font-mono-tabular ${
                    userCode.length === 10 ? 'text-[#530a77]' : 'text-[#6D577A]'
                  }`}
                >
                  {userCode.length}/10
                </span>
              </div>
              <input
                id="player-id-input"
                type="text"
                inputMode="numeric"
                pattern="\d{10}"
                maxLength={10}
                value={userCode}
                onChange={(e) => handlePlayerIdChange(e.target.value)}
                placeholder="أدخل معرف اللاعب (10 أرقام)"
                dir="ltr"
                className="font-mono-tabular w-full rounded-xl border border-[#530a77]/20 bg-white/85 px-4 py-3 text-center text-sm font-bold tracking-widest text-[#2B063E] placeholder:text-[#9682A4] outline-none transition focus:border-[#530a77] focus:ring-2 focus:ring-[#530a77]/15"
              />
            </div>

            <div>
              <label
                htmlFor="access-key-input"
                className="mb-1.5 block text-xs font-bold text-[#4B325C]"
              >
                مفتاح الدخول (Access Key)
              </label>
              <div className="relative">
                <input
                  id="access-key-input"
                  type={showKey ? 'text' : 'password'}
                  value={accessKey}
                  onChange={(e) => setAccessKey(e.target.value.toUpperCase())}
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                  dir="ltr"
                  className="font-mono-tabular w-full rounded-xl border border-[#530a77]/20 bg-white/85 px-4 py-3 pl-12 text-center text-sm font-extrabold tracking-widest text-[#2B063E] placeholder:text-[#9682A4] outline-none transition focus:border-[#530a77] focus:ring-2 focus:ring-[#530a77]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((prev) => !prev)}
                  aria-label={showKey ? 'إخفاء مفتاح المرور' : 'إظهار مفتاح المرور'}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#6D577A] hover:text-[#530a77]"
                >
                  {showKey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-gold min-h-[46px] w-full rounded-xl py-3 text-sm disabled:opacity-60"
            >
              {submitting ? 'جاري التحقق من المفتاح...' : 'تسجيل الدخول'}
            </button>

            <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-50/90 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                تنبيه: كل مفتاح مخصص لحساب وآيدي واحد فقط، وفي حال فتح حساب آخر والمفتاح ليس مفتاحه لا نتحمل الخسارة.
              </span>
            </div>
          </form>
        </motion.div>
      </div>
    </LuxuryBackground>
  );
};
