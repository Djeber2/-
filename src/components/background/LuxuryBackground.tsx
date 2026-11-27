import React from 'react';
import { GameSlug } from '../../types';

interface LuxuryBackgroundProps {
  variant?: 'login' | 'dashboard' | GameSlug;
  children: React.ReactNode;
}

export const LuxuryBackground: React.FC<LuxuryBackgroundProps> = ({
  variant = 'dashboard',
  children,
}) => {
  const accentGlow =
    variant === 'kamikaz'
      ? 'from-white/70 via-[#530a77]/12 to-transparent'
      : variant === 'gems'
      ? 'from-white/75 via-[#530a77]/10 to-transparent'
      : variant === 'apple'
      ? 'from-white/70 via-[#530a77]/12 to-transparent'
      : variant === 'dragon'
      ? 'from-amber-100/70 via-[#530a77]/12 to-transparent'
      : variant === 'eastern'
      ? 'from-violet-200/70 via-[#530a77]/14 to-transparent'
      : variant === 'royal'
      ? 'from-amber-100/75 via-purple-200/40 to-transparent'
      : variant === 'cups'
      ? 'from-white/80 via-[#530a77]/10 to-transparent'
      : 'from-white/75 via-[#530a77]/11 to-transparent';

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#EEE7F1] text-[#2B063E]">
      {/* Balanced purple-into-white pearlescent mist gradient */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(255, 255, 255, 0.85) 0%, transparent 48%), radial-gradient(circle at 84% 85%, rgba(83, 10, 119, 0.11) 0%, transparent 50%), linear-gradient(155deg, #F5F0F8 0%, #EAE0F1 52%, #E2D4EC 100%)',
        }}
      />

      {/* Soft top ambient halo */}
      <div
        className={`pointer-events-none fixed -top-48 left-1/2 z-0 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr ${accentGlow} opacity-80 blur-[120px]`}
      />

      {/* Fine precision geometric grid */}
      <svg
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="eliteTechGrid" width="68" height="68" patternUnits="userSpaceOnUse">
            <path d="M 68 0 L 0 0 0 68" fill="none" stroke="#530a77" strokeWidth="0.6" />
            <circle cx="0" cy="0" r="1.1" fill="#530a77" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#eliteTechGrid)" />
      </svg>

      {/* Subtle hairline light beams & variant geometry */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -right-24 top-20 h-[1px] w-[520px] -rotate-12 bg-gradient-to-l from-transparent via-[#530a77]/20 to-transparent" />
        <div className="absolute -left-24 bottom-32 h-[1px] w-[560px] rotate-12 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
        {variant === 'kamikaz' && (
          <>
            <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#530a77]/[0.07]" />
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#530a77]/[0.09]" />
          </>
        )}
        {variant === 'login' && (
          <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[68px] border border-[#530a77]/[0.08]" />
        )}
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
};
