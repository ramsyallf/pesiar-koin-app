'use client';

import React from 'react';

type ButtonVariant = 'orange' | 'green' | 'yellow' | 'blue' | 'coral' | 'white' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface TactileButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  orange:
    'bg-[#FF8A24] hover:bg-[#F27C16] text-white border-[#D96809] border-b-[#D96809]',
  green:
    'bg-[#58CC7A] hover:bg-[#49BD6C] text-white border-[#36A658] border-b-[#36A658]',
  yellow:
    'bg-[#FFD65A] hover:bg-[#F5C842] text-[#263238] border-[#E0AE1B] border-b-[#E0AE1B]',
  blue:
    'bg-[#1CB0F6] hover:bg-[#12A2E6] text-white border-[#1189C4] border-b-[#1189C4]',
  coral:
    'bg-[#FF5E5B] hover:bg-[#EE4F4C] text-white border-[#D63B38] border-b-[#D63B38]',
  white:
    'bg-white hover:bg-[#FFF9EF] text-[#263238] border-[#EFE3CE] border-b-[#DEC9A8]',
  ghost:
    'bg-transparent hover:bg-[#FFF0DC]/60 text-[#263238] border-transparent border-b-transparent shadow-none',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-xl border-2 border-b-[3px]',
  md: 'px-5 py-2.5 text-sm rounded-2xl border-2 border-b-4',
  lg: 'px-6 py-3.5 text-base rounded-2xl border-2 border-b-[5px]',
};

export const TactileButton: React.FC<TactileButtonProps> = ({
  variant = 'orange',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled,
  children,
  ...props
}) => {
  const isGhost = variant === 'ghost';

  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-numeral font-extrabold tracking-wide cursor-pointer select-none transition-[transform,background-color,border-color,opacity] duration-150 ease-out active:translate-y-[2px] ${
        isGhost ? '' : 'active:border-b-2'
      } disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0 ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
