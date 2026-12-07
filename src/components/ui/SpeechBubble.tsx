import React from 'react';

interface SpeechBubbleProps {
  tail?: 'left' | 'bottom' | 'none';
  tone?: 'white' | 'orange' | 'blue' | 'green';
  className?: string;
  children: React.ReactNode;
}

const TONES = {
  white: 'bg-white border-[#EFE3CE] text-[#263238]',
  orange: 'bg-[#FFF0DC] border-[#FFCA8C] text-[#263238]',
  blue: 'bg-[#DFF3FF] border-[#9AD8FA] text-[#114F73]',
  green: 'bg-[#E3F9EA] border-[#9EE3B4] text-[#1F5E34]',
};

const TAIL_BG = {
  white: 'bg-white border-[#EFE3CE]',
  orange: 'bg-[#FFF0DC] border-[#FFCA8C]',
  blue: 'bg-[#DFF3FF] border-[#9AD8FA]',
  green: 'bg-[#E3F9EA] border-[#9EE3B4]',
};

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  tail = 'left',
  tone = 'white',
  className = '',
  children,
}) => {
  return (
    <div
      className={`relative rounded-2xl border-2 border-b-4 px-4 py-3 text-sm sm:text-base font-semibold leading-relaxed ${TONES[tone]} ${className}`}
    >
      {tail === 'left' && (
        <span
          aria-hidden="true"
          className={`hidden sm:block absolute -left-[9px] top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 border-l-2 border-b-2 ${TAIL_BG[tone]}`}
        />
      )}
      {tail === 'bottom' && (
        <span
          aria-hidden="true"
          className={`absolute left-7 -bottom-[9px] w-4 h-4 rotate-45 border-r-2 border-b-2 ${TAIL_BG[tone]}`}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
