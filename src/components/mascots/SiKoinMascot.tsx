'use client';

import React, { useId } from 'react';
import { MascotMood } from '@/types';

interface SiKoinMascotProps {
  size?: number;
  mood?: MascotMood;
  className?: string;
  animate?: boolean;
}

export const SiKoinMascot: React.FC<SiKoinMascotProps> = ({
  size = 110,
  mood = 'happy',
  className = '',
  animate = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const clipId = `si-koin-clip-${uid}`;
  const isExcited = mood === 'excited' || mood === 'celebrating';
  const isThinking = mood === 'thinking';

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${
        animate ? 'animate-float-slow' : ''
      } ${className}`}
      style={{ width: size, height: Math.round(size * 1.1) }}
      role="img"
      aria-label="Maskot Si Koin"
    >
      <svg viewBox="0 0 220 245" width="100%" height="100%" className="overflow-visible">
        <defs>
          <clipPath id={clipId}>
            <ellipse cx="106" cy="126" rx="68" ry="74" />
          </clipPath>
        </defs>

        <ellipse cx="106" cy="233" rx="54" ry="8.5" fill="rgba(38, 50, 56, 0.12)" />

        {/* Legs & Shoes */}
        <path d="M 85 190 L 82 216" stroke="#D96809" strokeWidth="11" strokeLinecap="round" />
        <path d="M 127 190 L 130 216" stroke="#D96809" strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="75" cy="222" rx="18" ry="9.5" fill="#FF8A24" stroke="#B85605" strokeWidth="2.5" />
        <ellipse cx="136" cy="222" rx="18" ry="9.5" fill="#FF8A24" stroke="#B85605" strokeWidth="2.5" />

        {/* Left Arm */}
        <path
          d={isThinking ? 'M 42 134 Q 24 114 48 98' : 'M 42 134 Q 20 148 34 166'}
          fill="none"
          stroke="#D96809"
          strokeWidth="11"
          strokeLinecap="round"
        />

        {/* Right Waving Arm */}
        <g transform={isExcited ? 'translate(166, 122) rotate(-14)' : 'translate(166, 128)'}>
          <path d="M 0 0 Q 26 -18 22 -48" fill="none" stroke="#D96809" strokeWidth="11" strokeLinecap="round" />
          <circle cx="22" cy="-54" r="12" fill="#FFFFFF" stroke="#D99B00" strokeWidth="2.5" />
          <path d="M 20 -63 L 20 -73" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* 3D Coin Rim */}
        <ellipse cx="97" cy="126" rx="71" ry="77" fill="#E09400" />
        {/* Main Coin Face */}
        <ellipse cx="106" cy="126" rx="68" ry="74" fill="#FFD65A" stroke="#D99B00" strokeWidth="3.5" />
        <ellipse cx="106" cy="126" rx="54" ry="60" fill="none" stroke="#FFF2A8" strokeWidth="4" opacity="0.75" />

        {/* Glint Stripe */}
        <g clipPath={`url(#${clipId})`} opacity="0.36">
          <rect
            x="64"
            y="38"
            width="24"
            height="190"
            fill="#FFFFFF"
            transform="rotate(24 106 126)"
          />
        </g>

        {/* Crown */}
        <g transform="translate(106, 52) rotate(-7)">
          <path
            d="M -34 6 L -40 -22 L -16 -6 L 0 -30 L 16 -6 L 40 -22 L 34 6 Z"
            fill="#FFE047"
            stroke="#D99B00"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="-40" cy="-24" r="4.5" fill="#FF8A24" />
          <circle cx="0" cy="-32" r="5" fill="#FF8A24" />
          <circle cx="40" cy="-24" r="4.5" fill="#FF8A24" />
        </g>

        {/* Expressive Eyes */}
        {isExcited ? (
          <>
            <path d="M 78 111 Q 88 97 98 111" stroke="#263238" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M 114 111 Q 124 97 134 111" stroke="#263238" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <g transform="translate(88, 108)">
              <ellipse cx="0" cy="0" rx="10" ry="12.5" fill="#FFFFFF" />
              <circle cx="2" cy="1" r="6" fill="#263238" />
              <circle cx="4" cy="-2" r="2.3" fill="#FFFFFF" />
            </g>
            <g transform="translate(124, 108)">
              <ellipse cx="0" cy="0" rx="10" ry="12.5" fill="#FFFFFF" />
              <circle cx="2" cy="1" r="6" fill="#263238" />
              <circle cx="4" cy="-2" r="2.3" fill="#FFFFFF" />
            </g>
          </>
        )}

        {/* Cheeks */}
        <ellipse cx="72" cy="124" rx="7" ry="4" fill="#FF8A24" opacity="0.38" />
        <ellipse cx="140" cy="124" rx="7" ry="4" fill="#FF8A24" opacity="0.38" />

        {/* Mouth */}
        {isThinking ? (
          <path d="M 96 136 Q 108 133 118 138" stroke="#8C4A00" strokeWidth="3.8" fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <path d="M 86 130 Q 106 155 126 128 Q 106 136 86 130 Z" fill="#9F3D23" />
            <path d="M 97 143 Q 106 139 115 143 Q 106 149 97 143 Z" fill="#FF7B7B" />
          </g>
        )}

        {/* Celebration sparkles */}
        {isExcited && (
          <>
            <path
              d="M 18 76 L 22 86 L 32 90 L 22 94 L 18 104 L 14 94 L 4 90 L 14 86 Z"
              fill="#58CC7A"
            />
            <path
              d="M 196 52 L 199 60 L 207 63 L 199 66 L 196 74 L 193 66 L 185 63 L 193 60 Z"
              fill="#FF8A24"
            />
          </>
        )}
      </svg>
    </div>
  );
};
