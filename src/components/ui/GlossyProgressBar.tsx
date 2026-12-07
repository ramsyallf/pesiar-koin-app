import React from 'react';

interface GlossyProgressBarProps {
  percent: number;
  color?: 'green' | 'orange' | 'yellow' | 'blue' | 'coral';
  height?: 'sm' | 'md' | 'lg';
  trackClassName?: string;
  label?: string;
}

const BAR_COLORS = {
  green: 'bg-[#58CC7A]',
  orange: 'bg-[#FF8A24]',
  yellow: 'bg-[#FFD65A]',
  blue: 'bg-[#1CB0F6]',
  coral: 'bg-[#FF5E5B]',
};

const HEIGHT_CLASSES = {
  sm: 'h-2.5',
  md: 'h-4',
  lg: 'h-5',
};

export const GlossyProgressBar: React.FC<GlossyProgressBarProps> = ({
  percent,
  color = 'green',
  height = 'md',
  trackClassName = 'bg-[#EFE3CE]/70',
  label,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));

  return (
    <div
      className={`w-full rounded-full overflow-hidden relative ${HEIGHT_CLASSES[height]} ${trackClassName}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'Progres'}
    >
      <div
        className={`h-full rounded-full relative transition-[width] duration-300 ease-out ${BAR_COLORS[color]}`}
        style={{ width: `${clamped}%` }}
      >
        {clamped > 6 && (
          <div className="absolute top-[22%] left-2 right-2 h-[28%] rounded-full bg-white/35 pointer-events-none" />
        )}
      </div>
    </div>
  );
};
