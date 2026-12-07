'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Coins,
  Flame,
  Lock,
  Play,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ALL_LESSONS, LEARNING_MODULES, getLessonStatus } from '@/data/curriculum';
import { computeFinancialSummary, formatRupiah, getLevelInfo } from '@/lib/format';
import { ChildShell } from '@/components/layout/ChildShell';
import { KakPesiarMascot } from '@/components/mascots/KakPesiarMascot';
import { SiKoinMascot } from '@/components/mascots/SiKoinMascot';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';
import { SpeechBubble } from '@/components/ui/SpeechBubble';

export default function ChildHomePage() {
  const { state, claimDailyMission } = useApp();
  const levelInfo = getLevelInfo(state.child.xp);
  const finance = computeFinancialSummary(state.transactions);
  const completedCount = state.child.completedLessonIds.length;
  const totalLessons = ALL_LESSONS.length;
  const unlockedBadges = state.badges.filter((b) => b.unlocked);

  const nextLesson =
    ALL_LESSONS.find((l) => !state.child.completedLessonIds.includes(l.id)) ?? ALL_LESSONS[0];
  const previewModule =
    LEARNING_MODULES.find((m) => m.id === nextLesson.moduleId) ?? LEARNING_MODULES[0];
  const primaryGoal = state.savingsGoals[0];
  const primaryGoalPct = primaryGoal
    ? Math.min(100, Math.round((primaryGoal.currentAmount / primaryGoal.targetAmount) * 100))
    : 0;

  return (
    <ChildShell>
      <div className="space-y-6">
        {/* A. Welcome Card */}
        <TactileCard tone="orange" className="overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex-1 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FFD09B] text-xs font-numeral font-black text-[#B85605]">
                <Sparkles className="w-3.5 h-3.5 text-[#FF8A24]" />
                LEVEL {levelInfo.level} · {levelInfo.title.toUpperCase()}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
                Halo, Petualang Keuangan!
              </h1>
              <SpeechBubble tail="none" tone="white" className="text-sm">
                &ldquo;Ayo lanjutkan perjalananmu bersama Kak Pesiar dan Si Koin! Pelajaran
                berikutnya: <span className="text-[#FF8A24]">{nextLesson.title}</span>.&rdquo;
              </SpeechBubble>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs font-numeral font-extrabold text-[#7A4100]">
                  <span>Progres ke Level {levelInfo.level + 1}</span>
                  <span>
                    {state.child.xp} / {levelInfo.nextLevelXp} XP
                  </span>
                </div>
                <GlossyProgressBar
                  percent={levelInfo.progressPercent}
                  color="yellow"
                  height="md"
                  trackClassName="bg-white/80"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link href={`/anak/belajar/${nextLesson.id}`}>
                  <TactileButton variant="green" size="md">
                    <Play className="w-4 h-4 fill-white" />
                    <span>Lanjutkan Belajar</span>
                  </TactileButton>
                </Link>
                <Link href="/anak/entrepreneur">
                  <TactileButton variant="white" size="md">
                    <Store className="w-4 h-4 text-[#FF8A24]" />
                    <span>Buka Mini Entrepreneur Lab</span>
                  </TactileButton>
                </Link>
              </div>
            </div>

            <div className="flex items-end gap-1 shrink-0">
              <KakPesiarMascot size={102} mood="happy" />
              <SiKoinMascot size={92} mood="excited" />
            </div>
          </div>
        </TactileCard>

        {/* Quick Lab Shortcuts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/anak/entrepreneur" className="block">
            <TactileCard tone="white" interactive className="h-full flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0DC] border-2 border-[#FF8A24] text-[#D96809] flex items-center justify-center shrink-0">
                <Store className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-base text-[#263238]">
                  Mini Entrepreneur
                </div>
                <div className="text-xs font-semibold text-[#5A6B75]">
                  Simulasi jualan Es Jeruk &amp; hitung laba
                </div>
              </div>
            </TactileCard>
          </Link>

          <Link href="/anak/impulse" className="block">
            <TactileCard tone="white" interactive className="h-full flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#E3F9EA] border-2 border-[#58CC7A] text-[#216E39] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-base text-[#263238]">
                  Impulse Control
                </div>
                <div className="text-xs font-semibold text-[#5A6B75]">
                  Latih kendali belanja &amp; fokus target
                </div>
              </div>
            </TactileCard>
          </Link>

          <Link href="/anak/dilemma" className="block">
            <TactileCard tone="white" interactive className="h-full flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#DFF3FF] border-2 border-[#1CB0F6] text-[#1189C4] flex items-center justify-center shrink-0">
                <Scale className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-base text-[#263238]">
                  Money Dilemma
                </div>
                <div className="text-xs font-semibold text-[#5A6B75]">
                  5 skenario pilihan uang sehari-hari
                </div>
              </div>
            </TactileCard>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* B. Daily Missions + C. Learning Path Preview */}
          <div className="lg:col-span-7 space-y-6">
            {/* Daily Mission */}
            <TactileCard tone="white">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#263238]">Misi Harian</h2>
                  <p className="text-xs font-semibold text-[#5A6B75]">
                    Selesaikan misi untuk meraih bonus XP dan Koin!
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FFF9DB] border-2 border-[#FFD65A] text-xs font-numeral font-black text-[#8A6100]">
                  {state.missions.filter((m) => m.claimed).length}/{state.missions.length} Diklaim
                </span>
              </div>

              <div className="space-y-3">
                {state.missions.map((mission) => {
                  const pct = Math.min(100, Math.round((mission.progress / mission.target) * 100));
                  const canClaim = mission.progress >= mission.target && !mission.claimed;
                  return (
                    <div
                      key={mission.id}
                      className={`p-3.5 rounded-2xl border-2 ${
                        mission.claimed
                          ? 'bg-[#E3F9EA]/60 border-[#ACE8BF]'
                          : canClaim
                          ? 'bg-[#FFF9DB] border-[#FFD65A]'
                          : 'bg-[#FFF9EF] border-[#EFE3CE]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="font-numeral font-extrabold text-sm text-[#263238]">
                            {mission.title}
                          </div>
                          <div className="text-xs text-[#5A6B75] mt-0.5">{mission.description}</div>
                        </div>
                        {mission.claimed ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#58CC7A] text-white text-xs font-numeral font-black shrink-0">
                            <Check className="w-3.5 h-3.5" />
                            Selesai
                          </span>
                        ) : canClaim ? (
                          <TactileButton
                            variant="green"
                            size="sm"
                            onClick={() => claimDailyMission(mission.id)}
                          >
                            Klaim +{mission.xpReward} XP
                          </TactileButton>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-white border border-[#EFE3CE] text-xs font-numeral font-black text-[#FF8A24] shrink-0">
                            +{mission.xpReward} XP
                          </span>
                        )}
                      </div>
                      <div className="mt-2.5 flex items-center gap-2.5">
                        <GlossyProgressBar
                          percent={pct}
                          color={mission.claimed || canClaim ? 'green' : 'orange'}
                          height="sm"
                        />
                        <span className="text-[11px] font-numeral font-black text-[#5A6B75] shrink-0">
                          {pct}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TactileCard>

            {/* Learning Path Preview */}
            <TactileCard tone="white">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-[11px] font-numeral font-black uppercase text-[#1189C4]">
                    Modul {previewModule.order} dari {LEARNING_MODULES.length}
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#263238]">
                    {previewModule.title}
                  </h2>
                </div>
                <Link
                  href="/anak/belajar"
                  className="inline-flex items-center gap-1 text-xs font-numeral font-black text-[#FF8A24] hover:underline"
                >
                  <span>Lihat Jalur Penuh</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {previewModule.lessons.map((lesson) => {
                  const status = getLessonStatus(lesson.id, state.child.completedLessonIds);
                  const isLocked = status === 'locked';
                  const isDone = status === 'completed';
                  const isCurrent = status === 'current';

                  const cardInner = (
                    <div
                      className={`p-3.5 rounded-2xl border-2 border-b-4 h-full flex flex-col justify-between gap-3 ${
                        isDone
                          ? 'bg-[#E3F9EA] border-[#58CC7A] border-b-[#36A658]'
                          : isCurrent
                          ? 'bg-[#FFF0DC] border-[#FF8A24] border-b-[#D96809]'
                          : isLocked
                          ? 'bg-[#F5EFE4] border-[#E0D4BE] border-b-[#CFC0A4] opacity-75'
                          : 'bg-[#DFF3FF] border-[#1CB0F6] border-b-[#1189C4]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-numeral font-black uppercase">
                          Pelajaran {lesson.order}
                        </span>
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-[#36A658]" />
                        ) : isLocked ? (
                          <Lock className="w-4 h-4 text-[#5A6B75]" />
                        ) : (
                          <Play className="w-4 h-4 text-[#FF8A24] fill-[#FF8A24]" />
                        )}
                      </div>
                      <div>
                        <div className="font-display font-bold text-sm leading-snug">
                          {lesson.title}
                        </div>
                        <div className="text-[11px] font-bold text-[#5A6B75] mt-1">
                          +{lesson.xpReward} XP · {lesson.durationLabel}
                        </div>
                      </div>
                    </div>
                  );

                  if (isLocked) {
                    return <div key={lesson.id}>{cardInner}</div>;
                  }
                  return (
                    <Link key={lesson.id} href={`/anak/belajar/${lesson.id}`} className="block">
                      {cardInner}
                    </Link>
                  );
                })}
              </div>
            </TactileCard>
          </div>

          {/* D. Achievement & Finance Preview */}
          <div className="lg:col-span-5 space-y-6">
            {/* Virtual Balance & Goal Summary */}
            <TactileCard tone="blue">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="font-display text-lg font-bold text-[#114F73]">
                  Dompet &amp; Targetmu
                </h2>
                <Link
                  href="/anak/keuangan"
                  className="text-xs font-numeral font-black text-[#1189C4] hover:underline"
                >
                  Kelola Keuangan →
                </Link>
              </div>
              <div className="rounded-2xl bg-white border-2 border-[#A6DDFB] p-4 mb-3">
                <div className="text-xs font-bold text-[#5A6B75]">Saldo Virtual Tersedia</div>
                <div className="font-numeral text-3xl font-black text-[#263238] mt-0.5">
                  {formatRupiah(finance.virtualBalance)}
                </div>
                <div className="text-xs font-semibold text-[#36A658] mt-1">
                  Total Tabungan: {formatRupiah(finance.totalSavings)}
                </div>
              </div>

              {primaryGoal && (
                <div className="rounded-2xl bg-white border-2 border-[#A6DDFB] p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 font-numeral font-black text-sm text-[#263238]">
                      <span>{primaryGoal.emoji}</span>
                      <span className="truncate">{primaryGoal.title}</span>
                    </div>
                    <span className="text-xs font-numeral font-black text-[#1189C4]">
                      {primaryGoalPct}%
                    </span>
                  </div>
                  <GlossyProgressBar percent={primaryGoalPct} color="green" height="md" />
                  <div className="flex justify-between text-[11px] font-bold text-[#5A6B75] mt-2">
                    <span>Terkumpul {formatRupiah(primaryGoal.currentAmount)}</span>
                    <span>Target {formatRupiah(primaryGoal.targetAmount)}</span>
                  </div>
                </div>
              )}
            </TactileCard>

            {/* Achievement Preview */}
            <TactileCard tone="white">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-display text-xl font-bold text-[#263238]">Prestasi Saya</h2>
                <Link
                  href="/anak/prestasi"
                  className="text-xs font-numeral font-black text-[#FF8A24] hover:underline"
                >
                  Detail Prestasi →
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-[#FFF0DC] border-2 border-[#FFD09B]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#B85605]">
                    <Zap className="w-4 h-4" />
                    Total XP
                  </div>
                  <div className="font-numeral text-2xl font-black text-[#263238] mt-0.5">
                    {state.child.xp}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-[#E3F9EA] border-2 border-[#ACE8BF]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F5E34]">
                    <Flame className="w-4 h-4 text-[#FF8A24]" />
                    Streak
                  </div>
                  <div className="font-numeral text-2xl font-black text-[#263238] mt-0.5">
                    {state.child.streakDays} Hari
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-[#DFF3FF] border-2 border-[#A6DDFB]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#114F73]">
                    <Target className="w-4 h-4" />
                    Pelajaran
                  </div>
                  <div className="font-numeral text-2xl font-black text-[#263238] mt-0.5">
                    {completedCount}/{totalLessons}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-[#FFF9DB] border-2 border-[#FFE38E]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#8A6100]">
                    <Coins className="w-4 h-4" />
                    Lencana
                  </div>
                  <div className="font-numeral text-2xl font-black text-[#263238] mt-0.5">
                    {unlockedBadges.length}/{state.badges.length}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
                  Lencana Terkumpul
                </div>
                <div className="flex flex-wrap gap-2">
                  {unlockedBadges.map((b) => (
                    <span
                      key={b.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF9DB] border-2 border-[#FFD65A] text-xs font-numeral font-extrabold text-[#263238]"
                    >
                      <Award className="w-3.5 h-3.5 text-[#FF8A24]" />
                      {b.title}
                    </span>
                  ))}
                </div>
              </div>
            </TactileCard>
          </div>
        </div>
      </div>
    </ChildShell>
  );
}
