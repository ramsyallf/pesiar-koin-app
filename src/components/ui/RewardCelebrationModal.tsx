'use client';

import React from 'react';
import { Award, Coins, Sparkles, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Modal } from './Modal';
import { TactileButton } from './TactileButton';
import { SiKoinMascot } from '@/components/mascots/SiKoinMascot';

const CONFETTI_PIECES = [
  { left: '8%', delay: '0s', color: '#FF8A24', size: 10 },
  { left: '16%', delay: '0.18s', color: '#FFD65A', size: 12 },
  { left: '25%', delay: '0.08s', color: '#58CC7A', size: 9 },
  { left: '36%', delay: '0.25s', color: '#1CB0F6', size: 11 },
  { left: '48%', delay: '0.12s', color: '#FF5E5B', size: 10 },
  { left: '58%', delay: '0.28s', color: '#FFD65A', size: 12 },
  { left: '70%', delay: '0.05s', color: '#58CC7A', size: 9 },
  { left: '82%', delay: '0.2s', color: '#FF8A24', size: 11 },
  { left: '91%', delay: '0.1s', color: '#1CB0F6', size: 10 },
];

export const RewardCelebrationModal: React.FC = () => {
  const { celebration, dismissCelebration } = useApp();

  return (
    <Modal open={Boolean(celebration)} onClose={dismissCelebration} maxWidthClass="max-w-md">
      {celebration && (
        <div className="relative overflow-hidden text-center pt-2 pb-1">
          {/* Decorative CSS confetti */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden" aria-hidden="true">
            {CONFETTI_PIECES.map((piece, idx) => (
              <span
                key={idx}
                style={{
                  position: 'absolute',
                  left: piece.left,
                  top: -12,
                  width: piece.size,
                  height: piece.size,
                  borderRadius: idx % 2 === 0 ? '999px' : '3px',
                  backgroundColor: piece.color,
                  animation: `confettiFall 1.8s ease-out ${piece.delay} infinite`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF9DB] border-2 border-[#FFD65A] text-xs font-numeral font-extrabold text-[#8A6100] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8A24]" />
              REWARD PETUALANG
            </div>

            <SiKoinMascot size={104} mood="celebrating" />

            <h3 className="font-display text-2xl font-bold text-[#263238] mt-2">
              {celebration.title}
            </h3>
            <p className="text-sm text-[#5A6B75] font-medium mt-1 max-w-sm">
              {celebration.subtitle}
            </p>

            {/* XP & Koin pills */}
            <div className="grid grid-cols-2 gap-3 w-full mt-5">
              <div className="rounded-2xl bg-[#FFF0DC] border-2 border-[#FFD09B] p-3 flex items-center justify-center gap-2">
                <Zap className="w-5 h-5 text-[#FF8A24] fill-[#FF8A24]" />
                <div className="text-left">
                  <div className="text-[11px] font-bold uppercase text-[#A35208]">Bonus XP</div>
                  <div className="font-numeral text-lg font-black text-[#263238]">
                    +{celebration.xpEarned} XP
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-[#FFF9DB] border-2 border-[#FFE38E] p-3 flex items-center justify-center gap-2">
                <Coins className="w-5 h-5 text-[#E0AE1B]" />
                <div className="text-left">
                  <div className="text-[11px] font-bold uppercase text-[#8A6100]">Bonus Koin</div>
                  <div className="font-numeral text-lg font-black text-[#263238]">
                    +{celebration.coinsEarned} Koin
                  </div>
                </div>
              </div>
            </div>

            {celebration.bonusInfo && (
              <div className="w-full mt-3 rounded-2xl bg-[#E3F9EA] border-2 border-[#ACE8BF] px-4 py-2.5 text-sm font-numeral font-extrabold text-[#216E39]">
                {celebration.bonusInfo}
              </div>
            )}

            {celebration.unlockedBadgeTitle && (
              <div className="w-full mt-3 rounded-2xl bg-[#DFF3FF] border-2 border-[#A6DDFB] px-4 py-3 flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-[#1CB0F6] text-white flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#1189C4]">
                    Lencana Baru Terbuka!
                  </div>
                  <div className="font-numeral font-black text-sm text-[#263238]">
                    {celebration.unlockedBadgeTitle}
                  </div>
                </div>
              </div>
            )}

            <TactileButton
              variant="green"
              size="lg"
              fullWidth
              className="mt-5"
              onClick={dismissCelebration}
            >
              Mantap, Lanjutkan!
            </TactileButton>
          </div>
        </div>
      )}
    </Modal>
  );
};
