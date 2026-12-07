'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, RotateCcw, Settings, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ParentShell } from '@/components/layout/ParentShell';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { Modal } from '@/components/ui/Modal';

export default function ParentSettingsPage() {
  const router = useRouter();
  const { state, updateParentSettings, resetDemoData, switchRole } = useApp();

  const [childName, setChildName] = useState(state.child.name);
  const [childAge, setChildAge] = useState(String(state.child.age));
  const [dailyXpTarget, setDailyXpTarget] = useState(String(state.child.dailyXpTarget));
  const [weeklyReminder, setWeeklyReminder] = useState(state.parent.weeklyReportReminder);
  const [savedNotice, setSavedNotice] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateParentSettings({
      childName: childName.trim() || state.child.name,
      childAge: Math.max(7, Math.min(17, Number(childAge) || 10)),
      dailyXpTarget: Math.max(20, Math.min(300, Number(dailyXpTarget) || 60)),
      weeklyReportReminder: weeklyReminder,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleConfirmReset = () => {
    resetDemoData();
    setChildName('Adik Bintang');
    setChildAge('10');
    setDailyXpTarget('60');
    setWeeklyReminder(true);
    setResetModalOpen(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <ParentShell>
      <div className="space-y-6">
        <TactileCard tone="white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#DFF3FF] border-2 border-[#A6DDFB] flex items-center justify-center text-[#1189C4]">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#263238]">
                Pengaturan Akun &amp; Demo
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#5A6B75]">
                Atur profil anak, target belajar harian, serta kelola penyimpanan demo LocalStorage.
              </p>
            </div>
          </div>
        </TactileCard>

        {savedNotice && (
          <div className="rounded-2xl bg-[#E3F9EA] border-2 border-[#58CC7A] px-4 py-3 text-sm font-numeral font-bold text-[#1F5E34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Perubahan pengaturan berhasil disimpan ke penyimpanan lokal!</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <TactileCard tone="white" className="lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-[#263238] mb-4">
              Profil Anak &amp; Preferensi Belajar
            </h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-numeral font-black mb-1">Nama Anak</label>
                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-numeral font-black mb-1">
                    Usia Anak (7–17 Tahun)
                  </label>
                  <input
                    type="number"
                    min={7}
                    max={17}
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-numeral font-black mb-1">
                    Target XP Harian
                  </label>
                  <input
                    type="number"
                    min={20}
                    max={300}
                    step={10}
                    value={dailyXpTarget}
                    onChange={(e) => setDailyXpTarget(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-sm font-semibold"
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] cursor-pointer">
                <input
                  type="checkbox"
                  checked={weeklyReminder}
                  onChange={(e) => setWeeklyReminder(e.target.checked)}
                  className="accent-[#1189C4] w-4 h-4"
                />
                <div>
                  <div className="font-numeral font-black text-sm text-[#263238]">
                    Pengingat Laporan Mingguan
                  </div>
                  <div className="text-xs font-medium text-[#5A6B75]">
                    Tampilkan ringkasan mingguan perkembangan literasi keuangan anak.
                  </div>
                </div>
              </label>

              <TactileButton type="submit" variant="blue" size="md">
                Simpan Pengaturan
              </TactileButton>
            </form>
          </TactileCard>

          <div className="lg:col-span-5 space-y-5">
            <TactileCard tone="cream" className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#263238]">
                Akses Cepat Mode Demo
              </h2>
              <p className="text-xs font-semibold text-[#5A6B75] leading-relaxed">
                Gunakan tombol di bawah ini saat mendemonstrasikan alur berpindah antara tampilan
                Anak dan Orang Tua.
              </p>
              <div className="text-xs space-y-1 bg-white p-3 rounded-2xl border border-[#EFE3CE]">
                <div>
                  <span className="font-bold">Akun Anak:</span>{' '}
                  <code>anak@pesiarkoin.demo</code>
                </div>
                <div>
                  <span className="font-bold">Akun Orang Tua:</span>{' '}
                  <code>orangtua@pesiarkoin.demo</code>
                </div>
                <div>
                  <span className="font-bold">Password:</span> <code>demo123</code>
                </div>
              </div>
              <TactileButton
                variant="orange"
                fullWidth
                onClick={() => {
                  switchRole('anak');
                  router.push('/anak');
                }}
              >
                <Sparkles className="w-4 h-4" />
                <span>Masuk ke Mode Anak ({state.child.name})</span>
              </TactileButton>
            </TactileCard>

            <TactileCard tone="coral" className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#9B201E]">Reset Data Demo</h2>
              <p className="text-xs font-semibold text-[#263238]">
                Kembalikan XP, koin, progres pelajaran (8/20), transaksi (Rp75.000), dan riwayat
                simulasi ke kondisi awal sebelum presentasi.
              </p>
              <TactileButton
                variant="coral"
                fullWidth
                onClick={() => setResetModalOpen(true)}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Semua Data Demo</span>
              </TactileButton>
            </TactileCard>
          </div>
        </div>
      </div>

      <Modal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title="Konfirmasi Reset Data Demo"
        maxWidthClass="max-w-sm"
      >
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#5A6B75]">
            Seluruh transaksi baru, simulasi lab, dan tambahan XP akan dikembalikan ke data awal
            demo (Adik Bintang · 850 XP · Rp75.000). Lanjutkan?
          </p>
          <div className="flex justify-end gap-2">
            <TactileButton variant="white" onClick={() => setResetModalOpen(false)}>
              Batal
            </TactileButton>
            <TactileButton variant="coral" onClick={handleConfirmReset}>
              Ya, Reset Sekarang
            </TactileButton>
          </div>
        </div>
      </Modal>
    </ParentShell>
  );
}
