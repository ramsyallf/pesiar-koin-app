'use client';

import React from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  FileBarChart2,
  Flame,
  Lightbulb,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/context/AppContext';
import { ALL_LESSONS, LEARNING_MODULES } from '@/data/curriculum';
import {
  computeFinancialSummary,
  formatDateID,
  formatRupiah,
  formatTimeID,
  getLevelInfo,
} from '@/lib/format';
import { generateParentRecommendations } from '@/lib/recommendations';
import { useIsMounted } from '@/lib/useIsMounted';
import { ParentShell } from '@/components/layout/ParentShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';

export default function ParentOverviewPage() {
  const { state } = useApp();
  const mounted = useIsMounted();

  const levelInfo = getLevelInfo(state.child.xp);
  const finance = computeFinancialSummary(state.transactions);
  const recommendations = generateParentRecommendations(state);
  const completedCount = state.child.completedLessonIds.length;
  const totalLessons = ALL_LESSONS.length;
  const primaryGoal = state.savingsGoals[0];
  const primaryGoalPct = primaryGoal
    ? Math.min(100, Math.round((primaryGoal.currentAmount / primaryGoal.targetAmount) * 100))
    : 0;

  const savingCount = state.transactions.filter((t) => t.type === 'saving').length;
  const expenseCount = state.transactions.filter((t) => t.type === 'expense').length;
  const totalDecisions = state.impulseHistory.length + state.dilemmaHistory.length;
  const wiseImpulseCount = state.impulseHistory.filter((i) => i.isWiseChoice).length;
  const avgDilemmaScore =
    state.dilemmaHistory.length > 0
      ? Math.round(
          state.dilemmaHistory.reduce((acc, d) => acc + d.bijakScore, 0) /
            state.dilemmaHistory.length,
        )
      : null;

  const needsWantsData = [
    { name: 'Kebutuhan', value: finance.needsExpense, color: '#58CC7A' },
    { name: 'Keinginan', value: finance.wantsExpense, color: '#FF8A24' },
  ];

  return (
    <ParentShell>
      <div className="space-y-6">
        {/* A. Child Overview Banner */}
        <TactileCard tone="white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-[#FFD65A] border-2 border-[#E0AE1B] flex items-center justify-center text-3xl shrink-0">
                {state.child.avatarEmoji}
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E3F9EA] border border-[#ACE8BF] text-[11px] font-numeral font-black text-[#1F5E34] mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#36A658]" />
                  Pantauan Langsung Terhubung
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
                  Ringkasan Perkembangan {state.child.name}
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-[#5A6B75]">
                  Usia {state.child.age} Tahun · Level {levelInfo.level} ({levelInfo.title})
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2.5 rounded-2xl bg-[#FFF0DC] border-2 border-[#FFD09B] text-center min-w-[92px]">
                <div className="text-[11px] font-bold text-[#B85605] flex items-center justify-center gap-1">
                  <Zap className="w-3.5 h-3.5" />
                  Total XP
                </div>
                <div className="font-numeral text-xl font-black text-[#263238]">
                  {state.child.xp}
                </div>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-[#DFF3FF] border-2 border-[#A6DDFB] text-center min-w-[92px]">
                <div className="text-[11px] font-bold text-[#114F73] flex items-center justify-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  Pelajaran
                </div>
                <div className="font-numeral text-xl font-black text-[#263238]">
                  {completedCount}/{totalLessons}
                </div>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-[#E3F9EA] border-2 border-[#ACE8BF] text-center min-w-[92px]">
                <div className="text-[11px] font-bold text-[#1F5E34] flex items-center justify-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#FF8A24]" />
                  Streak
                </div>
                <div className="font-numeral text-xl font-black text-[#263238]">
                  {state.child.streakDays} Hari
                </div>
              </div>
              <Link href="/orangtua/laporan">
                <TactileButton variant="blue" size="md">
                  <FileBarChart2 className="w-4 h-4" />
                  <span>Buka Progress Report</span>
                </TactileButton>
              </Link>
            </div>
          </div>
        </TactileCard>

        {/* B. Financial Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <TactileCard tone="white">
            <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
              Saldo Virtual Anak
            </div>
            <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
              {formatRupiah(finance.virtualBalance)}
            </div>
            <div className="text-xs font-semibold text-[#1189C4] mt-1">
              Dari pemasukan {formatRupiah(finance.totalIncome)}
            </div>
          </TactileCard>

          <TactileCard tone="green">
            <div className="text-xs font-numeral font-black uppercase text-[#1F5E34]">
              Total Tabungan
            </div>
            <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
              {formatRupiah(finance.totalSavings)}
            </div>
            <div className="text-xs font-semibold text-[#216E39] mt-1">
              {savingCount} kali setoran tercatat
            </div>
          </TactileCard>

          <TactileCard tone="orange">
            <div className="text-xs font-numeral font-black uppercase text-[#B85605]">
              Total Pengeluaran
            </div>
            <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
              {formatRupiah(finance.totalExpense)}
            </div>
            <div className="text-xs font-semibold text-[#B85605] mt-1">
              {expenseCount} transaksi pengeluaran
            </div>
          </TactileCard>

          <TactileCard tone="blue">
            <div className="text-xs font-numeral font-black uppercase text-[#114F73]">
              Progres Target Utama
            </div>
            <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
              {primaryGoalPct}%
            </div>
            <div className="text-xs font-semibold text-[#114F73] mt-1 truncate">
              {primaryGoal?.title ?? 'Belum ada target'}
            </div>
          </TactileCard>
        </div>

        {/* C. Learning Progress Charts & D. Financial Behavior Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Weekly XP & Learning Progress */}
          <TactileCard tone="white" className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-[#263238]">
                  Aktivitas Belajar Mingguan (XP)
                </h2>
                <p className="text-xs font-semibold text-[#5A6B75]">
                  Grafik bertambah otomatis saat anak menyelesaikan kuis atau lab simulasi hari ini.
                </p>
              </div>
              <TrendingUp className="w-5 h-5 text-[#FF8A24]" />
            </div>

            <div className="h-[220px] w-full min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart
                    data={state.weeklyStats}
                    margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFE3CE" vertical={false} />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: '#5A6B75', fontSize: 12, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#5A6B75', fontSize: 11, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(val) => [`${Number(val ?? 0)} XP`, 'Perolehan XP']}
                      contentStyle={{
                        borderRadius: 16,
                        border: '2px solid #EFE3CE',
                        fontWeight: 700,
                      }}
                    />
                    <Bar dataKey="xp" fill="#FF8A24" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full rounded-2xl bg-[#FFF9EF] animate-pulse" />
              )}
            </div>

            {/* Module Completion Bars */}
            <div className="pt-2 border-t-2 border-[#EFE3CE] space-y-2.5">
              <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
                Progres 7 Modul Kurikulum
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                {LEARNING_MODULES.map((mod) => {
                  const done = mod.lessons.filter((l) =>
                    state.child.completedLessonIds.includes(l.id),
                  ).length;
                  const pct = Math.round((done / mod.lessons.length) * 100);
                  return (
                    <div key={mod.id} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="truncate pr-2">
                          {mod.order}. {mod.title}
                        </span>
                        <span className="text-[#5A6B75] shrink-0">
                          {done}/{mod.lessons.length}
                        </span>
                      </div>
                      <GlossyProgressBar
                        percent={pct}
                        color={pct === 100 ? 'green' : pct > 0 ? 'orange' : 'blue'}
                        height="sm"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </TactileCard>

          {/* Financial Behavior Summary */}
          <TactileCard tone="white" className="lg:col-span-5 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#263238]">
                Ringkasan Perilaku Finansial
              </h2>
              <p className="text-xs font-semibold text-[#5A6B75]">
                Pola menabung, belanja kebutuhan vs keinginan, dan keputusan simulasi.
              </p>
            </div>

            <div className="h-[170px] w-full min-w-0 flex items-center justify-center">
              {mounted ? (
                finance.totalExpense > 0 ? (
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <PieChart>
                      <Pie
                        data={needsWantsData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={44}
                        outerRadius={70}
                        paddingAngle={4}
                      >
                        {needsWantsData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val) => formatRupiah(Number(val ?? 0))} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-xs font-semibold text-[#5A6B75]">
                    Belum ada data pengeluaran.
                  </div>
                )
              ) : (
                <div className="h-full w-full rounded-2xl bg-[#FFF9EF] animate-pulse" />
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-[#E3F9EA] border border-[#ACE8BF]">
                <div className="font-bold text-[#1F5E34]">Belanja Kebutuhan</div>
                <div className="font-numeral text-base font-black text-[#263238] mt-0.5">
                  {formatRupiah(finance.needsExpense)}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFF0DC] border border-[#FFD09B]">
                <div className="font-bold text-[#B85605]">Belanja Keinginan</div>
                <div className="font-numeral text-base font-black text-[#263238] mt-0.5">
                  {formatRupiah(finance.wantsExpense)}
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t-2 border-[#EFE3CE] text-xs font-semibold">
              <div className="flex items-center justify-between">
                <span className="text-[#5A6B75]">Frekuensi Menabung vs Belanja</span>
                <span className="font-numeral font-black text-[#263238]">
                  {savingCount}x Nabung · {expenseCount}x Belanja
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#5A6B75]">Simulasi Usaha (Entrepreneur Lab)</span>
                <span className="font-numeral font-black text-[#263238]">
                  {state.entrepreneurHistory.length}x dijalankan
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#5A6B75]">Keputusan Lab Impuls &amp; Dilema</span>
                <span className="font-numeral font-black text-[#1189C4]">
                  {totalDecisions} simulasi
                  {avgDilemmaScore !== null
                    ? ` (Skor ${avgDilemmaScore}/100)`
                    : wiseImpulseCount > 0
                    ? ` (${wiseImpulseCount} bijak)`
                    : ''}
                </span>
              </div>
            </div>
          </TactileCard>
        </div>

        {/* E. Recent Activities & F. Savings Goals Monitoring */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <TactileCard tone="white" className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#1189C4]" />
                <h2 className="font-display text-xl font-bold text-[#263238]">
                  Aktivitas Terbaru Anak
                </h2>
              </div>
              <Link
                href="/orangtua/aktivitas"
                className="inline-flex items-center gap-1 text-xs font-numeral font-black text-[#1189C4] hover:underline"
              >
                <span>Lihat Semua</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-2.5">
              {state.activities.slice(0, 6).map((act) => (
                <div
                  key={act.id}
                  className="p-3.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-numeral font-black text-sm text-[#263238]">
                        {act.title}
                      </span>
                      {!act.readByParent && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FF8A24] text-white text-[10px] font-numeral font-black">
                          Baru
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-[#5A6B75] mt-0.5">{act.detail}</p>
                    <div className="text-[11px] font-bold text-[#5A6B75] mt-1">
                      {formatDateID(act.timestamp)} · {formatTimeID(act.timestamp)}
                    </div>
                  </div>
                  {act.xpEarned ? (
                    <span className="px-2.5 py-1 rounded-full bg-[#FFF0DC] text-[#B85605] text-xs font-numeral font-black shrink-0">
                      +{act.xpEarned} XP
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </TactileCard>

          {/* Savings Goals Monitoring */}
          <TactileCard tone="white" className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PiggyBank className="w-5 h-5 text-[#36A658]" />
                <h2 className="font-display text-xl font-bold text-[#263238]">
                  Monitoring Target Tabungan
                </h2>
              </div>
              <Link
                href="/orangtua/tabungan"
                className="text-xs font-numeral font-black text-[#36A658] hover:underline"
              >
                Kelola →
              </Link>
            </div>

            <div className="space-y-3">
              {state.savingsGoals.map((goal) => {
                const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
                const rem = Math.max(0, goal.targetAmount - goal.currentAmount);
                return (
                  <div
                    key={goal.id}
                    className="p-4 rounded-2xl bg-[#E3F9EA]/60 border-2 border-[#ACE8BF] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-base text-[#263238]">
                        {goal.emoji} {goal.title}
                      </span>
                      <span className="font-numeral font-black text-sm text-[#1F5E34]">
                        {pct}%
                      </span>
                    </div>
                    <GlossyProgressBar percent={pct} color="green" height="md" />
                    <div className="flex justify-between text-xs font-bold text-[#5A6B75]">
                      <span>{formatRupiah(goal.currentAmount)} terkumpul</span>
                      <span>Sisa {formatRupiah(rem)}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFF9DB] border-2 border-[#FFE38E] flex items-center gap-3">
              <Award className="w-6 h-6 text-[#E0AE1B] shrink-0" />
              <div className="text-xs font-semibold text-[#263238]">
                <span className="font-numeral font-black">
                  {state.badges.filter((b) => b.unlocked).length} Lencana Diraih:
                </span>{' '}
                {state.badges
                  .filter((b) => b.unlocked)
                  .map((b) => b.title)
                  .join(', ')}
              </div>
            </div>
          </TactileCard>
        </div>

        {/* G. Educational Recommendations */}
        <TactileCard tone="cream" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#FF8A24] text-white flex items-center justify-center">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#263238]">
                  Rekomendasi Pendampingan Orang Tua
                </h2>
                <p className="text-xs font-semibold text-[#5A6B75]">
                  Saran edukatif otomatis berdasarkan aktivitas belajar &amp; simulasi{' '}
                  {state.child.name} (data simulasi lokal).
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#EFE3CE] text-[11px] font-numeral font-black text-[#B85605]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8A24]" />
              Saran Edukatif
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendations.map((rec) => (
              <TactileCard key={rec.id} tone="white" className="flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-numeral font-black ${
                      rec.tone === 'green'
                        ? 'bg-[#E3F9EA] text-[#1F5E34]'
                        : rec.tone === 'blue'
                        ? 'bg-[#DFF3FF] text-[#114F73]'
                        : 'bg-[#FFF0DC] text-[#B85605]'
                    }`}
                  >
                    {rec.tag}
                  </span>
                  <h3 className="font-display font-bold text-base text-[#263238] leading-snug">
                    {rec.title}
                  </h3>
                  <p className="text-xs font-medium text-[#5A6B75] leading-relaxed">
                    {rec.summary}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#FFF9EF] border border-[#EFE3CE] text-xs font-semibold text-[#263238]">
                  <span className="font-numeral font-black text-[#FF8A24] flex items-center gap-1 mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Ide Aktivitas di Rumah:
                  </span>
                  {rec.actionTip}
                </div>
              </TactileCard>
            ))}
          </div>
        </TactileCard>
      </div>
    </ParentShell>
  );
}
