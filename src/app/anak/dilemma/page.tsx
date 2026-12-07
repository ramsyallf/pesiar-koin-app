'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Lightbulb,
  RotateCcw,
  Scale,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DILEMMA_SCENARIOS, DilemmaChoice } from '@/data/dilemmaData';
import { formatRupiah } from '@/lib/format';
import { ChildShell } from '@/components/layout/ChildShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { KakPesiarMascot } from '@/components/mascots/KakPesiarMascot';
import { SpeechBubble } from '@/components/ui/SpeechBubble';

export default function MoneyDilemmaLabPage() {
  const { state, recordDilemmaCompletion } = useApp();
  const [activeScenarioId, setActiveScenarioId] = useState<string>(DILEMMA_SCENARIOS[0].id);
  const [stage1Choice, setStage1Choice] = useState<DilemmaChoice | null>(null);
  const [stage2ChoiceId, setStage2ChoiceId] = useState<string | null>(null);

  const scenario =
    DILEMMA_SCENARIOS.find((s) => s.id === activeScenarioId) ?? DILEMMA_SCENARIOS[0];

  const completedScenarioIds = new Set(state.dilemmaHistory.map((d) => d.scenarioId));

  const stage2Outcome =
    stage1Choice?.followUpChoices?.find((f) => f.id === stage2ChoiceId) ?? null;

  const handleSelectScenario = (id: string) => {
    setActiveScenarioId(id);
    setStage1Choice(null);
    setStage2ChoiceId(null);
  };

  const handlePickStage2 = (choiceId: string) => {
    if (!stage1Choice) return;
    const outcome = stage1Choice.followUpChoices?.find((f) => f.id === choiceId);
    if (!outcome) return;
    setStage2ChoiceId(choiceId);

    const xpEarned = outcome.bijakScore >= 80 ? 55 : 40;
    const coinsEarned = outcome.bijakScore >= 80 ? 25 : 15;

    recordDilemmaCompletion({
      scenarioId: scenario.id,
      scenarioTitle: scenario.title,
      pathSummary: `${stage1Choice.label} → ${outcome.label}`,
      bijakScore: outcome.bijakScore,
      tabunganDelta: outcome.tabunganDelta,
      xpEarned,
      coinsEarned,
    });
  };

  return (
    <ChildShell>
      <div className="space-y-6">
        {/* Header */}
        <TactileCard tone="blue">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-white border-2 border-[#A6DDFB] flex items-center justify-center text-[#1189C4] shrink-0">
                <Scale className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[11px] font-numeral font-black uppercase text-[#114F73]">
                  Fitur 3 · Simulasi Keputusan Keuangan Bercabang
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
                  Money Dilemma Lab
                </h1>
              </div>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-white border-2 border-[#A6DDFB] font-numeral font-black text-sm text-[#114F73]">
              {completedScenarioIds.size}/{DILEMMA_SCENARIOS.length} Skenario Selesai
            </div>
          </div>
        </TactileCard>

        {/* 5 Scenario Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {DILEMMA_SCENARIOS.map((sc) => {
            const isActive = sc.id === scenario.id;
            const isDone = completedScenarioIds.has(sc.id);
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`text-left p-3.5 rounded-2xl border-2 border-b-4 cursor-pointer transition-colors flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'bg-[#FFF0DC] border-[#FF8A24] border-b-[#D96809]'
                    : 'bg-white border-[#EFE3CE] border-b-[#DEC9A8] hover:bg-[#FFF9EF]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{sc.emoji}</span>
                  {isDone && <CheckCircle2 className="w-4 h-4 text-[#36A658]" />}
                </div>
                <div>
                  <div className="text-[10px] font-numeral font-black uppercase text-[#5A6B75]">
                    {sc.shortTag}
                  </div>
                  <div className="font-display font-bold text-sm leading-snug text-[#263238]">
                    {sc.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Branching Story Stage */}
        <TactileCard tone="white" className="space-y-6">
          {/* Story Intro */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <KakPesiarMascot
              size={84}
              mood={stage2Outcome ? (stage2Outcome.bijakScore >= 80 ? 'excited' : 'thinking') : 'happy'}
            />
            <SpeechBubble tail="left" tone="blue" className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="text-xs font-numeral font-black uppercase text-[#1189C4]">
                  {scenario.emoji} {scenario.title}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white text-xs font-numeral font-black text-[#114F73]">
                  Nominal: {formatRupiah(scenario.initialAmount)}
                </span>
              </div>
              <p className="text-sm sm:text-base font-bold text-[#263238]">{scenario.description}</p>
            </SpeechBubble>
          </div>

          {/* STAGE 1: Initial Choice */}
          {!stage1Choice && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#263238]">
                Tahap 1: Apa keputusan pertamamu?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scenario.choices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => setStage1Choice(choice)}
                    className="text-left p-5 rounded-3xl bg-[#FFF9EF] hover:bg-[#FFF0DC] border-2 border-[#EFE3CE] hover:border-[#FF8A24] border-b-4 border-b-[#DEC9A8] hover:border-b-[#D96809] cursor-pointer transition-colors space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{choice.emoji}</span>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-[#EFE3CE] text-[11px] font-numeral font-black text-[#FF8A24]">
                        {choice.badgeText}
                      </span>
                    </div>
                    <div className="font-display text-lg font-bold text-[#263238]">
                      {choice.label}
                    </div>
                    <p className="text-xs font-semibold text-[#5A6B75] leading-relaxed">
                      {choice.consequencePreview}
                    </p>
                    <div className="inline-flex items-center gap-1 text-xs font-numeral font-black text-[#1189C4] pt-1">
                      <span>Pilih Arah Ini</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 2: Branching Follow-Up */}
          {stage1Choice && !stage2Outcome && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#FFF0DC] border-2 border-[#FFD09B]">
                <div className="text-xs font-numeral font-black uppercase text-[#B85605]">
                  Pilihan Tahap 1 Kamu: {stage1Choice.label}
                </div>
                <p className="text-sm font-semibold text-[#263238] mt-1">
                  {stage1Choice.consequencePreview}
                </p>
              </div>

              <h2 className="font-display text-xl font-bold text-[#263238]">
                Tahap 2 (Kelanjutan Cerita):
              </h2>
              <p className="text-sm sm:text-base font-bold text-[#114F73]">
                {stage1Choice.followUpPrompt}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stage1Choice.followUpChoices?.map((fChoice) => (
                  <button
                    key={fChoice.id}
                    type="button"
                    onClick={() => handlePickStage2(fChoice.id)}
                    className="text-left p-5 rounded-3xl bg-[#DFF3FF]/50 hover:bg-[#DFF3FF] border-2 border-[#A6DDFB] hover:border-[#1CB0F6] border-b-4 border-b-[#59BAF0] cursor-pointer transition-colors space-y-2"
                  >
                    <span className="text-2xl">{fChoice.emoji}</span>
                    <div className="font-display text-lg font-bold text-[#263238]">
                      {fChoice.label}
                    </div>
                    <div className="inline-flex items-center gap-1 text-xs font-numeral font-black text-[#1189C4]">
                      <span>Lihat Hasil Akhir</span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FINAL OUTCOME & LEARNING POINTS */}
          {stage1Choice && stage2Outcome && (
            <div className="space-y-5">
              <TactileCard tone={stage2Outcome.bijakScore >= 80 ? 'green' : 'yellow'}>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl">{stage2Outcome.emoji}</span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#263238]">
                      {stage2Outcome.outcomeTitle}
                    </h2>
                  </div>
                  <div className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 font-numeral font-black text-sm text-[#263238]">
                    Skor Kebijaksanaan: {stage2Outcome.bijakScore}/100
                  </div>
                </div>

                <p className="text-sm sm:text-base font-semibold text-[#263238] leading-relaxed">
                  {stage2Outcome.outcomeStory}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  <div className="p-3 rounded-2xl bg-white/90 border border-black/10">
                    <div className="text-[11px] font-numeral font-black uppercase text-[#5A6B75]">
                      Dampak Tabungan
                    </div>
                    <div className="font-numeral text-lg font-black text-[#263238]">
                      {stage2Outcome.tabunganDelta >= 0
                        ? `+${formatRupiah(stage2Outcome.tabunganDelta)}`
                        : formatRupiah(stage2Outcome.tabunganDelta)}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/90 border border-black/10">
                    <div className="text-[11px] font-numeral font-black uppercase text-[#5A6B75]">
                      Bonus XP
                    </div>
                    <div className="font-numeral text-lg font-black text-[#FF8A24] flex items-center gap-1">
                      <Zap className="w-4 h-4" />+{stage2Outcome.bijakScore >= 80 ? 55 : 40} XP
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/90 border border-black/10">
                    <div className="text-[11px] font-numeral font-black uppercase text-[#5A6B75]">
                      Bonus Koin
                    </div>
                    <div className="font-numeral text-lg font-black text-[#8A6100] flex items-center gap-1">
                      <Coins className="w-4 h-4" />+{stage2Outcome.bijakScore >= 80 ? 25 : 15} Koin
                    </div>
                  </div>
                </div>
              </TactileCard>

              <TactileCard tone="cream">
                <div className="flex items-center gap-2 font-display font-bold text-lg text-[#263238] mb-3">
                  <Lightbulb className="w-5 h-5 text-[#FF8A24]" />
                  <span>Poin Pembelajaran Penting</span>
                </div>
                <ul className="space-y-2">
                  {stage2Outcome.learningPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm font-semibold text-[#263238]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#36A658] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </TactileCard>

              <div className="flex flex-wrap justify-between gap-3">
                <TactileButton
                  variant="white"
                  size="md"
                  onClick={() => {
                    setStage1Choice(null);
                    setStage2ChoiceId(null);
                  }}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Coba Jalur Pilihan Lain</span>
                </TactileButton>

                {DILEMMA_SCENARIOS.findIndex((s) => s.id === scenario.id) <
                  DILEMMA_SCENARIOS.length - 1 && (
                  <TactileButton
                    variant="green"
                    size="md"
                    onClick={() => {
                      const nextIdx =
                        DILEMMA_SCENARIOS.findIndex((s) => s.id === scenario.id) + 1;
                      handleSelectScenario(DILEMMA_SCENARIOS[nextIdx].id);
                    }}
                  >
                    <span>Lanjut ke Dilema Berikutnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </TactileButton>
                )}
              </div>
            </div>
          )}
        </TactileCard>
      </div>
    </ChildShell>
  );
}
