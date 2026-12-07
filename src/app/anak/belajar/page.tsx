'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Lock, Play, Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ALL_LESSONS, LEARNING_MODULES, getLessonStatus } from '@/data/curriculum';
import { ChildShell } from '@/components/layout/ChildShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';
import { KakPesiarMascot } from '@/components/mascots/KakPesiarMascot';
import { SpeechBubble } from '@/components/ui/SpeechBubble';

const MODULE_COLORS = {
  orange: {
    banner: 'bg-[#FF8A24] border-[#D96809] text-white',
    nodeActive: 'bg-[#FF8A24] border-[#D96809] text-white',
  },
  green: {
    banner: 'bg-[#58CC7A] border-[#36A658] text-white',
    nodeActive: 'bg-[#58CC7A] border-[#36A658] text-white',
  },
  blue: {
    banner: 'bg-[#1CB0F6] border-[#1189C4] text-white',
    nodeActive: 'bg-[#1CB0F6] border-[#1189C4] text-white',
  },
  yellow: {
    banner: 'bg-[#FFD65A] border-[#E0AE1B] text-[#263238]',
    nodeActive: 'bg-[#FFD65A] border-[#E0AE1B] text-[#263238]',
  },
  coral: {
    banner: 'bg-[#FF5E5B] border-[#D63B38] text-white',
    nodeActive: 'bg-[#FF5E5B] border-[#D63B38] text-white',
  },
};

// S-curve horizontal offset pattern for playful stepping-stone learning journey
const OFFSET_CLASSES = ['translate-x-0', 'sm:translate-x-10', 'sm:-translate-x-10'];

export default function LearningPathPage() {
  const { state } = useApp();
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const completedCount = state.child.completedLessonIds.length;
  const totalCount = ALL_LESSONS.length;
  const overallPct = Math.round((completedCount / totalCount) * 100);

  return (
    <ChildShell>
      <div className="space-y-6">
        {/* Top Progress Header */}
        <TactileCard tone="cream">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <KakPesiarMascot size={82} mood="happy" />
            <div className="flex-1 w-full space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="font-display text-2xl font-bold text-[#263238]">
                  Jalur Belajar Pesiar KOIN
                </h1>
                <span className="px-3 py-1 rounded-full bg-white border-2 border-[#EFE3CE] text-xs font-numeral font-black text-[#FF8A24]">
                  {completedCount}/{totalCount} Pelajaran Selesai
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#5A6B75]">
                Ikuti langkah demi langkah untuk menaklukkan 7 modul literasi keuangan!
              </p>
              <GlossyProgressBar percent={overallPct} color="green" height="md" />
            </div>
          </div>
        </TactileCard>

        {lockedNotice && (
          <div
            role="status"
            className="rounded-2xl bg-[#FFF9DB] border-2 border-[#FFD65A] px-4 py-3 text-xs sm:text-sm font-numeral font-bold text-[#7A5600] flex items-center justify-between gap-2"
          >
            <span>🔒 {lockedNotice}</span>
            <button
              type="button"
              onClick={() => setLockedNotice(null)}
              className="underline cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {/* 7 Vertically Connected Modules */}
        <div className="space-y-8">
          {LEARNING_MODULES.map((mod) => {
            const modDoneCount = mod.lessons.filter((l) =>
              state.child.completedLessonIds.includes(l.id),
            ).length;
            const modPct = Math.round((modDoneCount / mod.lessons.length) * 100);
            const palette = MODULE_COLORS[mod.color];

            return (
              <section key={mod.id} className="space-y-5">
                {/* Module Banner */}
                <div
                  className={`rounded-3xl border-2 border-b-[6px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${palette.banner}`}
                >
                  <div>
                    <div className="text-xs font-numeral font-black uppercase opacity-85">
                      Modul {mod.order} · {mod.badgeHint}
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold">{mod.title}</h2>
                    <p className="text-xs sm:text-sm opacity-90 mt-1 max-w-2xl font-medium">
                      {mod.description}
                    </p>
                  </div>
                  <div className="bg-black/15 rounded-2xl px-4 py-2 text-center shrink-0">
                    <div className="font-numeral text-lg font-black">{modPct}%</div>
                    <div className="text-[11px] font-bold opacity-90">
                      {modDoneCount}/{mod.lessons.length} Selesai
                    </div>
                  </div>
                </div>

                {/* Vertical Stepping-Stone Nodes */}
                <div className="relative flex flex-col items-center py-2 space-y-6">
                  {/* Connecting vertical spine line */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 bottom-6 w-1.5 rounded-full bg-[#EFE3CE]"
                  />

                  {mod.lessons.map((lesson, idx) => {
                    const status = getLessonStatus(lesson.id, state.child.completedLessonIds);
                    const offset = OFFSET_CLASSES[idx % OFFSET_CLASSES.length];

                    const isCompleted = status === 'completed';
                    const isCurrent = status === 'current';
                    const isAvailable = status === 'available';
                    const isLocked = status === 'locked';

                    const nodeCircle = (
                      <div
                        className={`relative z-10 flex flex-col items-center gap-2 transition-transform ${offset}`}
                      >
                        {isCurrent && (
                          <SpeechBubble
                            tail="bottom"
                            tone="orange"
                            className="!py-1 !px-3 !text-xs font-numeral font-black animate-float-slow"
                          >
                            MULAI DI SINI!
                          </SpeechBubble>
                        )}

                        <div
                          className={`w-20 h-20 rounded-full border-4 border-b-[8px] flex items-center justify-center relative transition-transform ${
                            isCompleted
                              ? 'bg-[#58CC7A] border-[#36A658] text-white'
                              : isCurrent
                              ? 'bg-[#FF8A24] border-[#D96809] text-white animate-pulse-ring'
                              : isAvailable
                              ? 'bg-[#1CB0F6] border-[#1189C4] text-white'
                              : 'bg-[#EDE6D8] border-[#D4C7AE] text-[#8E8370]'
                          }`}
                        >
                          {/* Top specular shine */}
                          <span
                            aria-hidden="true"
                            className="absolute top-1.5 left-5 right-5 h-2 rounded-full bg-white/30"
                          />
                          {isCompleted ? (
                            <Check className="w-9 h-9 stroke-[3]" />
                          ) : isCurrent || isAvailable ? (
                            <Play className="w-8 h-8 fill-current ml-1" />
                          ) : (
                            <Lock className="w-7 h-7" />
                          )}

                          {isCompleted && (
                            <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#FFD65A] border-2 border-[#E0AE1B] flex items-center justify-center">
                              <Star className="w-4 h-4 text-[#8A6100] fill-[#8A6100]" />
                            </span>
                          )}
                        </div>

                        <div className="bg-white border-2 border-[#EFE3CE] rounded-2xl px-4 py-2 text-center max-w-[240px] shadow-xs">
                          <div className="font-display font-bold text-sm text-[#263238]">
                            {lesson.title}
                          </div>
                          <div className="text-[11px] font-bold text-[#5A6B75] mt-0.5">
                            {isCompleted
                              ? 'Selesai (Ulangi Latihan)'
                              : isCurrent
                              ? `Tersedia · +${lesson.xpReward} XP`
                              : isAvailable
                              ? `Terbuka · +${lesson.xpReward} XP`
                              : 'Selesaikan pelajaran sebelumnya'}
                          </div>
                        </div>
                      </div>
                    );

                    if (isLocked) {
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() =>
                            setLockedNotice(
                              `Selesaikan pelajaran sebelum "${lesson.title}" untuk membuka tahap ini!`,
                            )
                          }
                          className="cursor-not-allowed focus:outline-none"
                        >
                          {nodeCircle}
                        </button>
                      );
                    }

                    return (
                      <Link key={lesson.id} href={`/anak/belajar/${lesson.id}`} className="block">
                        {nodeCircle}
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </ChildShell>
  );
}
