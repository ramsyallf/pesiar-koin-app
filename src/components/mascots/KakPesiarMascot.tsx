'use client';

import React from 'react';
import { MascotMood } from '@/types';

interface KakPesiarMascotProps {
  size?: number;
  mood?: MascotMood;
  className?: string;
  animate?: boolean;
}

export const KakPesiarMascot: React.FC<KakPesiarMascotProps> = ({
  size = 118,
  mood = 'happy',
  className = '',
  animate = true,
}) => {
  const isExcited = mood === 'excited' || mood === 'celebrating';
  const isThinking = mood === 'thinking';

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${
        animate ? 'animate-float-slow' : ''
      } ${className}`}
      style={{ width: size, height: Math.round(size * 1.24) }}
      role="img"
      aria-label="Maskot Kak Pesiar"
    >
      <svg viewBox="0 0 240 300" width="100%" height="100%" className="overflow-visible">
        <ellipse cx="115" cy="285" rx="54" ry="8.5" fill="rgba(38, 50, 56, 0.12)" />

        {/* Legs */}
        <rect x="86" y="198" width="18" height="62" rx="9" fill="#D4896A" />
        <rect x="122" y="198" width="18" height="62" rx="9" fill="#D4896A" />

        {/* Sneakers */}
        <path d="M 78 256 Q 94 252 108 264 L 108 276 L 78 276 Z" fill="#263238" />
        <rect x="78" y="271" width="32" height="6" rx="3" fill="#FFFFFF" />
        <path d="M 118 264 Q 132 252 150 256 L 150 276 L 118 276 Z" fill="#263238" />
        <rect x="116" y="271" width="34" height="6" rx="3" fill="#FFFFFF" />

        {/* Shorts */}
        <path
          d="M 78 164 L 148 164 L 154 214 L 118 214 L 113 190 L 108 214 L 72 214 Z"
          fill="#1CB0F6"
          stroke="#1189C4"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Shirt */}
        <path
          d="M 76 104 Q 113 96 150 104 L 154 166 Q 113 172 72 166 Z"
          fill="#FFD65A"
          stroke="#E0AE1B"
          strokeWidth="2.5"
        />

        {/* Pesiar KOIN orange scarf/badge accent */}
        <path d="M 96 102 Q 113 114 130 102 L 122 122 L 113 116 L 104 122 Z" fill="#FF8A24" />

        {/* Left Arm holding learning tablet */}
        <path d="M 76 112 Q 46 135 66 158" fill="none" stroke="#D4896A" strokeWidth="14" strokeLinecap="round" />
        <g transform="translate(44, 150) rotate(-14)">
          <rect x="0" y="0" width="46" height="58" rx="10" fill="#1CB0F6" stroke="#1189C4" strokeWidth="2.5" />
          <rect x="7" y="8" width="32" height="14" rx="5" fill="#DFF3FF" />
          <circle cx="15" cy="34" r="4.5" fill="#FFD65A" />
          <circle cx="31" cy="34" r="4.5" fill="#FFD65A" />
          <circle cx="15" cy="46" r="4.5" fill="#FFFFFF" />
          <circle cx="31" cy="46" r="4.5" fill="#58CC7A" />
        </g>

        {/* Right Waving Arm */}
        <g transform={isExcited ? 'translate(148, 110) rotate(-12)' : 'translate(148, 114)'}>
          <path d="M 0 0 Q 28 -18 36 -46" fill="none" stroke="#D4896A" strokeWidth="14" strokeLinecap="round" />
          <circle cx="38" cy="-50" r="9.5" fill="#D4896A" />
        </g>

        {/* Floating Star */}
        <g transform="translate(194, 114)">
          <path
            d="M 0 -22 L 6.5 -7.5 L 22 -5.5 L 10 5.5 L 13.5 21 L 0 13 L -13.5 21 L -10 5.5 L -22 -5.5 L -6.5 -7.5 Z"
            fill="#FFD65A"
            stroke="#FF8A24"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Head */}
        <rect x="104" y="84" width="18" height="22" rx="8" fill="#D4896A" />
        <ellipse cx="113" cy="64" rx="28" ry="31" fill="#D4896A" />

        {/* Hair */}
        <path
          d="M 84 56 Q 82 26 114 24 Q 144 26 142 56 Q 134 40 113 42 Q 92 40 84 56 Z"
          fill="#2B428A"
        />

        {/* Eyes & Smile */}
        {isExcited ? (
          <>
            <path d="M 98 63 Q 103 57 108 63" stroke="#263238" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <path d="M 119 63 Q 124 57 129 63" stroke="#263238" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <g transform="translate(103, 62)">
              <circle cx="0" cy="0" r="4.2" fill="#263238" />
              <circle cx="1.2" cy="-1.2" r="1.4" fill="#FFFFFF" />
            </g>
            <g transform="translate(124, 62)">
              <circle cx="0" cy="0" r="4.2" fill="#263238" />
              <circle cx="1.2" cy="-1.2" r="1.4" fill="#FFFFFF" />
            </g>
          </>
        )}

        {isThinking ? (
          <path d="M 105 76 Q 114 73 122 77" stroke="#8A422B" strokeWidth="3" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M 103 75 Q 113 84 124 75" stroke="#8A422B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
};
