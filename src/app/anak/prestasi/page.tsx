'use client';

import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Flame,
  Lock,
  PiggyBank,
  ShieldCheck,
  Store,
  Trophy,
  Wallet,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ALL_LESSONS } from '@/data/curriculum';
import { LEADERBOARD_PEERS } from '@/data/initialState';
import { computeFinancialSummary, formatDateID, formatRupiah, getLevelInfo } from '@/lib/format';
import { Badge } from '@/types';
import { ChildShell } from '@/components/layout/ChildShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';
import { SiKoinMascot } from '@/components/mascots/SiKoinMascot';

function BadgeIcon({ name, className }: { name: Badge['iconName']; className?: string }) {
  switch (name) {
    case 'piggy':
      return <PiggyBank className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'store':
      return <Store className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'compass':
      return <Compass className={className} />;
  }
}

export default function ChildAchievementsPage() {
  const { state } = useApp();
  const levelInfo = getLevelInfo(state.child.xp);
  const finance = computeFinancialSummary(state.transactions);
  const completedCount = state.child.completedLessonIds.length;
  const learningPct = Math.round((completedCount / ALL_LESSONS.length) * 100);
  const unlockedCount = state.badges.filter((b) => b.unlocked).length;

  const leaderboard = [
    ...LEADERBOARD_PEERS.map((p) => ({ ...p, xp: p.baseXp, isMe: false })),
    {
      id: state.child.id,
      name: `${state.child.name} (Kamu)`,
      avatar: state.child.avatarEmoji,
      xp: state.child.xp,
      streak: state.child.streakDays,
      isMe: true,
    },
  ].sort((a, b) => b.xp - a.xp);

  const savingShare =
    finance.totalIncome > 0
      ? Math.min(100, Math.round((finance.totalSavings / finance.totalIncome) * 100))
      : 0;

  return (
    <ChildShell>
      <div className="space-y-6">
        {/* Top Progress Banner */}
        <TactileCard tone="orange">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-2 flex-1 w-full">
              <div className="text-[11px] font-numeral font-black uppercase text-[#B85605]">
                Rapor Petualang Keuangan
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
                Prestasi &amp; Perkembangan Saya
              </h1>
              <p className="text-sm font-semibold text-[#5A6B75]">
                Level {levelInfo.level}: {levelInfo.title} · Butuh {levelInfo.xpToNext} XP lagi untuk
                naik level!
              </p>
              <GlossyProgressBar
                percent={levelInfo.progressPercent}
                color="yellow"
                height="md"
                trackClassName="bg-white/80"
              />
            </div>
            <SiKoinMascot size={92} mood="celebrating" />
          </div>
        </TactileCard>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <TactileCard tone="white">
            <div className="flex items-center gap-1.5 text-xs font-numeral font-black text-[#FF8A24]">
              <BookOpen className="w-4 h-4" />
              Pelajaran Selesai
            </div>
            <div className="font-numeral text-3xl font-black mt-1">
              {completedCount}/{ALL_LESSONS.length}
            </div>
            <div className="text-xs font-bold text-[#5A6B75]">{learningPct}% kurikulum tuntas</div>
          </TactileCard>

          <TactileCard tone="white">
            <div className="flex items-center gap-1.5 text-xs font-numeral font-black text-[#B85605]">
              <Zap className="w-4 h-4" />
              Total XP
            </div>
            <div className="font-numeral text-3xl font-black mt-1">{state.child.xp} XP</div>
            <div className="text-xs font-bold text-[#5A6B75]">Koin: {state.child.coins}</div>
          </TactileCard>

          <TactileCard tone="white">
            <div className="flex items-center gap-1.5 text-xs font-numeral font-black text-[#36A658]">
              <Award className="w-4 h-4" />
              Lencana Terbuka
            </div>
            <div className="font-numeral text-3xl font-black mt-1">
              {unlockedCount}/{state.badges.length}
            </div>
            <div className="text-xs font-bold text-[#5A6B75]">Terus selesaikan lab!</div>
          </TactileCard>

          <TactileCard tone="white">
            <div className="flex items-center gap-1.5 text-xs font-numeral font-black text-[#1189C4]">
              <PiggyBank className="w-4 h-4" />
              Rasio Menabung
            </div>
            <div className="font-numeral text-3xl font-black mt-1">{savingShare}%</div>
            <div className="text-xs font-bold text-[#5A6B75]">
              Dari pemasukan {formatRupiah(finance.totalIncome)}
            </div>
          </TactileCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Badges Collection */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#263238]">
              Koleksi Lencana Petualangan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {state.badges.map((badge) => (
                <TactileCard
                  key={badge.id}
                  tone={badge.unlocked ? badge.color : 'white'}
                  className={!badge.unlocked ? 'opacity-75' : ''}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border-2 ${
                        badge.unlocked
                          ? 'bg-white border-black/10 text-[#FF8A24]'
                          : 'bg-[#F5EFE4] border-[#E0D4BE] text-[#8E8370]'
                      }`}
                    >
                      {badge.unlocked ? (
                        <BadgeIcon name={badge.iconName} className="w-6 h-6" />
                      ) : (
                        <Lock className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-base text-[#263238]">
                        {badge.title}
                      </div>
                      <p className="text-xs font-medium text-[#5A6B75] mt-0.5 leading-relaxed">
                        {badge.description}
                      </p>
                      <div className="text-[11px] font-numeral font-black mt-2">
                        {badge.unlocked
                          ? `✓ Diraih ${badge.unlockedAt ? formatDateID(badge.unlockedAt) : ''}`
                          : `🔒 Cara buka: ${badge.unlockHint}`}
                      </div>
                    </div>
                  </div>
                </TactileCard>
              ))}
            </div>
          </div>

          {/* Right: Financial Habits + Leaderboard */}
          <div className="lg:col-span-5 space-y-6">
            <TactileCard tone="green">
              <h2 className="font-display text-lg font-bold text-[#1F5E34] mb-2">
                Ringkasan Kebiasaan Finansialmu
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#263238]">
                <li>
                  • Menabung total <span className="font-black">{formatRupiah(finance.totalSavings)}</span>{' '}
                  ({savingShare}% dari seluruh pemasukan).
                </li>
                <li>
                  • Pengeluaran kebutuhan:{' '}
                  <span className="font-black">{formatRupiah(finance.needsExpense)}</span> vs
                  keinginan: <span className="font-black">{formatRupiah(finance.wantsExpense)}</span>.
                </li>
                <li>
                  • Tantangan Lab diselesaikan:{' '}
                  <span className="font-black">
                    {state.entrepreneurHistory.length +
                      state.impulseHistory.length +
                      state.dilemmaHistory.length}{' '}
                    simulasi
                  </span>
                  .
                </li>
              </ul>
            </TactileCard>

            <TactileCard tone="white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#FF8A24]" />
                  <h2 className="font-display text-lg font-bold text-[#263238]">
                    Papan Skor Mingguan
                  </h2>
                </div>
                <span className="text-[11px] font-numeral font-black text-[#5A6B75]">
                  Liga Perunggu
                </span>
              </div>
              <div className="space-y-2">
                {leaderboard.map((row, idx) => (
                  <div
                    key={row.id}
                    className={`p-3 rounded-2xl border-2 flex items-center justify-between gap-2 ${
                      row.isMe
                        ? 'bg-[#FFF0DC] border-[#FF8A24]'
                        : 'bg-[#FFF9EF] border-[#EFE3CE]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 text-center font-numeral font-black text-sm text-[#5A6B75]">
                        #{idx + 1}
                      </span>
                      <span className="text-xl">{row.avatar}</span>
                      <div>
                        <div className="font-numeral font-black text-sm text-[#263238]">
                          {row.name}
                        </div>
                        <div className="text-[11px] font-bold text-[#5A6B75]">
                          🔥 {row.streak} hari streak
                        </div>
                      </div>
                    </div>
                    <span className="font-numeral font-black text-sm text-[#B85605]">
                      {row.xp} XP
                    </span>
                  </div>
                ))}
              </div>
            </TactileCard>
          </div>
        </div>
      </div>
    </ChildShell>
  );
}
