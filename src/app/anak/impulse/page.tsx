'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Coins,
  PiggyBank,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { IMPULSE_SCENARIOS, ImpulseOption } from '@/data/impulseData';
import { formatDateID, formatRupiah } from '@/lib/format';
import { ChildShell } from '@/components/layout/ChildShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';
import { SiKoinMascot } from '@/components/mascots/SiKoinMascot';
import { SpeechBubble } from '@/components/ui/SpeechBubble';

export default function ImpulseControlLabPage() {
  const { state, recordImpulseDecision } = useApp();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [previewOptionId, setPreviewOptionId] = useState<string | null>(null);
  const [confirmedOption, setConfirmedOption] = useState<ImpulseOption | null>(null);
  const [depositToGoal, setDepositToGoal] = useState<boolean>(true);

  const scenario = IMPULSE_SCENARIOS[scenarioIdx] ?? IMPULSE_SCENARIOS[0];
  const primaryGoal = state.savingsGoals[0];
  const baseSaved = primaryGoal?.currentAmount ?? 75000;
  const targetAmount = primaryGoal?.targetAmount ?? 200000;

  const activePreview =
    confirmedOption ??
    scenario.options.find((o) => o.id === previewOptionId) ??
    null;

  const projectedSaved = confirmedOption
    ? baseSaved
    : baseSaved + (activePreview?.savedContribution ?? 0);
  const basePct = Math.min(100, Math.round((baseSaved / targetAmount) * 100));
  const projectedPct = Math.min(100, Math.round((projectedSaved / targetAmount) * 100));

  const handleConfirmChoice = (opt: ImpulseOption) => {
    setConfirmedOption(opt);
    recordImpulseDecision({
      scenarioId: scenario.id,
      scenarioTitle: scenario.title,
      optionId: opt.id,
      optionLabel: opt.label,
      amountSpentOrSaved: opt.price,
      isWiseChoice: opt.isWise,
      savedContribution: opt.savedContribution,
      explanation: opt.consequenceDetail,
      xpEarned: opt.xpEarned,
      coinsEarned: opt.coinsEarned,
      depositSavedToGoal: depositToGoal && opt.savedContribution > 0,
    });
  };

  const handleSwitchScenario = (idx: number) => {
    setScenarioIdx(idx);
    setPreviewOptionId(null);
    setConfirmedOption(null);
  };

  return (
    <ChildShell>
      <div className="space-y-6">
        {/* Header */}
        <TactileCard tone="green">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-white border-2 border-[#ACE8BF] flex items-center justify-center text-[#36A658] shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[11px] font-numeral font-black uppercase text-[#1F5E34]">
                  Fitur 2 · Pengendalian Belanja Impulsif
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
                  Impulse Control Lab
                </h1>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border-2 border-[#ACE8BF] font-numeral font-black text-sm text-[#1F5E34]">
              <Coins className="w-4 h-4 text-[#E0AE1B]" />
              <span>Uang Saku Tantangan: {formatRupiah(scenario.pocketMoney)}</span>
            </div>
          </div>
        </TactileCard>

        {/* Scenario Switcher Tabs */}
        <div className="flex flex-wrap gap-2">
          {IMPULSE_SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSwitchScenario(idx)}
              className={`px-4 py-2 rounded-2xl border-2 border-b-4 text-xs font-numeral font-black cursor-pointer transition-colors ${
                scenarioIdx === idx
                  ? 'bg-[#FF8A24] border-[#D96809] text-white'
                  : 'bg-white border-[#EFE3CE] text-[#5A6B75] hover:bg-[#FFF9EF]'
              }`}
            >
              {sc.badgeLabel}: {formatRupiah(sc.pocketMoney)}
            </button>
          ))}
        </div>

        {/* Live Savings Target Impact Meter */}
        <TactileCard tone="blue">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 font-display font-bold text-lg text-[#114F73]">
              <PiggyBank className="w-5 h-5 text-[#1189C4]" />
              <span>Dampak ke Target: {primaryGoal?.title ?? scenario.goalTitle}</span>
            </div>
            <div className="font-numeral font-black text-sm text-[#1189C4]">
              {basePct}% →{' '}
              <span className="text-[#1F5E34]">
                {projectedPct}% ({formatRupiah(projectedSaved)} / {formatRupiah(targetAmount)})
              </span>
            </div>
          </div>
          <GlossyProgressBar percent={projectedPct} color="green" height="lg" trackClassName="bg-white" />
          <p className="text-xs font-semibold text-[#114F73] mt-2">
            {activePreview
              ? `Simulasi jika memilih "${activePreview.label}": tabungan bertambah +${formatRupiah(
                  activePreview.savedContribution,
                )}.`
              : 'Klik salah satu pilihan di bawah untuk melihat dampaknya terhadap target tabunganmu!'}
          </p>
        </TactileCard>

        {/* Main Decision Stage */}
        <TactileCard tone="white" className="space-y-5">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <SiKoinMascot size={78} mood={confirmedOption ? (confirmedOption.isWise ? 'excited' : 'thinking') : 'happy'} />
            <SpeechBubble tail="left" tone="orange" className="flex-1">
              <div className="text-xs font-numeral font-black uppercase text-[#B85605] mb-0.5">
                {scenario.title}
              </div>
              <p className="text-sm sm:text-base font-bold text-[#263238]">{scenario.storyContext}</p>
            </SpeechBubble>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#263238]">
              {scenario.promptQuestion}
            </h2>
            {!confirmedOption && (
              <label className="inline-flex items-center gap-2 text-xs font-numeral font-bold text-[#1F5E34] bg-[#E3F9EA] px-3 py-1.5 rounded-xl border border-[#ACE8BF] cursor-pointer">
                <input
                  type="checkbox"
                  checked={depositToGoal}
                  onChange={(e) => setDepositToGoal(e.target.checked)}
                  className="accent-[#36A658]"
                />
                <span>Masukkan sisa/tabungan ke Target Sepeda</span>
              </label>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {scenario.options.map((opt) => {
              const isSelected = previewOptionId === opt.id || confirmedOption?.id === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(confirmedOption)}
                  onClick={() => setPreviewOptionId(opt.id)}
                  className={`text-left rounded-3xl border-2 border-b-4 p-4 flex flex-col justify-between gap-3 cursor-pointer transition-colors disabled:cursor-default ${
                    isSelected
                      ? 'bg-[#FFF0DC] border-[#FF8A24] border-b-[#D96809]'
                      : 'bg-[#FFF9EF] border-[#EFE3CE] border-b-[#DEC9A8] hover:bg-[#FFF4DF]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{opt.emoji}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-numeral font-black ${
                        opt.categoryTag === 'Tabungan'
                          ? 'bg-[#E3F9EA] text-[#1F5E34]'
                          : opt.categoryTag === 'Kebutuhan'
                          ? 'bg-[#DFF3FF] text-[#114F73]'
                          : 'bg-[#FFE8E8] text-[#B82522]'
                      }`}
                    >
                      {opt.categoryTag}
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold text-[#263238]">{opt.label}</div>
                    <div className="font-numeral text-xl font-black text-[#FF8A24] mt-0.5">
                      {formatRupiah(opt.price)}
                    </div>
                  </div>
                  <div className="text-[11px] font-bold text-[#5A6B75]">
                    Sisa ditabung: {formatRupiah(opt.savedContribution)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Confirm Button before decision */}
          {!confirmedOption && (
            <div className="flex justify-end">
              <TactileButton
                variant="green"
                size="lg"
                disabled={!previewOptionId}
                onClick={() => {
                  const chosen = scenario.options.find((o) => o.id === previewOptionId);
                  if (chosen) handleConfirmChoice(chosen);
                }}
              >
                <Sparkles className="w-5 h-5" />
                <span>Konfirmasi Pilihan &amp; Lihat Konsekuensi</span>
              </TactileButton>
            </div>
          )}

          {/* Nuanced Educational Consequence Explanation */}
          {confirmedOption && (
            <TactileCard tone={confirmedOption.isWise ? 'green' : 'yellow'} className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className={`w-6 h-6 shrink-0 ${
                      confirmedOption.isWise ? 'text-[#216E39]' : 'text-[#8A6100]'
                    }`}
                  />
                  <h3 className="font-display text-xl font-bold text-[#263238]">
                    {confirmedOption.consequenceTitle}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-xs font-numeral font-black text-[#B85605]">
                    <Zap className="w-3.5 h-3.5" />+{confirmedOption.xpEarned} XP
                  </span>
                </div>
              </div>

              <p className="text-sm font-semibold text-[#263238] leading-relaxed">
                {confirmedOption.consequenceDetail}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/90 border border-black/10">
                  <div className="text-[11px] font-numeral font-black uppercase text-[#5A6B75]">
                    Dampak Terhadap Target
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#263238] mt-1">
                    {confirmedOption.goalImpactText}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/90 border border-black/10">
                  <div className="text-[11px] font-numeral font-black uppercase text-[#5A6B75]">
                    Pelajaran Utama
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#263238] mt-1">
                    {confirmedOption.learningLesson}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <TactileButton
                  variant="white"
                  size="md"
                  onClick={() => {
                    setConfirmedOption(null);
                    setPreviewOptionId(null);
                  }}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Uji Pilihan Lain</span>
                </TactileButton>
              </div>
            </TactileCard>
          )}
        </TactileCard>

        {/* Recent Impulse Decisions */}
        {state.impulseHistory.length > 0 && (
          <TactileCard tone="white">
            <h2 className="font-display text-lg font-bold text-[#263238] mb-3">
              Catatan Keputusan Belanja Kamu
            </h2>
            <div className="space-y-2.5">
              {state.impulseHistory.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <div className="font-numeral font-black text-[#263238]">
                      {item.scenarioTitle} → Memilih {item.optionLabel}
                    </div>
                    <div className="text-xs text-[#5A6B75]">
                      {formatDateID(item.timestamp)} ·{' '}
                      {item.savedToGoal ? 'Tersimpan ke Target Tabungan' : 'Simulasi Refleksi'}
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-numeral font-black ${
                      item.isWiseChoice
                        ? 'bg-[#E3F9EA] text-[#1F5E34]'
                        : 'bg-[#FFF9DB] text-[#8A6100]'
                    }`}
                  >
                    {item.isWiseChoice ? 'Prioritas Bijak' : 'Evaluasi Keinginan'}
                  </span>
                </div>
              ))}
            </div>
          </TactileCard>
        )}
      </div>
    </ChildShell>
  );
}
