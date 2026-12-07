'use client';

import React, { useState } from 'react';
import { CheckCircle2, Gift, PiggyBank } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDateID, formatRupiah } from '@/lib/format';
import { ParentShell } from '@/components/layout/ParentShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';

export default function ParentSavingsGoalsPage() {
  const { state, addParentGoalBonus } = useApp();
  const [bonusMessage, setBonusMessage] = useState<string | null>(null);

  const handleBonus = (goalId: string, title: string, amount: number) => {
    addParentGoalBonus(goalId, amount);
    setBonusMessage(`Apresiasi +${formatRupiah(amount)} berhasil ditambahkan ke "${title}"!`);
    setTimeout(() => setBonusMessage(null), 3500);
  };

  return (
    <ParentShell>
      <div className="space-y-6">
        <TactileCard tone="green">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#ACE8BF] flex items-center justify-center text-[#36A658]">
                <PiggyBank className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-[#263238]">
                  Target Tabungan {state.child.name}
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-[#1F5E34]">
                  Pantau impian anak dan berikan bonus apresiasi untuk menyemangati kebiasaan
                  menabung.
                </p>
              </div>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-white border-2 border-[#ACE8BF] font-numeral font-black text-xs text-[#1F5E34]">
              {state.savingsGoals.length} Target Aktif
            </span>
          </div>
        </TactileCard>

        {bonusMessage && (
          <div className="rounded-2xl bg-[#E3F9EA] border-2 border-[#58CC7A] px-4 py-3 text-sm font-numeral font-bold text-[#1F5E34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{bonusMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {state.savingsGoals.map((goal) => {
            const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
            const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
            const goalDeposits = state.transactions.filter(
              (t) => t.type === 'saving' && t.goalId === goal.id,
            );

            return (
              <TactileCard key={goal.id} tone="white" className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-13 h-13 rounded-2xl bg-[#FFF9DB] border-2 border-[#FFD65A] flex items-center justify-center text-3xl">
                      {goal.emoji}
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#263238]">
                        {goal.title}
                      </h2>
                      <div className="text-xs font-semibold text-[#5A6B75]">
                        Dibuat {formatDateID(goal.createdAt)}
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#E3F9EA] border border-[#58CC7A] font-numeral font-black text-sm text-[#1F5E34]">
                    {pct}%
                  </span>
                </div>

                <GlossyProgressBar percent={pct} color="green" height="lg" />

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#FFF9EF] border border-[#EFE3CE]">
                    <div className="text-[#5A6B75] font-bold">Terkumpul</div>
                    <div className="font-numeral font-black text-sm text-[#263238]">
                      {formatRupiah(goal.currentAmount)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FFF9EF] border border-[#EFE3CE]">
                    <div className="text-[#5A6B75] font-bold">Target</div>
                    <div className="font-numeral font-black text-sm text-[#263238]">
                      {formatRupiah(goal.targetAmount)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FFF9EF] border border-[#EFE3CE]">
                    <div className="text-[#5A6B75] font-bold">Sisa</div>
                    <div className="font-numeral font-black text-sm text-[#FF8A24]">
                      {formatRupiah(remaining)}
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t-2 border-[#EFE3CE] space-y-2">
                  <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
                    Setoran Terakhir ({goalDeposits.length}x)
                  </div>
                  {goalDeposits.slice(0, 3).map((d) => (
                    <div
                      key={d.id}
                      className="flex justify-between text-xs font-semibold text-[#263238]"
                    >
                      <span className="truncate pr-2">
                        {formatDateID(d.date)} · {d.description}
                      </span>
                      <span className="font-numeral font-black text-[#36A658] shrink-0">
                        +{formatRupiah(d.amount)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <TactileButton
                    variant="orange"
                    size="sm"
                    fullWidth
                    onClick={() => handleBonus(goal.id, goal.title, 10000)}
                  >
                    <Gift className="w-4 h-4" />
                    <span>Beri Apresiasi Tabungan (+Rp10.000)</span>
                  </TactileButton>
                </div>
              </TactileCard>
            );
          })}
        </div>
      </div>
    </ParentShell>
  );
}
