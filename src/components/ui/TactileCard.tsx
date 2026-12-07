import React from 'react';

type CardTone = 'white' | 'cream' | 'orange' | 'yellow' | 'green' | 'blue' | 'coral';

interface TactileCardProps {
  tone?: CardTone;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const TONE_MAP: Record<CardTone, string> = {
  white: 'bg-white border-[#EFE3CE] border-b-[#E2D0B2]',
  cream: 'bg-[#FFF4DF] border-[#F0DDBA] border-b-[#DFC79A]',
  orange: 'bg-[#FFF0DC] border-[#FFD09B] border-b-[#FFAD58]',
  yellow: 'bg-[#FFF9DB] border-[#FFE38E] border-b-[#ECC244]',
  green: 'bg-[#E3F9EA] border-[#ACE8BF] border-b-[#69CC88]',
  blue: 'bg-[#DFF3FF] border-[#A6DDFB] border-b-[#59BAF0]',
  coral: 'bg-[#FFE8E8] border-[#FFBABA] border-b-[#F37F7D]',
};

export const TactileCard: React.FC<TactileCardProps> = ({
  tone = 'white',
  interactive = false,
  className = '',
  children,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl md:rounded-3xl border-2 border-b-4 p-4 sm:p-5 text-[#263238] ${
        TONE_MAP[tone]
      } ${interactive ? 'tactile-hover cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
