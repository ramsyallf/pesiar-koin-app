'use client';

import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  PiggyBank,
  Send,
  Wallet,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/context/AppContext';
import {
  computeFinancialSummary,
  formatDateID,
  formatRupiah,
  formatShortRupiah,
} from '@/lib/format';
import { useIsMounted } from '@/lib/useIsMounted';
import { ParentShell } from '@/components/layout/ParentShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';

export default function ParentFinancePage() {
  const { state, sendParentAllowance } = useApp();
  const finance = computeFinancialSummary(state.transactions);

  const mounted = useIsMounted();

  const [amount, setAmount] = useState('25000');
  const [note, setNote] = useState('Uang Saku Mingguan Tambahan');
  const [sentSuccess, setSentSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSendAllowance = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!Number.isFinite(numeric) || numeric < 1000) {
      setFormError('Nominal kiriman minimal Rp1.000.');
      return;
    }
    setFormError('');
    sendParentAllowance(Math.round(numeric), note);
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 3500);
  };

  const chartData = [
    { name: 'Pemasukan', nilai: finance.totalIncome, fill: '#1CB0F6' },
    { name: 'Tabungan', nilai: finance.totalSavings, fill: '#58CC7A' },
    { name: 'Kebutuhan', nilai: finance.needsExpense, fill: '#36A658' },
    { name: 'Keinginan', nilai: finance.wantsExpense, fill: '#FF8A24' },
  ];

  return (
    <ParentShell>
      <div className="space-y-6">
        <TactileCard tone="blue">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#A6DDFB] flex items-center justify-center text-[#1189C4]">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-[#263238]">
                  Pemantauan Keuangan {state.child.name}
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-[#114F73]">
                  Pantau pemasukan, pengeluaran kebutuhan vs keinginan, serta kirim uang saku
                  latihan.
                </p>
              </div>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-white border-2 border-[#A6DDFB] font-numeral font-black text-sm text-[#263238]">
              Saldo Saat Ini: {formatRupiah(finance.virtualBalance)}
            </div>
          </div>
        </TactileCard>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <TactileCard tone="white">
            <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
              Total Pemasukan
            </div>
            <div className="font-numeral text-2xl font-black text-[#1189C4] mt-1">
              {formatRupiah(finance.totalIncome)}
            </div>
          </TactileCard>
          <TactileCard tone="white">
            <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
              Total Tabungan
            </div>
            <div className="font-numeral text-2xl font-black text-[#36A658] mt-1">
              {formatRupiah(finance.totalSavings)}
            </div>
          </TactileCard>
          <TactileCard tone="white">
            <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
              Belanja Kebutuhan
            </div>
            <div className="font-numeral text-2xl font-black text-[#263238] mt-1">
              {formatRupiah(finance.needsExpense)}
            </div>
          </TactileCard>
          <TactileCard tone="white">
            <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
              Belanja Keinginan
            </div>
            <div className="font-numeral text-2xl font-black text-[#FF8A24] mt-1">
              {formatRupiah(finance.wantsExpense)}
            </div>
          </TactileCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart */}
          <TactileCard tone="white" className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#263238]">
              Komposisi Aliran Keuangan Anak
            </h2>
            <div className="h-[230px] w-full min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFE3CE" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#5A6B75', fontSize: 12, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={(v) => formatShortRupiah(Number(v ?? 0))}
                      tick={{ fill: '#5A6B75', fontSize: 11, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip formatter={(val) => formatRupiah(Number(val ?? 0))} />
                    <Bar dataKey="nilai" radius={[10, 10, 0, 0]}>
                      {chartData.map((c, idx) => (
                        <Cell key={idx} fill={c.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full rounded-2xl bg-[#FFF9EF] animate-pulse" />
              )}
            </div>
          </TactileCard>

          {/* Send Virtual Allowance Form */}
          <TactileCard tone="cream" className="lg:col-span-5 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#263238]">
                Kirim Uang Saku Virtual
              </h2>
              <p className="text-xs font-semibold text-[#5A6B75]">
                Tambahkan uang saku virtual ke akun {state.child.name} untuk latihan pengelolaan
                anggaran.
              </p>
            </div>

            <form onSubmit={handleSendAllowance} className="space-y-3">
              <div>
                <label className="block text-xs font-numeral font-black mb-1">Nominal (Rp)</label>
                <input
                  type="number"
                  min={1000}
                  step={1000}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border-2 border-[#EFE3CE] text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-numeral font-black mb-1">Catatan Pesan</label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Misal: Hadiah rajin belajar"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border-2 border-[#EFE3CE] text-sm font-semibold"
                />
              </div>

              {formError && (
                <div className="p-2.5 rounded-xl bg-[#FFE8E8] border border-[#FF5E5B] text-xs font-bold text-[#B82522]">
                  {formError}
                </div>
              )}

              {sentSuccess && (
                <div className="p-2.5 rounded-xl bg-[#E3F9EA] border border-[#58CC7A] text-xs font-bold text-[#1F5E34] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Uang saku virtual berhasil dikirim ke {state.child.name}!</span>
                </div>
              )}

              <TactileButton type="submit" variant="blue" fullWidth>
                <Send className="w-4 h-4" />
                <span>Kirim Uang Saku Virtual</span>
              </TactileButton>
            </form>
          </TactileCard>
        </div>

        {/* Full Transaction Ledger */}
        <TactileCard tone="white" className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#263238]">
            Buku Catatan Transaksi Anak
          </h2>
          <div className="space-y-2.5">
            {state.transactions.map((tx) => {
              const isInc = tx.type === 'income';
              const isSav = tx.type === 'saving';
              return (
                <div
                  key={tx.id}
                  className="p-3.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isInc
                          ? 'bg-[#DFF3FF] text-[#1189C4]'
                          : isSav
                          ? 'bg-[#E3F9EA] text-[#216E39]'
                          : 'bg-[#FFE8E8] text-[#D63B38]'
                      }`}
                    >
                      {isInc ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : isSav ? (
                        <PiggyBank className="w-4 h-4" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="font-numeral font-black text-sm text-[#263238]">
                        {tx.description}
                      </div>
                      <div className="text-xs font-semibold text-[#5A6B75]">
                        {formatDateID(tx.date)} · {tx.category}
                        {tx.needOrWant
                          ? ` · ${tx.needOrWant === 'kebutuhan' ? 'Kebutuhan' : 'Keinginan'}`
                          : ''}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`font-numeral font-black text-sm ${
                      isInc ? 'text-[#1189C4]' : isSav ? 'text-[#216E39]' : 'text-[#D63B38]'
                    }`}
                  >
                    {isInc ? '+' : isSav ? 'Tabung ' : '-'}
                    {formatRupiah(tx.amount)}
                  </span>
                </div>
              );
            })}
          </div>
        </TactileCard>
      </div>
    </ParentShell>
  );
}
