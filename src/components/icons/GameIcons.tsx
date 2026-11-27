import React from 'react';
import appleBitten3dImg from '../../assets/images/apple_bitten_3d_1795815766597.jpg';
import appleLogoImg from '../../assets/images/apple_fortune_logo_1795814325994.jpg';
import appleSafe3dImg from '../../assets/images/apple_safe_3d_1795815766957.jpg';
import diamondGem3dImg from '../../assets/images/diamond_gem_3d_1795815767854.jpg';
import dragonFireImg from '../../assets/images/dragon_fire_1795813848526.jpg';
import gemsLogoImg from '../../assets/images/gems_mines_logo_1795814327073.jpg';
import genieHazardImg from '../../assets/images/genie_hazard_tile_1795814781562.jpg';
import goldenCloche3dImg from '../../assets/images/golden_cloche_3d_1795815768320.jpg';
import kamikazeLogoImg from '../../assets/images/kamikaze_logo_1795814326715.jpg';
import magicLampImg from '../../assets/images/magic_lamp_tile_1795814782071.jpg';
import mineBomb3dImg from '../../assets/images/mine_bomb_3d_1795815768020.jpg';
import poisonVial3dImg from '../../assets/images/poison_vial_3d_1795815768413.jpg';
import royalFeastLogoImg from '../../assets/images/royal_feast_logo_1795815560267.jpg';
import thimblesLogoImg from '../../assets/images/thimbles_logo_1795814327902.jpg';
import { GameSlug } from '../../types';

interface IconProps {
  className?: string;
}

export const BRAND_LOGO_URL = '/assets/aistudio/photo_2026-11-27_20-54-57_674baaca.jpg';

export const BrandEmblem3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <img
    src={BRAND_LOGO_URL}
    alt="『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』"
    referrerPolicy="no-referrer"
    className={`${className} rounded-full border-2 border-[#530a77]/25 object-cover shadow-[0_8px_24px_rgba(83,10,119,0.22),inset_0_2px_4px_rgba(255,255,255,0.6)]`}
  />
);

export const AppleIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-400/70 bg-gradient-to-br from-[#3A0620] to-[#1A020E] shadow-[0_6px_16px_rgba(185,28,28,0.34),inset_0_1px_1px_rgba(255,255,255,0.45)]`}
  >
    <img
      src={appleSafe3dImg}
      alt="تفاحة سليمة"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const RottenAppleIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-rose-500/70 bg-gradient-to-br from-[#2B0E17] to-[#120408] shadow-[0_6px_16px_rgba(190,18,60,0.34),inset_0_1px_1px_rgba(255,255,255,0.28)]`}
  >
    <img
      src={appleBitten3dImg}
      alt="تفاحة معضوضة"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const GemsIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-cyan-400/70 bg-gradient-to-br from-[#120B3B] to-[#08041C] shadow-[0_6px_18px_rgba(14,165,233,0.4),inset_0_1px_1px_rgba(255,255,255,0.5)]`}
  >
    <img
      src={diamondGem3dImg}
      alt="جوهرة زرقاء"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const MineBombIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-rose-500/75 bg-gradient-to-br from-[#1E293B] to-[#090D16] shadow-[0_6px_18px_rgba(225,29,72,0.42),inset_0_1px_1px_rgba(255,255,255,0.3)]`}
  >
    <img
      src={mineBomb3dImg}
      alt="قنبلة"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const ThimbleCup3D: React.FC<{ className?: string; gradientId?: string }> = ({
  className = 'w-28 h-28',
  gradientId = 'thimbleCupDefault',
}) => (
  <svg viewBox="0 0 110 110" className={className} fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={`${gradientId}-body`} x1="0.12" y1="0.1" x2="0.92" y2="0.88">
        <stop offset="0%" stopColor="#F5E6FF" />
        <stop offset="20%" stopColor="#BA75E6" />
        <stop offset="52%" stopColor="#6E1C96" />
        <stop offset="82%" stopColor="#3B0656" />
        <stop offset="100%" stopColor="#210333" />
      </linearGradient>
      <linearGradient id={`${gradientId}-gold`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#92400E" />
        <stop offset="28%" stopColor="#FDE047" />
        <stop offset="55%" stopColor="#FEF9C3" />
        <stop offset="80%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
      <radialGradient id={`${gradientId}-top`} cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#E9D5FF" />
        <stop offset="100%" stopColor="#7E22CE" />
      </radialGradient>
      <radialGradient id={`${gradientId}-inner`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#140220" />
        <stop offset="75%" stopColor="#2E0648" />
        <stop offset="100%" stopColor="#530A77" />
      </radialGradient>
      <filter id={`${gradientId}-shadow`} x="-25%" y="-20%" width="150%" height="150%">
        <feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#2B063E" floodOpacity="0.42" />
      </filter>
    </defs>
    <g filter={`url(#${gradientId}-shadow)`}>
      {/* Base Rim Dark Hollow */}
      <ellipse cx="55" cy="89" rx="37" ry="9" fill={`url(#${gradientId}-inner)`} />
      {/* Gold Bottom Ring */}
      <path
        d="M18 84 Q55 96 92 84 L92 89 Q55 101 18 89 Z"
        fill={`url(#${gradientId}-gold)`}
      />
      {/* Main Conical 3D Body */}
      <path
        d="M31 19 C31 19, 79 19, 79 19 L91 84 Q55 95 19 84 Z"
        fill={`url(#${gradientId}-body)`}
      />
      {/* Left 3D Specular Sheen */}
      <path
        d="M35 23 L25 81 L32 83 L41 24 Z"
        fill="#FFFFFF"
        opacity="0.34"
      />
      <path
        d="M44 24 L37 83 L40 83.5 L46 24 Z"
        fill="#FFFFFF"
        opacity="0.16"
      />
      {/* Ornamental Gold Band */}
      <path
        d="M28 33 Q55 39 82 33 L83 37.5 Q55 43.5 27 37.5 Z"
        fill={`url(#${gradientId}-gold)`}
      />
      {/* Top Crown Cap */}
      <ellipse cx="55" cy="19" rx="24" ry="6.8" fill={`url(#${gradientId}-gold)`} />
      <ellipse cx="55" cy="18.2" rx="21.5" ry="5.4" fill={`url(#${gradientId}-top)`} />
      <ellipse cx="49" cy="17" rx="8" ry="2" fill="#FFFFFF" opacity="0.7" />
    </g>
  </svg>
);

export const ThimbleBall3D: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 60 60" className={className} fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="pearlBall3d" cx="32%" cy="28%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="28%" stopColor="#FEF08A" />
        <stop offset="68%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#78350F" />
      </radialGradient>
      <filter id="pearlShadow3d" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#B45309" floodOpacity="0.52" />
      </filter>
    </defs>
    <g filter="url(#pearlShadow3d)">
      <circle cx="30" cy="30" r="22" fill="url(#pearlBall3d)" stroke="#FEF9C3" strokeWidth="1" />
      <ellipse cx="22" cy="20" rx="6.5" ry="4" transform="rotate(-25 22 20)" fill="#FFFFFF" opacity="0.88" />
      <circle cx="19" cy="24" r="2" fill="#FFFFFF" opacity="0.6" />
    </g>
  </svg>
);

export const CupsIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <ThimbleCup3D className={className} gradientId="cupsIconSmall" />
);

export const PlaneIntactIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="jetBody3dV2" x1="0.1" y1="0.1" x2="0.9" y2="0.9">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="38%" stopColor="#E9D5FF" />
        <stop offset="72%" stopColor="#9333EA" />
        <stop offset="100%" stopColor="#3B0764" />
      </linearGradient>
      <linearGradient id="jetWing3dV2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F3E8FF" />
        <stop offset="50%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#4C1D95" />
      </linearGradient>
      <radialGradient id="jetExhaust3d" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="cockpit3d" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#E0F2FE" />
        <stop offset="45%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#1E1B4B" />
      </radialGradient>
      <filter id="jetGlow3dV2" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#530A77" floodOpacity="0.45" />
      </filter>
    </defs>
    <g filter="url(#jetGlow3dV2)">
      {/* Afterburner Glow */}
      <circle cx="15" cy="59" r="9" fill="url(#jetExhaust3d)" />
      <path d="M5 67 L22 52 L27 59 Z" fill="#38BDF8" opacity="0.88" />
      <path d="M9 63 L21 53 L24 57 Z" fill="#FFFFFF" />
      {/* Far Wing (Darker for 3D depth) */}
      <polygon points="31,35 12,20 26,18 48,30" fill="#4C1D95" />
      <polygon points="31,35 15,21 25,19 45,31" fill="url(#jetWing3dV2)" />
      {/* Near Wing (Brighter bevel) */}
      <polygon points="35,44 53,66 41,69 26,48" fill="#3B0764" />
      <polygon points="36,44 51,63 42,66 28,48" fill="url(#jetWing3dV2)" />
      {/* Tail Fin */}
      <polygon points="18,48 10,33 19,32 27,44" fill="url(#jetWing3dV2)" />
      {/* Fuselage 3D */}
      <path d="M17 54 L59 17 C66 12, 72 13, 67 21 L31 59 Z" fill="url(#jetBody3dV2)" />
      <path d="M23 48 L59 18" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
      {/* 3D Glass Cockpit */}
      <ellipse cx="50" cy="29" rx="9" ry="4" transform="rotate(-40 50 29)" fill="url(#cockpit3d)" stroke="#BAE6FD" strokeWidth="0.9" />
      <ellipse cx="48" cy="28" rx="4.5" ry="1.4" transform="rotate(-40 48 28)" fill="#FFFFFF" opacity="0.85" />
    </g>
  </svg>
);

export const PlaneCrashedIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="smoke3dV2" cx="45%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.95" />
        <stop offset="60%" stopColor="#334155" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="fireBlast3dV2" cx="45%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="28%" stopColor="#FEF08A" />
        <stop offset="62%" stopColor="#F97316" />
        <stop offset="100%" stopColor="#B91C1C" />
      </radialGradient>
      <filter id="crashShadow3d" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#DC2626" floodOpacity="0.42" />
      </filter>
    </defs>
    <circle cx="28" cy="26" r="17" fill="url(#smoke3dV2)" />
    <circle cx="48" cy="22" r="14" fill="url(#smoke3dV2)" />
    <g filter="url(#crashShadow3d)">
      <g transform="rotate(24 40 44)">
        <polygon points="22,42 12,30 22,30 32,40" fill="#334155" />
        <path d="M18 48 L56 32 L54 41 L22 53 Z" fill="#475569" stroke="#94A3B8" strokeWidth="0.8" />
        <path d="M40 38 L46 42 L41 46" stroke="#0F172A" strokeWidth="2.5" />
      </g>
      <polygon
        points="42,24 47,34 58,31 50,41 59,50 48,48 44,59 38,49 27,53 34,42 26,33 37,35"
        fill="url(#fireBlast3dV2)"
      />
      <circle cx="62" cy="22" r="2.5" fill="#FDE047" />
      <circle cx="20" cy="56" r="2.2" fill="#FB923C" />
      <circle cx="60" cy="56" r="2" fill="#EF4444" />
    </g>
  </svg>
);

export const KamikazIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <PlaneIntactIcon3D className={className} />
);

export const GoldCoinsIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="coinFaceGold3d" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="28%" stopColor="#FDE047" />
        <stop offset="68%" stopColor="#CA8A04" />
        <stop offset="100%" stopColor="#713F12" />
      </radialGradient>
      <linearGradient id="coinRimGold3d" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#78350F" />
        <stop offset="35%" stopColor="#FDE047" />
        <stop offset="70%" stopColor="#CA8A04" />
        <stop offset="100%" stopColor="#713F12" />
      </linearGradient>
      <filter id="coinGlow3dV2" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#B45309" floodOpacity="0.48" />
      </filter>
    </defs>
    <g filter="url(#coinGlow3dV2)">
      {/* Ground Ambient Shadow */}
      <ellipse cx="40" cy="64" rx="28" ry="6" fill="#451A03" opacity="0.28" />
      {/* Left 3D Coin Stack */}
      <path d="M12 52 V56 A15 7 0 0 0 42 56 V52 Z" fill="url(#coinRimGold3d)" />
      <ellipse cx="27" cy="52" rx="15" ry="7" fill="url(#coinFaceGold3d)" stroke="#FEF08A" strokeWidth="0.9" />
      <path d="M12 43 V47 A15 7 0 0 0 42 47 V43 Z" fill="url(#coinRimGold3d)" />
      <ellipse cx="27" cy="43" rx="15" ry="7" fill="url(#coinFaceGold3d)" stroke="#FEF08A" strokeWidth="0.9" />
      <path d="M12 34 V38 A15 7 0 0 0 42 38 V34 Z" fill="url(#coinRimGold3d)" />
      <ellipse cx="27" cy="34" rx="15" ry="7" fill="url(#coinFaceGold3d)" stroke="#FEF9C3" strokeWidth="1.2" />

      {/* Right 3D Coin Stack */}
      <path d="M38 54 V58 A15 7 0 0 0 68 58 V54 Z" fill="url(#coinRimGold3d)" />
      <ellipse cx="53" cy="54" rx="15" ry="7" fill="url(#coinFaceGold3d)" stroke="#FEF08A" strokeWidth="0.9" />
      <path d="M38 45 V49 A15 7 0 0 0 68 49 V45 Z" fill="url(#coinRimGold3d)" />
      <ellipse cx="53" cy="45" rx="15" ry="7" fill="url(#coinFaceGold3d)" stroke="#FEF9C3" strokeWidth="1.2" />

      {/* Center Front Standing 3D Coin */}
      <circle cx="43" cy="34" r="15" fill="url(#coinRimGold3d)" />
      <circle cx="44" cy="32" r="14.5" fill="url(#coinFaceGold3d)" stroke="#FFFBEB" strokeWidth="1.4" />
      <circle cx="44" cy="32" r="10.2" stroke="#FEF08A" strokeOpacity="0.72" strokeWidth="1.2" />
      <path d="M44 25 L46 29.5 L51 30 L47.2 33.2 L48.3 38 L44 35.5 L39.7 38 L40.8 33.2 L37 30 L42 29.5 Z" fill="#FFFBEB" opacity="0.82" />

      {/* Specular Sparkles */}
      <path d="M21 20 L23 25 L28 27 L23 29 L21 34 L19 29 L14 27 L19 25 Z" fill="#FFFFFF" />
      <path d="M60 17 L61.5 21 L65.5 22.5 L61.5 24 L60 28 L58.5 24 L54.5 22.5 L58.5 21 Z" fill="#FEF08A" />
    </g>
  </svg>
);

export const FireDragonIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-500/75 bg-gradient-to-br from-orange-700/30 via-red-800/35 to-amber-500/25 shadow-[0_6px_16px_rgba(234,88,12,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)]`}
  >
    <img
      src={dragonFireImg}
      alt="تنين ينفث نار"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const DragonIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-500/60 shadow-[0_6px_16px_rgba(180,83,9,0.32),inset_0_1px_1px_rgba(255,255,255,0.4)]`}
  >
    <img
      src={dragonFireImg}
      alt="Dragon's Gold"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const AppleLogo3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-500/60 shadow-[0_6px_16px_rgba(185,28,28,0.28),inset_0_1px_1px_rgba(255,255,255,0.4)]`}
  >
    <img
      src={appleLogoImg}
      alt="APPLE OF FORTUNE"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const GemsLogo3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-500/60 shadow-[0_6px_16px_rgba(2,132,199,0.3),inset_0_1px_1px_rgba(255,255,255,0.4)]`}
  >
    <img
      src={gemsLogoImg}
      alt="GEMS & MINES"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const KamikazLogo3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-500/60 shadow-[0_6px_16px_rgba(83,10,119,0.3),inset_0_1px_1px_rgba(255,255,255,0.4)]`}
  >
    <img
      src={kamikazeLogoImg}
      alt="KAMIKAZE"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const CupsLogo3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-500/60 shadow-[0_6px_16px_rgba(83,10,119,0.32),inset_0_1px_1px_rgba(255,255,255,0.4)]`}
  >
    <img
      src={thimblesLogoImg}
      alt="THIMBLES"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const MagicLampIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-500/70 shadow-[0_6px_16px_rgba(83,10,119,0.32),inset_0_1px_1px_rgba(255,255,255,0.45)]`}
  >
    <img
      src={magicLampImg}
      alt="مصباح علاء الدين"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const GenieHazardIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-rose-500/70 shadow-[0_6px_16px_rgba(225,29,72,0.32),inset_0_1px_1px_rgba(255,255,255,0.35)]`}
  >
    <img
      src={genieHazardImg}
      alt="المارد"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const EasternLogo3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <MagicLampIcon3D className={className} />
);

export const RoyalFeastLogo3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-500/65 shadow-[0_6px_16px_rgba(180,83,9,0.32),inset_0_1px_1px_rgba(255,255,255,0.45)]`}
  >
    <img
      src={royalFeastLogoImg}
      alt="Royal Feast"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const GoldenClocheIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-amber-400/75 bg-gradient-to-br from-[#3E061E] to-[#1A020C] shadow-[0_6px_16px_rgba(180,83,9,0.36),inset_0_1px_1px_rgba(255,251,235,0.5)]`}
  >
    <img
      src={goldenCloche3dImg}
      alt="طبق ذهبي مغطى"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const PoisonVialIcon3D: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <div
    className={`${className} overflow-hidden rounded-xl border border-purple-400/80 bg-gradient-to-br from-[#2B0648] to-[#12021E] shadow-[0_6px_18px_rgba(147,51,234,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)]`}
  >
    <img
      src={poisonVial3dImg}
      alt="قارورة سم بنفسجية"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
    />
  </div>
);

export const RoyalFeastDishIcon3D: React.FC<{ variant: number; className?: string }> = ({
  variant,
  className = 'w-12 h-12',
}) => {
  const normalized = ((variant % 6) + 6) % 6;

  if (normalized === 5) {
    return <GoldCoinsIcon3D className={className} />;
  }

  // 0: 3D Cherry Cake on Porcelain Pedestal
  if (normalized === 0) {
    return (
      <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="cakeSide3d" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9F1239" />
            <stop offset="35%" stopColor="#FB7185" />
            <stop offset="70%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>
          <radialGradient id="frosting3d" cx="38%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#E7E5E4" />
          </radialGradient>
          <radialGradient id="cherry3d" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FECACA" />
            <stop offset="38%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </radialGradient>
          <filter id="dishShadow0" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#78350F" floodOpacity="0.34" />
          </filter>
        </defs>
        <g filter="url(#dishShadow0)">
          <ellipse cx="40" cy="64" rx="28" ry="7" fill="#CBD5E1" />
          <ellipse cx="40" cy="62" rx="28" ry="6.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <path d="M18 40 V58 A22 7 0 0 0 62 58 V40 Z" fill="url(#cakeSide3d)" />
          <ellipse cx="40" cy="40" rx="22" ry="7.5" fill="url(#frosting3d)" />
          <path
            d="M18 40 C20 47, 25 49, 28 43 C32 50, 38 50, 41 44 C45 50, 51 49, 54 43 C57 48, 61 46, 62 40 Z"
            fill="url(#frosting3d)"
          />
          <circle cx="40" cy="28" r="7" fill="url(#cherry3d)" />
          <circle cx="28" cy="36" r="3.4" fill="url(#cherry3d)" />
          <circle cx="52" cy="36" r="3.4" fill="url(#cherry3d)" />
          <path d="M40 21 C42 14, 48 12, 53 14" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // 1: 3D Glazed Roasted Meat / Ham
  if (normalized === 1) {
    return (
      <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="hamBody3d" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FCA5A5" />
            <stop offset="35%" stopColor="#EF4444" />
            <stop offset="78%" stopColor="#991B1B" />
            <stop offset="100%" stopColor="#450A0A" />
          </radialGradient>
          <filter id="dishShadow1" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#7F1D1D" floodOpacity="0.38" />
          </filter>
        </defs>
        <g filter="url(#dishShadow1)">
          <ellipse cx="40" cy="64" rx="28" ry="7" fill="#D97706" />
          <ellipse cx="40" cy="62" rx="28" ry="6.5" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
          <path d="M51 34 L65 24" stroke="#FEF9C3" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="66" cy="22" r="3.6" fill="#FEF9C3" />
          <circle cx="67" cy="27.5" r="3.6" fill="#FDE68A" />
          <ellipse cx="36" cy="43" rx="21" ry="15.5" transform="rotate(-18 36 43)" fill="url(#hamBody3d)" />
          <ellipse cx="25" cy="46" rx="9" ry="12.5" transform="rotate(-18 25 46)" fill="#FECACA" stroke="#FFF1F2" strokeWidth="2" />
          <circle cx="24" cy="46" r="3.2" fill="#FEF9C3" />
          <ellipse cx="39" cy="34" rx="8" ry="2.8" transform="rotate(-18 39 34)" fill="#FFFFFF" opacity="0.28" />
        </g>
      </svg>
    );
  }

  // 2: 3D Golden Pancakes Stack with Syrup & Butter
  if (normalized === 2) {
    return (
      <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="pancakeEdge3d" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#78350F" />
            <stop offset="45%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <radialGradient id="pancakeTop3d" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </radialGradient>
          <filter id="dishShadow2" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#92400E" floodOpacity="0.36" />
          </filter>
        </defs>
        <g filter="url(#dishShadow2)">
          <ellipse cx="40" cy="64" rx="28" ry="7" fill="#CBD5E1" />
          <ellipse cx="40" cy="62" rx="28" ry="6.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          {[55, 48, 41, 34].map((cy, idx) => (
            <g key={cy}>
              <ellipse cx="40" cy={cy + 3} rx={21 - idx} ry="6.5" fill="url(#pancakeEdge3d)" />
              <ellipse cx="40" cy={cy} rx={21 - idx} ry="6.5" fill="url(#pancakeTop3d)" stroke="#FEF3C7" strokeWidth="0.9" />
            </g>
          ))}
          <path
            d="M26 33 C32 30, 48 30, 54 33 C55 39, 50 46, 47 40 C45 47, 39 50, 36 41 C33 46, 28 41, 26 33 Z"
            fill="#92400E"
          />
          <rect x="33" y="25" width="14" height="7.5" rx="2" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1" />
          <line x1="35" y1="27" x2="45" y2="27" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
        </g>
      </svg>
    );
  }

  // 3: 3D Roasted Golden Chicken Platter
  if (normalized === 3) {
    return (
      <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="chickenSkin3d" cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="45%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </radialGradient>
          <filter id="dishShadow3" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#78350F" floodOpacity="0.38" />
          </filter>
        </defs>
        <g filter="url(#dishShadow3)">
          <ellipse cx="40" cy="63" rx="29" ry="8" fill="#CBD5E1" />
          <ellipse cx="40" cy="60.5" rx="29" ry="7.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="19" cy="57" r="5" fill="#16A34A" />
          <circle cx="61" cy="57" r="5" fill="#15803D" />
          <circle cx="25" cy="61" r="3" fill="#EF4444" />
          <ellipse cx="40" cy="46" rx="19" ry="13.5" fill="url(#chickenSkin3d)" />
          <ellipse cx="36" cy="40" rx="9" ry="3.5" fill="#FEF3C7" opacity="0.45" />
          <path d="M51 44 L64 35" stroke="#FEF9C3" strokeWidth="4.8" strokeLinecap="round" />
          <ellipse cx="49" cy="46" rx="7.5" ry="5.2" transform="rotate(-25 49 46)" fill="url(#chickenSkin3d)" />
          <path d="M29 44 L16 35" stroke="#FEF9C3" strokeWidth="4.8" strokeLinecap="round" />
          <ellipse cx="31" cy="46" rx="7.5" ry="5.2" transform="rotate(25 31 46)" fill="url(#chickenSkin3d)" />
        </g>
      </svg>
    );
  }

  // 4: 3D Golden Honey Waffle
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="waffleTop3d" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </radialGradient>
        <filter id="dishShadow4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#92400E" floodOpacity="0.38" />
        </filter>
      </defs>
      <g filter="url(#dishShadow4)">
        <ellipse cx="40" cy="64" rx="28" ry="7" fill="#CBD5E1" />
        <ellipse cx="40" cy="62" rx="28" ry="6.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
        <circle cx="40" cy="42" r="19" fill="#78350F" />
        <circle cx="40" cy="39" r="18.5" fill="url(#waffleTop3d)" stroke="#FEF3C7" strokeWidth="1.4" />
        <path
          d="M27 33 H53 M24 39 H56 M27 45 H53 M34 25 V53 M40 23 V55 M46 25 V53"
          stroke="#78350F"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path d="M33 34 C37 29, 44 31, 46 37 C47 42, 41 44, 37 41 Z" fill="#FEF08A" opacity="0.88" />
      </g>
    </svg>
  );
};

export const GameIconBySlug: React.FC<{ slug: GameSlug; className?: string }> = ({
  slug,
  className,
}) => {
  switch (slug) {
    case 'apple':
      return <AppleLogo3D className={className} />;
    case 'dragon':
      return <DragonIcon3D className={className} />;
    case 'eastern':
      return <EasternLogo3D className={className} />;
    case 'gems':
      return <GemsLogo3D className={className} />;
    case 'royal':
      return <RoyalFeastLogo3D className={className} />;
    case 'cups':
      return <CupsLogo3D className={className} />;
    case 'kamikaz':
      return <KamikazLogo3D className={className} />;
  }
};
