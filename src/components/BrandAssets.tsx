import React from 'react';
import { useSiteContent } from '../context/SiteContentContext';

interface MarkProps {
  className?: string;
  variant?: 'gradient' | 'white' | 'primary';
}

export const AvenoreMark: React.FC<MarkProps> = ({
  className = 'w-11 h-11',
  variant = 'gradient',
}) => {
  const { content } = useSiteContent();
  if (variant === 'white') {
    return (
      <div
        className={`${className} rounded-[24%] bg-white p-[10%] flex items-center justify-center shadow-sm overflow-hidden`}
      >
        <img
          src={content.branding.iconMark}
          alt="Avenore Mark"
          className="w-full h-full object-contain rounded-[18%]"
        />
      </div>
    );
  }

  return (
    <img
      src={content.branding.iconMark}
      alt="Avenore Mark"
      className={`${className} object-contain select-none`}
    />
  );
};

interface LogoProps {
  dark?: boolean;
  className?: string;
}

export const AvenoreLogo: React.FC<LogoProps> = ({ dark = false, className = 'h-10 sm:h-11' }) => {
  const { content } = useSiteContent();
  return (
    <img
      src={dark ? content.branding.whiteLogo : content.branding.primaryLogo}
      alt="Avenore Agency — Smooth Like Water"
      className={`${className} w-auto object-contain select-none`}
    />
  );
};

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
