'use client';

import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Coins,
  PiggyBank,
  Plus,
  Target,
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
import { ExpenseNature, TransactionType } from '@/types';
import { ChildShell } from '@/components/layout/ChildShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';
import { Modal } from '@/components/ui/Modal';
import { SiKoinMascot } from '@/components/mascots/SiKoinMascot';

export default function ChildFinancePage() {
  const { state, addTransaction, depositToGoal, createSavingsGoal } = useApp();
  const finance = computeFinancialSummary(state.transactions);

  const mounted = useIsMounted();

  const [txFilter, setTxFilter] = useState<'all' | TransactionType>('all');
  const [txModalMode, setTxModalMode] = useState<'income' | 'expense' | null>(null);
  const [goalDepositModalId, setGoalDepositModalId] = useState<string | null>(null);
  const [newGoalModalOpen, setNewGoalModalOpen] = useState(false);

  // Transaction Form
  const [txDesc, setTxDesc] = useState('');
  const [txCategory, setTxCategory] = useState('Uang Saku');
  const [txAmount, setTxAmount] = useState('');
  const [txNature, setTxNature] = useState<ExpenseNature>('kebutuhan');
  const [txError, setTxError] = useState('');

  // Goal Deposit Form
  const [depositAmount, setDepositAmount] = useState('10000');
  const [fromVirtualBalance, setFromVirtualBalance] = useState(true);
  const [depositError, setDepositError] = useState('');

  // Create Goal Form
  const [goalTitle, setGoalTitle] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalEmoji, setGoalEmoji] = useState('🎒');
  const [goalError, setGoalError] = useState('');

  const openTxModal = (mode: 'income' | 'expense') => {
    setTxModalMode(mode);
    setTxDesc('');
    setTxCategory(mode === 'income' ? 'Uang Saku' : 'Sekolah');
    setTxAmount('');
    setTxNature('kebutuhan');
    setTxError('');
  };

  const handleSaveTx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!txModalMode) return;
    const numeric = Number(txAmount);
    if (!txDesc.trim()) {
      setTxError('Tuliskan keterangan transaksi terlebih dahulu.');
      return;
    }
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setTxError('Masukkan nominal angka yang valid lebih dari Rp0.');
      return;
    }
    const res = addTransaction({
      description: txDesc,
      category: txCategory,
      amount: Math.round(numeric),
      type: txModalMode,
      needOrWant: txModalMode === 'expense' ? txNature : undefined,
    });
    if (!res.ok) {
      setTxError(res.error ?? 'Gagal mencatat transaksi.');
      return;
    }
    setTxModalMode(null);
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalDepositModalId) return;
    const numeric = Number(depositAmount);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setDepositError('Masukkan nominal tabungan minimal Rp1.000.');
      return;
    }
    const res = depositToGoal(goalDepositModalId, Math.round(numeric), fromVirtualBalance);
    if (!res.ok) {
      setDepositError(res.error ?? 'Gagal menyetor ke target.');
      return;
    }
    setGoalDepositModalId(null);
    setDepositError('');
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(goalTarget);
    if (!goalTitle.trim()) {
      setGoalError('Nama target tabungan wajib diisi.');
      return;
    }
    if (!Number.isFinite(numeric) || numeric < 10000) {
      setGoalError('Target tabungan minimal Rp10.000.');
      return;
    }
    createSavingsGoal(goalTitle, Math.round(numeric), goalEmoji);
    setNewGoalModalOpen(false);
    setGoalTitle('');
    setGoalTarget('');
    setGoalError('');
  };

  const filteredTx =
    txFilter === 'all'
      ? state.transactions
      : state.transactions.filter((t) => t.type === txFilter);

  const chartData = [
    { name: 'Pemasukan', nilai: finance.totalIncome, fill: '#1CB0F6' },
    { name: 'Tabungan', nilai: finance.totalSavings, fill: '#58CC7A' },
    { name: 'Pengeluaran', nilai: finance.totalExpense, fill: '#FF8A24' },
    { name: 'Saldo Sisa', nilai: finance.virtualBalance, fill: '#FFD65A' },
  ];

  return (
    <ChildShell>
      <div className="space-y-6">
        {/* Header + Action Buttons */}
        <TactileCard tone="yellow">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-white border-2 border-[#FFE38E] flex items-center justify-center text-[#E0AE1B] shrink-0">
                <Wallet className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[11px] font-numeral font-black uppercase text-[#8A6100]">
                  Fitur 4 · Catatan Uang Saku &amp; Impian
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
                  Dashboard Keuangan Saya
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <TactileButton variant="green" size="sm" onClick={() => openTxModal('income')}>
                <Plus className="w-4 h-4" />
                <span>Catat Pemasukan</span>
              </TactileButton>
              <TactileButton variant="orange" size="sm" onClick={() => openTxModal('expense')}>
                <ArrowDownRight className="w-4 h-4" />
                <span>Catat Pengeluaran</span>
              </TactileButton>
              <TactileButton
                variant="blue"
                size="sm"
                onClick={() => {
                  setGoalDepositModalId(state.savingsGoals[0]?.id ?? null);
                  setDepositError('');
                }}
                disabled={state.savingsGoals.length === 0}
              >
                <PiggyBank className="w-4 h-4" />
                <span>Tambah Tabungan</span>
              </TactileButton>
            </div>
          </div>
        </TactileCard>

        {/* A. Virtual Balance KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <TactileCard tone="white">
            <div className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
              Saldo Virtual
            </div>
            <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
              {formatRupiah(finance.virtualBalance)}
            </div>
            <div className="text-[11px] font-bold text-[#1189C4] mt-1">Siap diatur</div>
          </TactileCard>

          <TactileCard tone="blue">
            <div className="text-xs font-numeral font-black uppercase text-[#114F73]">
              Total Pemasukan
            </div>
            <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
              {formatRupiah(finance.totalIncome)}
            </div>
            <div className="text-[11px] font-bold text-[#1189C4] mt-1">Uang saku &amp; hadiah</div>
          </TactileCard>

          <TactileCard tone="orange">
            <div className="text-xs font-numeral font-black uppercase text-[#B85605]">
              Total Pengeluaran
            </div>
            <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
              {formatRupiah(finance.totalExpense)}
            </div>
            <div className="text-[11px] font-bold text-[#B85605] mt-1">
              Kebutuhan {formatShortRupiah(finance.needsExpense)} · Keinginan{' '}
              {formatShortRupiah(finance.wantsExpense)}
            </div>
          </TactileCard>

          <TactileCard tone="green">
            <div className="text-xs font-numeral font-black uppercase text-[#1F5E34]">
              Total Tabungan
            </div>
            <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
              {formatRupiah(finance.totalSavings)}
            </div>
            <div className="text-[11px] font-bold text-[#216E39] mt-1">Tersimpan di target</div>
          </TactileCard>
        </div>

        {/* C. Savings Goals + Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#263238]">
                Target Tabungan Impian
              </h2>
              <TactileButton
                variant="white"
                size="sm"
                onClick={() => setNewGoalModalOpen(true)}
              >
                <Target className="w-4 h-4 text-[#FF8A24]" />
                <span>+ Target Baru</span>
              </TactileButton>
            </div>

            {state.savingsGoals.map((goal) => {
              const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
              const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

              return (
                <TactileCard key={goal.id} tone="white" className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-12 h-12 rounded-2xl bg-[#FFF9DB] border-2 border-[#FFD65A] flex items-center justify-center text-2xl">
                        {goal.emoji}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#263238]">
                          {goal.title}
                        </h3>
                        <div className="text-xs font-bold text-[#5A6B75]">
                          Terkumpul {formatRupiah(goal.currentAmount)} dari{' '}
                          {formatRupiah(goal.targetAmount)}
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#E3F9EA] border border-[#58CC7A] font-numeral font-black text-sm text-[#1F5E34]">
                      {pct}%
                    </span>
                  </div>

                  <GlossyProgressBar percent={pct} color="green" height="lg" />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-numeral font-extrabold text-[#5A6B75]">
                      {remaining === 0
                        ? '🎉 Yeay! Target tabungan ini sudah tercapai!'
                        : `Kurang ${formatRupiah(remaining)} lagi`}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <TactileButton
                        variant="green"
                        size="sm"
                        disabled={finance.virtualBalance < 5000}
                        onClick={() => depositToGoal(goal.id, 5000, true)}
                      >
                        +Tabung Rp5.000
                      </TactileButton>
                      <TactileButton
                        variant="blue"
                        size="sm"
                        onClick={() => {
                          setGoalDepositModalId(goal.id);
                          setDepositError('');
                        }}
                      >
                        Setor Custom
                      </TactileButton>
                    </div>
                  </div>
                </TactileCard>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <TactileCard tone="white" className="h-full flex flex-col justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-[#263238]">
                  Ringkasan Aliran Uang
                </h2>
                <p className="text-xs font-semibold text-[#5A6B75] mb-4">
                  Perbandingan uang masuk, tabungan, pengeluaran, dan saldo sisa.
                </p>
              </div>
              <div className="h-[220px] w-full min-w-0">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <BarChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#EFE3CE" vertical={false} />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: '#5A6B75', fontSize: 11, fontWeight: 700 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tickFormatter={(v) => formatShortRupiah(Number(v ?? 0))}
                        tick={{ fill: '#5A6B75', fontSize: 11, fontWeight: 700 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        formatter={(value) => formatRupiah(Number(value ?? 0))}
                        contentStyle={{
                          borderRadius: 16,
                          border: '2px solid #EFE3CE',
                          fontWeight: 700,
                        }}
                      />
                      <Bar dataKey="nilai" radius={[10, 10, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full rounded-2xl bg-[#FFF9EF] animate-pulse" />
                )}
              </div>
            </TactileCard>
          </div>
        </div>

        {/* B. Pocket Money Records */}
        <TactileCard tone="white" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-[#263238]">
                Catatan Uang Saku &amp; Transaksi
              </h2>
              <p className="text-xs font-semibold text-[#5A6B75]">
                Semua catatanmu juga dapat dipantau oleh Orang Tua di Dashboard Orang Tua.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'Semua' },
                { key: 'income', label: 'Pemasukan' },
                { key: 'expense', label: 'Pengeluaran' },
                { key: 'saving', label: 'Tabungan' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setTxFilter(tab.key as 'all' | TransactionType)}
                  className={`px-3 py-1.5 rounded-xl border-2 text-xs font-numeral font-black cursor-pointer ${
                    txFilter === tab.key
                      ? 'bg-[#FF8A24] border-[#D96809] text-white'
                      : 'bg-[#FFF9EF] border-[#EFE3CE] text-[#5A6B75]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredTx.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <SiKoinMascot size={78} mood="thinking" />
              <div className="font-display font-bold text-lg">Belum ada catatan di kategori ini</div>
              <p className="text-xs text-[#5A6B75]">
                Yuk mulai catat pemasukan, pengeluaran, atau tabunganmu hari ini!
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredTx.map((tx) => {
                const isInc = tx.type === 'income';
                const isSav = tx.type === 'saving';
                return (
                  <div
                    key={tx.id}
                    className="p-3.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isInc
                            ? 'bg-[#DFF3FF] text-[#1189C4]'
                            : isSav
                            ? 'bg-[#E3F9EA] text-[#216E39]'
                            : 'bg-[#FFE8E8] text-[#D63B38]'
                        }`}
                      >
                        {isInc ? (
                          <ArrowUpRight className="w-5 h-5" />
                        ) : isSav ? (
                          <PiggyBank className="w-5 h-5" />
                        ) : (
                          <ArrowDownRight className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-numeral font-black text-sm text-[#263238] truncate">
                          {tx.description}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6B75] font-semibold mt-0.5">
                          <span>{formatDateID(tx.date)}</span>
                          <span>·</span>
                          <span>{tx.category}</span>
                          {tx.needOrWant && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-numeral font-black ${
                                tx.needOrWant === 'kebutuhan'
                                  ? 'bg-[#E3F9EA] text-[#1F5E34]'
                                  : 'bg-[#FFF0DC] text-[#B85605]'
                              }`}
                            >
                              {tx.needOrWant === 'kebutuhan' ? 'Kebutuhan' : 'Keinginan'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`font-numeral font-black text-base ${
                        isInc
                          ? 'text-[#1189C4]'
                          : isSav
                          ? 'text-[#216E39]'
                          : 'text-[#D63B38]'
                      }`}
                    >
                      {isInc ? '+' : isSav ? '🐷 ' : '-'}
                      {formatRupiah(tx.amount)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </TactileCard>
      </div>

      {/* Modal: Add Income / Expense */}
      <Modal
        open={Boolean(txModalMode)}
        onClose={() => setTxModalMode(null)}
        title={txModalMode === 'income' ? 'Catat Pemasukan Virtual' : 'Catat Pengeluaran Virtual'}
      >
        <form onSubmit={handleSaveTx} className="space-y-4">
          <div>
            <label className="block text-xs font-numeral font-black mb-1">Keterangan</label>
            <input
              type="text"
              value={txDesc}
              onChange={(e) => setTxDesc(e.target.value)}
              placeholder={
                txModalMode === 'income'
                  ? 'Misal: Hadiah membantu Ibu'
                  : 'Misal: Beli penggaris & buku tulis'
              }
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] focus:border-[#FF8A24] focus:outline-none text-sm font-semibold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-numeral font-black mb-1">Nominal (Rp)</label>
              <input
                type="number"
                min={500}
                step={500}
                value={txAmount}
                onChange={(e) => setTxAmount(e.target.value)}
                placeholder="10000"
                className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] focus:border-[#FF8A24] focus:outline-none text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-numeral font-black mb-1">Kategori</label>
              <select
                value={txCategory}
                onChange={(e) => setTxCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] focus:border-[#FF8A24] focus:outline-none text-sm font-semibold"
              >
                {txModalMode === 'income' ? (
                  <>
                    <option value="Uang Saku">Uang Saku</option>
                    <option value="Hadiah">Hadiah</option>
                    <option value="Wirausaha">Hasil Wirausaha</option>
                  </>
                ) : (
                  <>
                    <option value="Sekolah">Sekolah</option>
                    <option value="Makanan">Makanan</option>
                    <option value="Jajan">Jajan / Camilan</option>
                    <option value="Mainan">Mainan / Hobi</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {txModalMode === 'expense' && (
            <div>
              <span className="block text-xs font-numeral font-black mb-1.5">
                Termasuk Kebutuhan atau Keinginan?
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setTxNature('kebutuhan')}
                  className={`p-3 rounded-2xl border-2 text-xs font-numeral font-black cursor-pointer ${
                    txNature === 'kebutuhan'
                      ? 'bg-[#E3F9EA] border-[#58CC7A] text-[#1F5E34]'
                      : 'bg-[#FFF9EF] border-[#EFE3CE] text-[#5A6B75]'
                  }`}
                >
                  ✅ Kebutuhan Penting
                </button>
                <button
                  type="button"
                  onClick={() => setTxNature('keinginan')}
                  className={`p-3 rounded-2xl border-2 text-xs font-numeral font-black cursor-pointer ${
                    txNature === 'keinginan'
                      ? 'bg-[#FFF0DC] border-[#FF8A24] text-[#B85605]'
                      : 'bg-[#FFF9EF] border-[#EFE3CE] text-[#5A6B75]'
                  }`}
                >
                  🎁 Keinginan
                </button>
              </div>
            </div>
          )}

          {txError && (
            <div className="p-3 rounded-xl bg-[#FFE8E8] border border-[#FF5E5B] text-xs font-bold text-[#B82522]">
              {txError}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <TactileButton type="button" variant="white" onClick={() => setTxModalMode(null)}>
              Batal
            </TactileButton>
            <TactileButton type="submit" variant={txModalMode === 'income' ? 'green' : 'orange'}>
              Simpan Catatan
            </TactileButton>
          </div>
        </form>
      </Modal>

      {/* Modal: Deposit to Goal */}
      <Modal
        open={Boolean(goalDepositModalId)}
        onClose={() => setGoalDepositModalId(null)}
        title="Tambah Setoran Tabungan"
      >
        <form onSubmit={handleDepositSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-numeral font-black mb-1">
              Pilih Target Tabungan
            </label>
            <select
              value={goalDepositModalId ?? ''}
              onChange={(e) => setGoalDepositModalId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-sm font-semibold"
            >
              {state.savingsGoals.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.emoji} {g.title} ({formatRupiah(g.currentAmount)} / {formatRupiah(g.targetAmount)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-numeral font-black mb-1">Nominal Setoran (Rp)</label>
            <input
              type="number"
              min={1000}
              step={1000}
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-sm font-semibold"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-numeral font-black">Sumber Dana</span>
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="radio"
                checked={fromVirtualBalance}
                onChange={() => setFromVirtualBalance(true)}
                className="accent-[#36A658]"
              />
              <span>Dari Saldo Virtual ({formatRupiah(finance.virtualBalance)})</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="radio"
                checked={!fromVirtualBalance}
                onChange={() => setFromVirtualBalance(false)}
                className="accent-[#36A658]"
              />
              <span>Uang Tunai Celengan Rumah (Catat Setoran Baru)</span>
            </label>
          </div>

          {depositError && (
            <div className="p-3 rounded-xl bg-[#FFE8E8] border border-[#FF5E5B] text-xs font-bold text-[#B82522]">
              {depositError}
            </div>
          )}

          <div className="flex justify-end gap-2">
            <TactileButton
              type="button"
              variant="white"
              onClick={() => setGoalDepositModalId(null)}
            >
              Batal
            </TactileButton>
            <TactileButton type="submit" variant="green">
              <Coins className="w-4 h-4" />
              <span>Setor Tabungan</span>
            </TactileButton>
          </div>
        </form>
      </Modal>

      {/* Modal: Create New Savings Goal */}
      <Modal
        open={newGoalModalOpen}
        onClose={() => setNewGoalModalOpen(false)}
        title="Buat Target Tabungan Baru"
      >
        <form onSubmit={handleCreateGoal} className="space-y-4">
          <div>
            <label className="block text-xs font-numeral font-black mb-1">
              Nama Barang / Impian
            </label>
            <input
              type="text"
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              placeholder="Misal: Tas Sekolah Baru"
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-sm font-semibold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-numeral font-black mb-1">Target Nominal (Rp)</label>
              <input
                type="number"
                min={10000}
                step={5000}
                value={goalTarget}
                onChange={(e) => setGoalTarget(e.target.value)}
                placeholder="150000"
                className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-numeral font-black mb-1">Pilih Ikon</label>
              <select
                value={goalEmoji}
                onChange={(e) => setGoalEmoji(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-sm font-semibold"
              >
                <option value="🎒">🎒 Tas Sekolah</option>
                <option value="📚">📚 Buku Seri</option>
                <option value="⚽">⚽ Perlengkapan Olahraga</option>
                <option value="🎨">🎨 Alat Lukis</option>
                <option value="🎯">🎯 Target Khusus</option>
              </select>
            </div>
          </div>

          {goalError && (
            <div className="p-3 rounded-xl bg-[#FFE8E8] border border-[#FF5E5B] text-xs font-bold text-[#B82522]">
              {goalError}
            </div>
          )}

          <div className="flex justify-end gap-2">
            <TactileButton
              type="button"
              variant="white"
              onClick={() => setNewGoalModalOpen(false)}
            >
              Batal
            </TactileButton>
            <TactileButton type="submit" variant="orange">
              Simpan Target Baru
            </TactileButton>
          </div>
        </form>
      </Modal>
    </ChildShell>
  );
}
