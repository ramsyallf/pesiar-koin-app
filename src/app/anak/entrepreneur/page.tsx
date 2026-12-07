'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Coins,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Store,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  ENTREPRENEUR_BUSINESSES,
  STARTING_VIRTUAL_CAPITAL,
  SimulationOutcome,
  simulateEntrepreneurSales,
} from '@/data/entrepreneurData';
import { formatDateID, formatRupiah } from '@/lib/format';
import { ChildShell } from '@/components/layout/ChildShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { KakPesiarMascot } from '@/components/mascots/KakPesiarMascot';
import { SiKoinMascot } from '@/components/mascots/SiKoinMascot';
import { SpeechBubble } from '@/components/ui/SpeechBubble';

const STEP_LABELS = [
  '1. Pilih Usaha',
  '2. Tentukan Modal',
  '3. Harga Jual',
  '4. Simulasi Penjualan',
  '5. Hasil Usaha',
];

export default function MiniEntrepreneurLabPage() {
  const { state, recordEntrepreneurRun } = useApp();
  const [step, setStep] = useState<number>(1);
  const [selectedBizId, setSelectedBizId] = useState<string>('es-jeruk');
  const business =
    ENTREPRENEUR_BUSINESSES.find((b) => b.id === selectedBizId) ?? ENTREPRENEUR_BUSINESSES[0];

  const [capital, setCapital] = useState<number>(business.defaultCapital);
  const [sellingPrice, setSellingPrice] = useState<number>(business.defaultPrice);
  const [outcome, setOutcome] = useState<SimulationOutcome | null>(null);
  const [simProgress, setSimProgress] = useState<number>(0);
  const [rewardClaimed, setRewardClaimed] = useState<boolean>(false);

  const handleSelectBusiness = (bizId: string) => {
    const next = ENTREPRENEUR_BUSINESSES.find((b) => b.id === bizId) ?? ENTREPRENEUR_BUSINESSES[0];
    setSelectedBizId(bizId);
    setCapital(next.defaultCapital);
    setSellingPrice(next.defaultPrice);
    setOutcome(null);
    setRewardClaimed(false);
  };

  const unitsPrepared = Math.max(1, Math.floor(capital / business.unitCost));
  const actualCapitalUsed = unitsPrepared * business.unitCost;

  // Step 4 animated simulation effect
  useEffect(() => {
    if (step !== 4) return;
    const result = simulateEntrepreneurSales(business, capital, sellingPrice);
    const interval = window.setInterval(() => {
      setSimProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          setOutcome(result);
          setStep(5);
          return 100;
        }
        return prev + 20;
      });
    }, 240);
    return () => window.clearInterval(interval);
  }, [step, business, capital, sellingPrice]);

  const handleClaimResult = () => {
    if (!outcome || rewardClaimed) return;
    setRewardClaimed(true);
    recordEntrepreneurRun({
      businessId: business.id,
      businessName: business.name,
      capital: outcome.capitalUsed,
      unitCost: business.unitCost,
      unitsPrepared: outcome.unitsPrepared,
      sellingPrice,
      unitsSold: outcome.unitsSold,
      revenue: outcome.revenue,
      profit: outcome.profit,
      explanation: outcome.educationalReason,
      xpEarned: outcome.xpEarned,
      coinsEarned: outcome.coinsEarned,
    });
  };

  const handleRestart = () => {
    setStep(1);
    setOutcome(null);
    setRewardClaimed(false);
    setSimProgress(0);
  };

  return (
    <ChildShell>
      <div className="space-y-6">
        {/* Header */}
        <TactileCard tone="orange">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-white border-2 border-[#FFD09B] flex items-center justify-center text-[#FF8A24] shrink-0">
                <Store className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[11px] font-numeral font-black uppercase text-[#B85605]">
                  Fitur 1 · Simulasi Wirausaha Virtual
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
                  Mini Entrepreneur Lab
                </h1>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border-2 border-[#FFD09B] font-numeral font-black text-sm text-[#263238]">
              <Coins className="w-4 h-4 text-[#E0AE1B]" />
              <span>Modal Tersedia: {formatRupiah(STARTING_VIRTUAL_CAPITAL)}</span>
            </div>
          </div>
        </TactileCard>

        {/* 5-Step Stepper */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const isCurrent = step === num;
            const isDone = step > num;
            return (
              <div
                key={label}
                className={`px-3.5 py-2 rounded-2xl border-2 text-xs font-numeral font-black whitespace-nowrap flex items-center gap-1.5 ${
                  isCurrent
                    ? 'bg-[#FF8A24] border-[#D96809] text-white'
                    : isDone
                    ? 'bg-[#E3F9EA] border-[#58CC7A] text-[#1F5E34]'
                    : 'bg-white border-[#EFE3CE] text-[#5A6B75]'
                }`}
              >
                {isDone && <Check className="w-3.5 h-3.5" />}
                <span>{label}</span>
              </div>
            );
          })}
        </div>

        {/* STEP 1: Choose Business */}
        {step === 1 && (
          <TactileCard tone="white" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-[#263238]">
                  Langkah 1: Pilih Ide Usahamu
                </h2>
                <p className="text-sm text-[#5A6B75] font-medium">
                  Pilih produk yang ingin kamu jual dengan modal virtual awal Rp50.000.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ENTREPRENEUR_BUSINESSES.map((biz) => {
                const selected = biz.id === selectedBizId;
                return (
                  <button
                    key={biz.id}
                    type="button"
                    onClick={() => handleSelectBusiness(biz.id)}
                    className={`text-left rounded-3xl border-2 border-b-4 p-5 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#FFF0DC] border-[#FF8A24] border-b-[#D96809]'
                        : 'bg-[#FFF9EF] border-[#EFE3CE] border-b-[#DEC9A8] hover:bg-[#FFF4DF]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-4xl">{biz.emoji}</span>
                      {selected && (
                        <span className="px-2.5 py-1 rounded-full bg-[#FF8A24] text-white text-[11px] font-numeral font-black">
                          Dipilih
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold mt-3 text-[#263238]">
                      {biz.name}
                    </h3>
                    <p className="text-xs text-[#5A6B75] font-medium mt-1 leading-relaxed">
                      {biz.tagline}
                    </p>
                    <div className="mt-4 pt-3 border-t border-black/10 text-xs font-numeral font-extrabold text-[#B85605]">
                      Biaya Bahan: {formatRupiah(biz.unitCost)} / {biz.unitLabel}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end">
              <TactileButton variant="green" size="lg" onClick={() => setStep(2)}>
                <span>Lanjut Atur Modal</span>
                <ArrowRight className="w-5 h-5" />
              </TactileButton>
            </div>
          </TactileCard>
        )}

        {/* STEP 2: Determine Capital */}
        {step === 2 && (
          <TactileCard tone="white" className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#263238]">
                Langkah 2: Tentukan Modal Produksi ({business.emoji} {business.name})
              </h2>
              <p className="text-sm text-[#5A6B75] font-medium">
                Dari modal awal {formatRupiah(STARTING_VIRTUAL_CAPITAL)}, berapa yang ingin kamu
                pakai untuk menyiapkan stok jualan?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
              <TactileCard tone="cream" className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-numeral font-black uppercase text-[#5A6B75]">
                    Modal Dipakai
                  </span>
                  <span className="font-numeral text-3xl font-black text-[#FF8A24]">
                    {formatRupiah(actualCapitalUsed)}
                  </span>
                </div>

                <input
                  type="range"
                  min={business.minCapital}
                  max={business.maxCapital}
                  step={business.capitalStep}
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  aria-label="Atur modal usaha"
                  className="w-full accent-[#FF8A24] cursor-pointer"
                />

                <div className="flex items-center justify-between gap-2">
                  <TactileButton
                    variant="white"
                    size="sm"
                    disabled={capital <= business.minCapital}
                    onClick={() => setCapital((c) => Math.max(business.minCapital, c - business.capitalStep))}
                  >
                    <Minus className="w-4 h-4" />
                    Kurangi
                  </TactileButton>
                  <span className="text-xs font-bold text-[#5A6B75]">
                    Sisa Kas Cadangan: {formatRupiah(STARTING_VIRTUAL_CAPITAL - actualCapitalUsed)}
                  </span>
                  <TactileButton
                    variant="white"
                    size="sm"
                    disabled={capital >= business.maxCapital}
                    onClick={() => setCapital((c) => Math.min(business.maxCapital, c + business.capitalStep))}
                  >
                    <Plus className="w-4 h-4" />
                    Tambah
                  </TactileButton>
                </div>
              </TactileCard>

              <div className="space-y-3">
                <TactileCard tone="blue">
                  <div className="text-xs font-numeral font-black uppercase text-[#1189C4]">
                    Stok Siap Jual
                  </div>
                  <div className="font-numeral text-3xl font-black text-[#263238] mt-1">
                    {unitsPrepared} {business.unitLabel}
                  </div>
                  <div className="text-xs font-semibold text-[#5A6B75] mt-1">
                    Dihitung dari modal {formatRupiah(actualCapitalUsed)} ÷{' '}
                    {formatRupiah(business.unitCost)} per {business.unitLabel.toLowerCase()}.
                  </div>
                </TactileCard>

                <div className="flex items-center gap-3">
                  <KakPesiarMascot size={72} mood="happy" />
                  <SpeechBubble tail="left" tone="white" className="text-xs sm:text-sm flex-1">
                    &ldquo;Menyisakan uang cadangan itu bagus agar kalau ada bahan kurang, kamu masih
                    punya pegangan!&rdquo;
                  </SpeechBubble>
                </div>
              </div>
            </div>

            <div className="flex justify-between gap-3">
              <TactileButton variant="white" size="md" onClick={() => setStep(1)}>
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </TactileButton>
              <TactileButton variant="green" size="lg" onClick={() => setStep(3)}>
                <span>Lanjut Tentukan Harga Jual</span>
                <ArrowRight className="w-5 h-5" />
              </TactileButton>
            </div>
          </TactileCard>
        )}

        {/* STEP 3: Determine Selling Price */}
        {step === 3 && (
          <TactileCard tone="white" className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#263238]">
                Langkah 3: Tentukan Harga Jual per {business.unitLabel}
              </h2>
              <p className="text-sm text-[#5A6B75] font-medium">
                Biaya bahan per {business.unitLabel.toLowerCase()} adalah{' '}
                <span className="font-bold text-[#263238]">{formatRupiah(business.unitCost)}</span>.
                Pilih harga jual yang menguntungkan tapi tetap disukai pembeli!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
              <TactileCard tone="yellow" className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-numeral font-black uppercase text-[#8A6100]">
                    Harga Jual / {business.unitLabel}
                  </span>
                  <span className="font-numeral text-3xl font-black text-[#263238]">
                    {formatRupiah(sellingPrice)}
                  </span>
                </div>

                <input
                  type="range"
                  min={business.minPrice}
                  max={business.maxPrice}
                  step={business.priceStep}
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Number(e.target.value))}
                  aria-label="Atur harga jual"
                  className="w-full accent-[#FF8A24] cursor-pointer"
                />

                <div className="flex items-center justify-between gap-2">
                  <TactileButton
                    variant="white"
                    size="sm"
                    disabled={sellingPrice <= business.minPrice}
                    onClick={() =>
                      setSellingPrice((p) => Math.max(business.minPrice, p - business.priceStep))
                    }
                  >
                    <Minus className="w-4 h-4" />
                    Turunkan
                  </TactileButton>
                  <span className="text-xs font-numeral font-black text-[#8A6100]">
                    Margin/Unit: {formatRupiah(sellingPrice - business.unitCost)}
                  </span>
                  <TactileButton
                    variant="white"
                    size="sm"
                    disabled={sellingPrice >= business.maxPrice}
                    onClick={() =>
                      setSellingPrice((p) => Math.min(business.maxPrice, p + business.priceStep))
                    }
                  >
                    <Plus className="w-4 h-4" />
                    Naikkan
                  </TactileButton>
                </div>
              </TactileCard>

              <div className="space-y-3">
                <TactileCard
                  tone={
                    sellingPrice <= business.unitCost
                      ? 'coral'
                      : sellingPrice <= business.idealPrice + business.priceStep
                      ? 'green'
                      : 'orange'
                  }
                >
                  <div className="text-xs font-numeral font-black uppercase">
                    Analisis Harga Si Koin
                  </div>
                  <div className="font-display font-bold text-base mt-1">
                    {sellingPrice <= business.unitCost
                      ? 'Hati-hati! Harga belum menutup biaya bahan.'
                      : sellingPrice <= business.idealPrice
                      ? 'Harga ideal! Ramah pembeli dan menghasilkan laba sehat.'
                      : sellingPrice <= business.marketMaxPrice
                      ? 'Harga agak tinggi — beberapa pembeli mungkin berpikir ulang.'
                      : 'Terlalu mahal! Pembeli kemungkinan besar mencari toko lain.'}
                  </div>
                  <div className="text-xs font-semibold opacity-85 mt-1">
                    Potensi pendapatan maksimal jika semua {unitsPrepared} {business.unitLabel.toLowerCase()}{' '}
                    habis: {formatRupiah(unitsPrepared * sellingPrice)}
                  </div>
                </TactileCard>

                <div className="flex items-center gap-3">
                  <SiKoinMascot size={70} mood="thinking" />
                  <SpeechBubble tail="left" tone="white" className="text-xs sm:text-sm flex-1">
                    &ldquo;Ingat: Pendapatan − Modal = Keuntungan! Siap buka lapak sekarang?&rdquo;
                  </SpeechBubble>
                </div>
              </div>
            </div>

            <div className="flex justify-between gap-3">
              <TactileButton variant="white" size="md" onClick={() => setStep(2)}>
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </TactileButton>
              <TactileButton
                variant="orange"
                size="lg"
                onClick={() => {
                  setSimProgress(0);
                  setStep(4);
                }}
              >
                <Sparkles className="w-5 h-5" />
                <span>Buka Lapak &amp; Simulasikan Penjualan!</span>
              </TactileButton>
            </div>
          </TactileCard>
        )}

        {/* STEP 4: Simulating Sales */}
        {step === 4 && (
          <TactileCard tone="cream" className="py-12 text-center space-y-5">
            <div className="flex justify-center">
              <SiKoinMascot size={105} mood="excited" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#263238]">
              Lapak {business.name} Sedang Ramai!
            </h2>
            <p className="text-sm font-semibold text-[#5A6B75]">
              Menghitung jumlah pembeli dan mencatat pemasukan dari {unitsPrepared}{' '}
              {business.unitLabel.toLowerCase()}...
            </p>
            <div className="max-w-md mx-auto w-full bg-white rounded-full h-5 p-1 border-2 border-[#EFE3CE]">
              <div
                className="h-full rounded-full bg-[#FF8A24] transition-[width] duration-200"
                style={{ width: `${simProgress}%` }}
              />
            </div>
          </TactileCard>
        )}

        {/* STEP 5: Business Result */}
        {step === 5 && outcome && (
          <TactileCard tone="white" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#E3F9EA] border border-[#58CC7A] text-xs font-numeral font-black text-[#1F5E34]">
                  Laporan Akhir Usaha Virtual
                </span>
                <h2 className="font-display text-2xl font-bold text-[#263238] mt-1">
                  {business.emoji} Hasil Jualan {business.name}
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#DFF3FF] border-2 border-[#1CB0F6] text-xs font-numeral font-black text-[#114F73]">
                <Users className="w-4 h-4" />
                <span>
                  Terjual {outcome.unitsSold} dari {outcome.unitsPrepared} {business.unitLabel}
                </span>
              </div>
            </div>

            {/* Calculation Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <TactileCard tone="orange">
                <div className="text-xs font-numeral font-black uppercase text-[#B85605]">
                  Modal Dipakai
                </div>
                <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
                  {formatRupiah(outcome.capitalUsed)}
                </div>
                <div className="text-xs font-semibold text-[#5A6B75] mt-1">
                  {outcome.unitsPrepared} {business.unitLabel.toLowerCase()} ×{' '}
                  {formatRupiah(business.unitCost)}
                </div>
              </TactileCard>

              <TactileCard tone="blue">
                <div className="text-xs font-numeral font-black uppercase text-[#1189C4]">
                  Total Pendapatan
                </div>
                <div className="font-numeral text-2xl sm:text-3xl font-black text-[#263238] mt-1">
                  {formatRupiah(outcome.revenue)}
                </div>
                <div className="text-xs font-semibold text-[#5A6B75] mt-1">
                  {outcome.unitsSold} terjual × {formatRupiah(sellingPrice)}
                </div>
              </TactileCard>

              <TactileCard tone={outcome.profit >= 0 ? 'green' : 'coral'}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-numeral font-black uppercase">
                    {outcome.profit > 0
                      ? 'Keuntungan (Laba)'
                      : outcome.profit === 0
                      ? 'Balik Modal (Impas)'
                      : 'Kerugian'}
                  </span>
                  {outcome.profit >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-[#216E39]" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-[#B82522]" />
                  )}
                </div>
                <div className="font-numeral text-2xl sm:text-3xl font-black mt-1">
                  {outcome.profit > 0
                    ? `+${formatRupiah(outcome.profit)}`
                    : formatRupiah(outcome.profit)}
                </div>
                <div className="text-xs font-semibold opacity-85 mt-1">
                  Pendapatan − Modal = Hasil
                </div>
              </TactileCard>
            </div>

            {/* Educational Explanation */}
            <TactileCard tone="cream">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <SiKoinMascot size={82} mood={outcome.profit > 0 ? 'celebrating' : 'thinking'} />
                <div className="space-y-1.5 flex-1">
                  <div className="font-display font-bold text-lg text-[#263238]">
                    Mengapa hasilnya seperti ini?
                  </div>
                  <p className="text-sm font-semibold text-[#263238] leading-relaxed">
                    {outcome.demandComment} {outcome.educationalReason}
                  </p>
                </div>
              </div>
            </TactileCard>

            {/* Claim XP & Save to Balance */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t-2 border-[#EFE3CE]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFF0DC] border-2 border-[#FF8A24] font-numeral font-black text-sm text-[#B85605]">
                  <Zap className="w-4 h-4" />+{outcome.xpEarned} XP
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFF9DB] border-2 border-[#FFD65A] font-numeral font-black text-sm text-[#8A6100]">
                  <Coins className="w-4 h-4" />+{outcome.coinsEarned} Koin
                </span>
              </div>

              <div className="flex flex-wrap gap-3 w-full sm:w-auto">
                {!rewardClaimed ? (
                  <TactileButton
                    variant="green"
                    size="lg"
                    onClick={handleClaimResult}
                    className="flex-1 sm:flex-initial"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>
                      {outcome.profit > 0
                        ? `Simpan Laba +${formatRupiah(outcome.profit)} & Klaim Hadiah`
                        : 'Catat Simulasi & Klaim XP'}
                    </span>
                  </TactileButton>
                ) : (
                  <TactileButton variant="orange" size="lg" onClick={handleRestart}>
                    <RotateCcw className="w-4 h-4" />
                    <span>Coba Simulasi Usaha Lagi</span>
                  </TactileButton>
                )}
              </div>
            </div>
          </TactileCard>
        )}

        {/* Recent Simulation History */}
        {state.entrepreneurHistory.length > 0 && (
          <TactileCard tone="white">
            <h2 className="font-display text-lg font-bold text-[#263238] mb-3">
              Riwayat Simulasi Usahamu
            </h2>
            <div className="space-y-2.5">
              {state.entrepreneurHistory.slice(0, 5).map((run) => (
                <div
                  key={run.id}
                  className="p-3.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <div className="font-numeral font-black text-[#263238]">
                      {run.businessName} ({run.unitsSold}/{run.unitsPrepared} terjual @{' '}
                      {formatRupiah(run.sellingPrice)})
                    </div>
                    <div className="text-xs text-[#5A6B75] font-medium">
                      Modal {formatRupiah(run.capital)} · Pendapatan {formatRupiah(run.revenue)} ·{' '}
                      {formatDateID(run.timestamp)}
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full font-numeral font-black text-xs ${
                      run.profit > 0
                        ? 'bg-[#E3F9EA] text-[#1F5E34]'
                        : 'bg-[#FFE8E8] text-[#B82522]'
                    }`}
                  >
                    {run.profit >= 0 ? `+${formatRupiah(run.profit)}` : formatRupiah(run.profit)}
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
