import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBackgroundCard?: boolean;
  className?: string;
  onClick?: () => void;
}

export const OfficialLogo: React.FC<LogoProps> = ({
  size = 'md',
  showBackgroundCard = false,
  className = '',
  onClick
}) => {

  const sizeClasses = {
    sm: { 
      iconClass: 'w-6 h-6 sm:w-7 sm:h-7', 
      ribbonClass: 'w-2 h-2 sm:w-2.5 sm:h-2.5',
      textSize: 'text-xs sm:text-sm', 
      subSize: 'text-[7px] sm:text-[8px]',
      gap: 'gap-2'
    },
    md: { 
      iconClass: 'w-7 h-7 sm:w-8 sm:h-8', 
      ribbonClass: 'w-2.5 h-2.5 sm:w-3 sm:h-3',
      textSize: 'text-sm sm:text-base lg:text-lg', 
      subSize: 'text-[8px] sm:text-[9px] lg:text-[10px]',
      gap: 'gap-2 sm:gap-2.5'
    },
    lg: { 
      iconClass: 'w-10 h-10 sm:w-12 sm:h-12', 
      ribbonClass: 'w-3 h-3 sm:w-3.5 sm:h-3.5',
      textSize: 'text-lg sm:text-xl lg:text-2xl', 
      subSize: 'text-[9px] sm:text-[10px] lg:text-[11px]',
      gap: 'gap-2.5 sm:gap-3'
    },
    xl: { 
      iconClass: 'w-11 h-11 sm:w-14 sm:h-14 md:w-12 md:h-12 lg:w-13 lg:h-13 xl:w-15 xl:h-15', 
      ribbonClass: 'w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-3 md:h-3 lg:w-3.5 lg:h-3.5 xl:w-4 xl:h-4',
      textSize: 'text-lg sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl', 
      subSize: 'text-[9px] sm:text-xs md:text-[10px] lg:text-xs xl:text-sm',
      gap: 'gap-2.5 sm:gap-3 md:gap-2.5 lg:gap-3'
    }
  }[size];

  const logoSvg = (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full drop-shadow-sm select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Metallic Gold Gradients */}
        <linearGradient id="metallicGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDF2A2" />
          <stop offset="25%" stopColor="#E5B218" />
          <stop offset="50%" stopColor="#D9A400" />
          <stop offset="75%" stopColor="#C99100" />
          <stop offset="100%" stopColor="#8A6000" />
        </linearGradient>

        <linearGradient id="rayGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#B38200" />
        </linearGradient>

        <linearGradient id="ribbonGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5D061" />
          <stop offset="50%" stopColor="#D9A400" />
          <stop offset="100%" stopColor="#9C7000" />
        </linearGradient>

        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#9E7300" floodOpacity="0.3" />
        </filter>

        <filter id="textEmboss" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0.5" dy="1.5" stdDeviation="1" floodColor="#0B381B" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* 9 Radiating Golden Capsule Rays in an Arc above Bulb */}
      <g filter="url(#goldGlow)">
        {/* Ray 1 (Left 180 deg) */}
        <rect x="22" y="93" width="16" height="7" rx="3.5" fill="url(#rayGold)" transform="rotate(0 30 96.5)" />
        {/* Ray 2 (202.5 deg) */}
        <rect x="29" y="58" width="16" height="7" rx="3.5" transform="rotate(22.5 37 61.5)" fill="url(#rayGold)" />
        {/* Ray 3 (225 deg) */}
        <rect x="48" y="30" width="16" height="7" rx="3.5" transform="rotate(45 56 33.5)" fill="url(#rayGold)" />
        {/* Ray 4 (247.5 deg) */}
        <rect x="76" y="13" width="16" height="7" rx="3.5" transform="rotate(67.5 84 16.5)" fill="url(#rayGold)" />
        {/* Ray 5 (Top 270 deg) */}
        <rect x="96" y="8" width="8" height="18" rx="4" fill="url(#rayGold)" />
        {/* Ray 6 (292.5 deg) */}
        <rect x="108" y="13" width="16" height="7" rx="3.5" transform="rotate(112.5 116 16.5)" fill="url(#rayGold)" />
        {/* Ray 7 (315 deg) */}
        <rect x="136" y="30" width="16" height="7" rx="3.5" transform="rotate(135 144 33.5)" fill="url(#rayGold)" />
        {/* Ray 8 (337.5 deg) */}
        <rect x="155" y="58" width="16" height="7" rx="3.5" transform="rotate(157.5 163 61.5)" fill="url(#rayGold)" />
        {/* Ray 9 (Right 0 deg) */}
        <rect x="162" y="93" width="16" height="7" rx="3.5" transform="rotate(0 170 96.5)" fill="url(#rayGold)" />
      </g>

      {/* Main Lightbulb Body connected to Fountain Pen Nib */}
      <g filter="url(#goldGlow)">
        {/* Outer Bulb Shape */}
        <path
          d="M100 36 C73 36 55 56 55 83 C55 101 67 114 74 125 C77 129 80 134 81 138 L119 138 C120 134 123 129 126 125 C133 114 145 101 145 83 C145 56 127 36 100 36 Z"
          fill="url(#metallicGold)"
        />
        {/* Bulb Highlight Curve */}
        <path
          d="M80 46 C67 56 65 72 65 85"
          stroke="#FFF2B2"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Fountain Pen Metallic Collar */}
        <rect x="80" y="138" width="40" height="6" rx="2" fill="url(#rayGold)" stroke="#9C7000" strokeWidth="0.5" />
        <rect x="82" y="144" width="36" height="5" rx="1.5" fill="url(#metallicGold)" />

        {/* Fountain Pen Nib Body */}
        <path
          d="M82 149 L100 178 L118 149 Z"
          fill="url(#metallicGold)"
        />

        {/* Fountain Pen Nib Breather Hole & Center Slit */}
        <circle cx="100" cy="158" r="3" fill="#6B4B00" />
        <line x1="100" y1="161" x2="100" y2="178" stroke="#6B4B00" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center ${sizeClasses.gap} ${
        onClick ? 'cursor-pointer hover:opacity-95 transition-opacity' : ''
      } ${className}`}
    >
      {/* Visual Icon */}
      <div
        className={`relative flex items-center justify-center shrink-0 ${sizeClasses.iconClass} ${
          showBackgroundCard
            ? 'p-1.5 sm:p-2 bg-[#FFFDF9] border border-[#E3D7C8] rounded-xl shadow-sm'
            : ''
        }`}
      >
        {logoSvg}
      </div>

      {/* Brand Text Block */}
      <div className="flex flex-col justify-center leading-none min-w-0">
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* Left Golden Ribbon Accent */}
          <svg className={`${sizeClasses.ribbonClass} text-[#C99100] shrink-0`} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.68 2 6 4.68 6 8c0 3.32 2.68 6 6 6s6-2.68 6-6c0-3.32-2.68-6-6-6zm0 9c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3zm-2 4l-4 7 3-1.5L12 20l3 1.5L18 20l-4-7h-4z"/>
          </svg>

          {/* Deep Green Brand Name */}
          <span className={`font-serif-heading font-bold text-[#176B32] tracking-tight ${sizeClasses.textSize} drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)] whitespace-nowrap`}>
            Career Advisor
          </span>

          {/* Right Golden Ribbon Accent */}
          <svg className={`${sizeClasses.ribbonClass} text-[#C99100] shrink-0`} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.68 2 6 4.68 6 8c0 3.32 2.68 6 6 6s6-2.68 6-6c0-3.32-2.68-6-6-6zm0 9c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3zm-2 4l-4 7 3-1.5L12 20l3 1.5L18 20l-4-7h-4z"/>
          </svg>
        </div>

        {/* Subtitle CONSULTANCY */}
        <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 sm:mt-1">
          <span className="h-[1px] bg-[#D9A400]/40 flex-1"></span>
          <span className={`font-sans-body font-bold text-[#665F56] tracking-[0.18em] sm:tracking-[0.2em] uppercase ${sizeClasses.subSize} whitespace-nowrap`}>
            CONSULTANCY
          </span>
          <span className="h-[1px] bg-[#D9A400]/40 flex-1"></span>
        </div>
      </div>
    </div>
  );
};
