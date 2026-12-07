'use client';

import React from 'react';
import Image from 'next/image';
import { Award, CheckCircle2, Printer, TrendingUp } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/context/AppContext';
import { ALL_LESSONS, LEARNING_MODULES } from '@/data/curriculum';
import { computeFinancialSummary, formatDateID, formatRupiah, getLevelInfo } from '@/lib/format';
import { generateParentRecommendations } from '@/lib/recommendations';
import { useIsMounted } from '@/lib/useIsMounted';
import { ParentShell } from '@/components/layout/ParentShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';

export default function ParentReportPage() {
  const { state } = useApp();
  const mounted = useIsMounted();

  const levelInfo = getLevelInfo(state.child.xp);
  const finance = computeFinancialSummary(state.transactions);
  const recommendations = generateParentRecommendations(state);
  const completedCount = state.child.completedLessonIds.length;
  const overallPct = Math.round((completedCount / ALL_LESSONS.length) * 100);
  const weeklyMinutes = state.weeklyStats.reduce((sum, d) => sum + d.minutes, 0);
  const weeklyXp = state.weeklyStats.reduce((sum, d) => sum + d.xp, 0);

  const areasToImprove: string[] = [];
  if (state.entrepreneurHistory.length === 0) {
    areasToImprove.push(
      'Belum menjalankan simulasi Mini Entrepreneur Lab — disarankan mencoba skenario Es Jeruk Segar untuk memahami konsep modal dan laba.',
    );
  }
  if (state.impulseHistory.length === 0) {
    areasToImprove.push(
      'Belum mencoba latihan Impulse Control Lab — bagus untuk melatih jeda berpikir sebelum membeli barang keinginan.',
    );
  }
  if (finance.wantsExpense > finance.needsExpense) {
    areasToImprove.push(
      'Pengeluaran kategori Keinginan lebih tinggi dari Kebutuhan — ajak anak meninjau ulang prioritas uang saku mingguan.',
    );
  }
  if (areasToImprove.length === 0) {
    areasToImprove.push(
      'Teruskan konsistensi belajar hingga menuntaskan seluruh 7 modul dan menjaga rasio menabung di atas 25% pemasukan.',
    );
  }

  return (
    <ParentShell>
      <div className="space-y-6">
        {/* Action Bar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-numeral font-black uppercase text-[#1189C4]">
              Fitur 5 · Laporan Perkembangan Berkala
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
              Progress Report Anak
            </h1>
          </div>
          <TactileButton variant="blue" size="md" onClick={() => window.print()}>
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </TactileButton>
        </div>

        {/* Printable Report Sheet */}
        <div className="bg-white rounded-3xl border-2 border-[#EFE3CE] p-5 sm:p-8 space-y-6 print-card">
          {/* Formal Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-[#EFE3CE]">
            <div className="flex items-center gap-3.5">
              <Image
                src="/assets/logo-official.png"
                alt="Logo Pesiar KOIN"
                width={64}
                height={42}
                className="w-14 h-auto object-contain"
              />
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#263238]">
                  Laporan Literasi Keuangan Pesiar KOIN
                </h2>
                <p className="text-xs font-semibold text-[#5A6B75]">
                  &ldquo;Menjelajahi Dunia Keuangan, Membangun Kebiasaan Finansial Sejak Dini&rdquo;
                </p>
              </div>
            </div>

            <div className="text-xs space-y-0.5 sm:text-right">
              <div className="font-numeral font-black text-[#263238]">
                Nama Anak: {state.child.name} ({state.child.age} Tahun)
              </div>
              <div className="font-semibold text-[#5A6B75]">Orang Tua: {state.parent.name}</div>
              <div className="font-semibold text-[#5A6B75]">
                Pembaruan Terakhir: {formatDateID(state.lastUpdated)}
              </div>
            </div>
          </div>

          {/* 1. Learning Performance Summary */}
          <section className="space-y-3 print-card">
            <h3 className="font-display text-lg font-bold text-[#263238]">
              1. Ringkasan Performa Belajar
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#FFF9EF] border border-[#EFE3CE]">
                <div className="text-[11px] font-bold text-[#5A6B75]">Level &amp; XP</div>
                <div className="font-numeral text-xl font-black text-[#FF8A24]">
                  {state.child.xp} XP
                </div>
                <div className="text-xs font-semibold text-[#263238]">
                  Lv.{levelInfo.level} {levelInfo.title}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FFF9EF] border border-[#EFE3CE]">
                <div className="text-[11px] font-bold text-[#5A6B75]">Ketuntasan Modul</div>
                <div className="font-numeral text-xl font-black text-[#36A658]">
                  {completedCount}/{ALL_LESSONS.length}
                </div>
                <div className="text-xs font-semibold text-[#263238]">{overallPct}% selesai</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FFF9EF] border border-[#EFE3CE]">
                <div className="text-[11px] font-bold text-[#5A6B75]">Durasi Belajar Pekan Ini</div>
                <div className="font-numeral text-xl font-black text-[#1189C4]">
                  {weeklyMinutes} Menit
                </div>
                <div className="text-xs font-semibold text-[#263238]">
                  +{weeklyXp} XP minggu ini
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FFF9EF] border border-[#EFE3CE]">
                <div className="text-[11px] font-bold text-[#5A6B75]">Konsistensi Streak</div>
                <div className="font-numeral text-xl font-black text-[#263238]">
                  {state.child.streakDays} Hari
                </div>
                <div className="text-xs font-semibold text-[#263238]">
                  {state.badges.filter((b) => b.unlocked).length} lencana diraih
                </div>
              </div>
            </div>
          </section>

          {/* 2. Weekly Activity Report Chart + Table */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center print-card">
            <div className="md:col-span-7 space-y-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#FF8A24]" />
                <h3 className="font-display text-lg font-bold text-[#263238]">
                  2. Aktivitas Harian Pekan Ini
                </h3>
              </div>
              <div className="h-[190px] w-full min-w-0">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <BarChart
                      data={state.weeklyStats}
                      margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#EFE3CE" vertical={false} />
                      <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#5A6B75' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#5A6B75' }} />
                      <Tooltip formatter={(val) => `${Number(val ?? 0)} XP`} />
                      <Bar dataKey="xp" fill="#1CB0F6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full rounded-2xl bg-[#FFF9EF]" />
                )}
              </div>
            </div>

            <div className="md:col-span-5">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#EFE3CE] text-left text-[#5A6B75]">
                    <th className="py-1.5">Hari</th>
                    <th className="py-1.5">XP</th>
                    <th className="py-1.5">Menit</th>
                    <th className="py-1.5">Pelajaran</th>
                  </tr>
                </thead>
                <tbody>
                  {state.weeklyStats.map((d) => (
                    <tr key={d.day} className="border-b border-[#EFE3CE]/60 font-semibold">
                      <td className="py-1.5 font-bold">{d.day}</td>
                      <td className="py-1.5 text-[#FF8A24]">{d.xp}</td>
                      <td className="py-1.5">{d.minutes} mnt</td>
                      <td className="py-1.5">{d.lessons}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Financial Behavior & Savings Development */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5 print-card">
            <div className="p-4 rounded-2xl bg-[#FFF9EF] border border-[#EFE3CE] space-y-2">
              <h3 className="font-display text-base font-bold text-[#263238]">
                3. Wawasan Perilaku Keuangan
              </h3>
              <ul className="text-xs font-semibold text-[#263238] space-y-1.5">
                <li>• Total Pemasukan Virtual: {formatRupiah(finance.totalIncome)}</li>
                <li>
                  • Total Pengeluaran: {formatRupiah(finance.totalExpense)} (Kebutuhan{' '}
                  {formatRupiah(finance.needsExpense)} vs Keinginan{' '}
                  {formatRupiah(finance.wantsExpense)})
                </li>
                <li>• Saldo Virtual Aktif: {formatRupiah(finance.virtualBalance)}</li>
                <li>
                  • Partisipasi Lab Simulasi: {state.entrepreneurHistory.length}x Entrepreneur,{' '}
                  {state.impulseHistory.length}x Impulse, {state.dilemmaHistory.length}x Dilemma
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#E3F9EA]/60 border border-[#ACE8BF] space-y-2.5">
              <h3 className="font-display text-base font-bold text-[#1F5E34]">
                4. Perkembangan Target Tabungan
              </h3>
              {state.savingsGoals.map((g) => {
                const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
                return (
                  <div key={g.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span>
                        {g.emoji} {g.title}
                      </span>
                      <span>
                        {formatRupiah(g.currentAmount)} / {formatRupiah(g.targetAmount)} ({pct}%)
                      </span>
                    </div>
                    <GlossyProgressBar percent={pct} color="green" height="sm" />
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. Module Completion Matrix */}
          <section className="space-y-2.5 print-card">
            <h3 className="font-display text-lg font-bold text-[#263238]">
              5. Status Modul Pembelajaran
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#EFE3CE] text-left text-[#5A6B75]">
                    <th className="py-2 pr-3">Modul</th>
                    <th className="py-2 pr-3">Topik Utama</th>
                    <th className="py-2 pr-3">Pelajaran Selesai</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {LEARNING_MODULES.map((mod) => {
                    const done = mod.lessons.filter((l) =>
                      state.child.completedLessonIds.includes(l.id),
                    ).length;
                    const statusLabel =
                      done === mod.lessons.length
                        ? 'Tuntas'
                        : done > 0
                        ? 'Sedang Berjalan'
                        : 'Belum Dimulai';
                    return (
                      <tr key={mod.id} className="border-b border-[#EFE3CE]/60">
                        <td className="py-2 pr-3 font-bold text-[#263238]">
                          Modul {mod.order}: {mod.title}
                        </td>
                        <td className="py-2 pr-3 text-[#5A6B75]">{mod.badgeHint}</td>
                        <td className="py-2 pr-3 font-numeral font-black">
                          {done}/{mod.lessons.length}
                        </td>
                        <td className="py-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-numeral font-black ${
                              statusLabel === 'Tuntas'
                                ? 'bg-[#E3F9EA] text-[#1F5E34]'
                                : statusLabel === 'Sedang Berjalan'
                                ? 'bg-[#FFF0DC] text-[#B85605]'
                                : 'bg-[#F5EFE4] text-[#5A6B75]'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6. Areas Requiring Improvement & Parenting Guide */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5 print-card">
            <div className="p-4 rounded-2xl bg-[#FFF0DC]/70 border border-[#FFD09B] space-y-2">
              <h3 className="font-display text-base font-bold text-[#B85605]">
                6. Area yang Perlu Ditingkatkan
              </h3>
              <ul className="space-y-1.5 text-xs font-semibold text-[#263238]">
                {areasToImprove.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#FF8A24] font-black">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#DFF3FF]/70 border border-[#A6DDFB] space-y-2">
              <h3 className="font-display text-base font-bold text-[#114F73] flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                7. Rekomendasi Pendampingan di Rumah
              </h3>
              <ul className="space-y-1.5 text-xs font-semibold text-[#263238]">
                {recommendations.map((rec) => (
                  <li key={rec.id} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1189C4] shrink-0 mt-0.5" />
                    <span>{rec.actionTip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Extra Non-Print Tip */}
        <TactileCard tone="white" className="no-print text-xs font-semibold text-[#5A6B75]">
          Tips: Klik tombol &ldquo;Cetak / Simpan PDF&rdquo; di kanan atas untuk mencetak rapor ini
          atau menyimpannya sebagai dokumen PDF lewat dialog cetak browser.
        </TactileCard>
      </div>
    </ParentShell>
  );
}
