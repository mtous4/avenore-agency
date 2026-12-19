import React from 'react';

interface MarkProps {
  className?: string;
  variant?: 'gradient' | 'white' | 'primary';
}

export const AvenoreMark: React.FC<MarkProps> = ({
  className = 'w-11 h-11',
  variant = 'gradient',
}) => {
  const id = React.useId();

  if (variant === 'white') {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <rect width="120" height="120" rx="28" fill="#FFFFFF" />
        <path
          d="M27 89C25 89 23.5 87.5 23.5 85.5V43C23.5 34.5 29.8 29 37.8 29C45.4 29 50.6 33.8 53.2 42.2L62.5 72.5C63.6 76 66.8 76.2 68.2 72.8L78.2 46.8C80.5 40.8 76.5 34.8 70.6 34.8H66.5C64.6 34.8 63 33.2 63 31.3C63 29.4 64.6 27.8 66.5 27.8H86.8C93.5 27.8 97.6 34.2 94.8 41.2L77.5 84.8C74.7 91.8 68.2 95.5 61.2 95.5C53.6 95.5 48.2 90.8 45.8 82.8L37.4 55.2C36.4 51.8 33.5 52.2 33.5 55.8V85.5C33.5 87.5 31.8 89 29.8 89H27Z"
          fill="#430DFF"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`av-grad-${id}`} x1="12" y1="108" x2="108" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#270696" />
          <stop offset="55%" stopColor="#430DFF" />
          <stop offset="100%" stopColor="#7C4DFF" />
        </linearGradient>
      </defs>
      <rect
        width="120"
        height="120"
        rx="28"
        fill={variant === 'primary' ? '#430DFF' : `url(#av-grad-${id})`}
      />
      <path
        d="M27 89C25 89 23.5 87.5 23.5 85.5V43C23.5 34.5 29.8 29 37.8 29C45.4 29 50.6 33.8 53.2 42.2L62.5 72.5C63.6 76 66.8 76.2 68.2 72.8L78.2 46.8C80.5 40.8 76.5 34.8 70.6 34.8H66.5C64.6 34.8 63 33.2 63 31.3C63 29.4 64.6 27.8 66.5 27.8H86.8C93.5 27.8 97.6 34.2 94.8 41.2L77.5 84.8C74.7 91.8 68.2 95.5 61.2 95.5C53.6 95.5 48.2 90.8 45.8 82.8L37.4 55.2C36.4 51.8 33.5 52.2 33.5 55.8V85.5C33.5 87.5 31.8 89 29.8 89H27Z"
        fill="#FFFFFF"
      />
    </svg>
  );
};

interface LogoProps {
  dark?: boolean;
  showTagline?: boolean;
}

export const AvenoreLogo: React.FC<LogoProps> = ({ dark = false, showTagline = true }) => (
  <div className="inline-flex items-center gap-3 select-none" dir="ltr">
    <AvenoreMark className="w-10 h-10 shrink-0 shadow-sm rounded-[10px]" variant={dark ? 'white' : 'gradient'} />
    <div className="flex flex-col leading-none">
      <div className="flex items-baseline gap-1">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            dark ? 'text-white' : 'text-[#140836]'
          }`}
        >
          AVENORE
        </span>
        <span className={`font-display text-[11px] font-bold tracking-[0.16em] ${dark ? 'text-[#00F6FF]' : 'text-[#430DFF]'}`}>
          AGENCY
        </span>
      </div>
      {showTagline && (
        <span
          className={`font-mono-label text-[9px] tracking-[0.18em] uppercase mt-1 ${
            dark ? 'text-white/55' : 'text-[#0B0B14]/55'
          }`}
        >
          SMOOTH LIKE WATER.
        </span>
      )}
    </div>
  </div>
);

export const FluidPattern: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#430DFF',
}) => (
  <svg
    viewBox="0 0 600 600"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M84 112C132 48 232 46 266 112C298 174 220 226 172 204C128 184 42 168 84 112Z"
      fill={color}
      fillOpacity="0.9"
    />
    <path
      d="M332 62C414 26 520 76 534 162C548 248 456 306 394 252C344 208 264 92 332 62Z"
      fill={color}
      fillOpacity="0.85"
    />
    <path
      d="M52 292C110 230 226 248 264 318C302 388 378 364 416 312C454 260 548 286 544 374C540 462 444 522 362 482C280 442 268 380 198 416C128 452 48 414 36 356C30 326 36 308 52 292Z"
      fill={color}
      fillOpacity="0.92"
    />
    <path
      d="M114 494C178 462 248 486 276 536C296 572 248 594 184 584C120 574 64 518 114 494Z"
      fill={color}
      fillOpacity="0.8"
    />
    <circle cx="486" cy="492" r="46" fill={color} fillOpacity="0.75" />
  </svg>
);
