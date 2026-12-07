'use client';

import React, { useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  Scale,
  Search,
  ShieldCheck,
  Store,
  Wallet,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ActivityCategory } from '@/types';
import { formatDateID, formatRupiah, formatTimeID } from '@/lib/format';
import { ParentShell } from '@/components/layout/ParentShell';
import { TactileCard } from '@/components/ui/TactileCard';

const CATEGORY_META: Record<
  ActivityCategory,
  { label: string; badgeClass: string; icon: React.ComponentType<{ className?: string }> }
> = {
  lesson: {
    label: 'Pelajaran & Kuis',
    badgeClass: 'bg-[#FFF0DC] text-[#B85605]',
    icon: BookOpen,
  },
  entrepreneur: {
    label: 'Mini Entrepreneur Lab',
    badgeClass: 'bg-[#FFF9DB] text-[#8A6100]',
    icon: Store,
  },
  impulse: {
    label: 'Impulse Control Lab',
    badgeClass: 'bg-[#E3F9EA] text-[#1F5E34]',
    icon: ShieldCheck,
  },
  dilemma: {
    label: 'Money Dilemma Lab',
    badgeClass: 'bg-[#DFF3FF] text-[#114F73]',
    icon: Scale,
  },
  finance: {
    label: 'Keuangan & Tabungan',
    badgeClass: 'bg-[#E3F9EA] text-[#1F5E34]',
    icon: Wallet,
  },
  badge: {
    label: 'Lencana Prestasi',
    badgeClass: 'bg-[#FFF9DB] text-[#8A6100]',
    icon: Award,
  },
};

export default function ParentActivitiesPage() {
  const { state } = useApp();
  const [filter, setFilter] = useState<'all' | 'lesson' | 'labs' | 'finance' | 'badge'>('all');
  const [query, setQuery] = useState('');

  const filtered = state.activities.filter((act) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'labs'
        ? act.category === 'entrepreneur' ||
          act.category === 'impulse' ||
          act.category === 'dilemma'
        : act.category === filter;

    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || act.title.toLowerCase().includes(q) || act.detail.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  return (
    <ParentShell>
      <div className="space-y-6">
        <TactileCard tone="blue">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#A6DDFB] flex items-center justify-center text-[#1189C4]">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-[#263238]">
                  Riwayat Aktivitas {state.child.name}
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-[#114F73]">
                  Seluruh pelajaran, hasil simulasi lab, transaksi virtual, dan pencapaian anak.
                </p>
              </div>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-white border-2 border-[#A6DDFB] font-numeral font-black text-xs text-[#114F73]">
              {state.activities.length} Total Aktivitas
            </span>
          </div>
        </TactileCard>

        {/* Filter + Search Controls */}
        <TactileCard tone="white" className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'Semua' },
                { key: 'lesson', label: 'Pelajaran' },
                { key: 'labs', label: 'Lab Simulasi' },
                { key: 'finance', label: 'Keuangan' },
                { key: 'badge', label: 'Lencana' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setFilter(tab.key as 'all' | 'lesson' | 'labs' | 'finance' | 'badge')
                  }
                  className={`px-3.5 py-2 rounded-xl border-2 text-xs font-numeral font-black cursor-pointer ${
                    filter === tab.key
                      ? 'bg-[#1CB0F6] border-[#1189C4] text-white'
                      : 'bg-[#FFF9EF] border-[#EFE3CE] text-[#5A6B75]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-[#5A6B75] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari aktivitas..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-xs font-semibold focus:border-[#1CB0F6] focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm font-semibold text-[#5A6B75]">
              Tidak ada aktivitas yang cocok dengan filter atau pencarianmu.
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((act) => {
                const meta = CATEGORY_META[act.category];
                const Icon = meta.icon;
                return (
                  <div
                    key={act.id}
                    className="p-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#EFE3CE] flex items-center justify-center text-[#263238] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-numeral font-black ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                          <span className="text-[11px] font-bold text-[#5A6B75]">
                            {formatDateID(act.timestamp)} · {formatTimeID(act.timestamp)}
                          </span>
                        </div>
                        <div className="font-display font-bold text-base text-[#263238] mt-1">
                          {act.title}
                        </div>
                        <p className="text-xs font-medium text-[#5A6B75] mt-0.5">{act.detail}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {act.xpEarned ? (
                        <span className="px-3 py-1 rounded-full bg-[#FFF0DC] border border-[#FFD09B] text-xs font-numeral font-black text-[#B85605]">
                          +{act.xpEarned} XP
                        </span>
                      ) : null}
                      {act.amountRupiah !== undefined && act.amountRupiah !== 0 ? (
                        <span className="px-3 py-1 rounded-full bg-white border border-[#EFE3CE] text-xs font-numeral font-black text-[#263238]">
                          {act.amountRupiah > 0
                            ? formatRupiah(act.amountRupiah)
                            : formatRupiah(act.amountRupiah)}
                        </span>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </TactileCard>
      </div>
    </ParentShell>
  );
}
