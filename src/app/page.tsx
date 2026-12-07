'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  FileBarChart2,
  Lock,
  Mail,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatRupiah } from '@/lib/format';
import { computeFinancialSummary } from '@/lib/format';
import { KakPesiarMascot } from '@/components/mascots/KakPesiarMascot';
import { SiKoinMascot } from '@/components/mascots/SiKoinMascot';
import { TactileButton } from '@/components/ui/TactileButton';
import { TactileCard } from '@/components/ui/TactileCard';
import { SpeechBubble } from '@/components/ui/SpeechBubble';

const MVP_FEATURES = [
  {
    title: 'Mini Entrepreneur Lab',
    desc: 'Simulasi usaha virtual: hitung modal, harga jual, pendapatan, dan laba.',
    icon: Store,
    tone: 'bg-[#FFF0DC] text-[#D96809] border-[#FFD09B]',
  },
  {
    title: 'Impulse Control Lab',
    desc: 'Latihan menahan belanja impulsif dan melihat dampaknya ke target tabungan.',
    icon: ShieldCheck,
    tone: 'bg-[#E3F9EA] text-[#216E39] border-[#ACE8BF]',
  },
  {
    title: 'Money Dilemma Lab',
    desc: 'Skenario dilema keuangan sehari-hari dengan konsekuensi bercabang yang aman.',
    icon: Scale,
    tone: 'bg-[#DFF3FF] text-[#114F73] border-[#A6DDFB]',
  },
  {
    title: 'Dashboard Keuangan',
    desc: 'Pantau saldo virtual, catat pemasukan & pengeluaran, serta kejar target tabungan.',
    icon: Wallet,
    tone: 'bg-[#FFF9DB] text-[#8A6100] border-[#FFE38E]',
  },
  {
    title: 'Progress Report Orang Tua',
    desc: 'Pantau perkembangan belajar, kebiasaan menabung, dan riwayat keputusan anak.',
    icon: FileBarChart2,
    tone: 'bg-white text-[#263238] border-[#EFE3CE]',
  },
];

export default function LandingLoginPage() {
  const router = useRouter();
  const { state, loginDemo, resetDemoData } = useApp();
  const finance = computeFinancialSummary(state.transactions);

  const [email, setEmail] = useState('anak@pesiarkoin.demo');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const [resetNotice, setResetNotice] = useState(false);

  const handleQuickEnter = (role: 'anak' | 'orangtua') => {
    loginDemo(role);
    router.push(role === 'anak' ? '/anak' : '/orangtua');
  };

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const normalized = email.trim().toLowerCase();
    if (!normalized || !password.trim()) {
      setError('Mohon isi email demo dan kata sandi terlebih dahulu.');
      return;
    }
    if (password !== 'demo123') {
      setError('Kata sandi demo tidak sesuai. Gunakan "demo123".');
      return;
    }
    if (normalized === 'anak@pesiarkoin.demo') {
      handleQuickEnter('anak');
      return;
    }
    if (normalized === 'orangtua@pesiarkoin.demo') {
      handleQuickEnter('orangtua');
      return;
    }
    setError('Gunakan akun demo anak@pesiarkoin.demo atau orangtua@pesiarkoin.demo.');
  };

  const handleReset = () => {
    resetDemoData();
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#263238] flex flex-col">
      {/* Top Navbar */}
      <header className="border-b-2 border-[#EFE3CE] bg-white/90 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/logo-official.png"
              alt="Logo Resmi Pesiar KOIN"
              width={64}
              height={42}
              className="w-12 sm:w-14 h-auto object-contain"
              priority
            />
            <div>
              <span className="font-display font-bold text-xl text-[#FF8A24] leading-none block">
                Pesiar KOIN
              </span>
              <span className="text-[11px] font-bold text-[#5A6B75]">
                Edukasi Literasi Keuangan Anak 7–17 Tahun
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFF9EF] hover:bg-[#FFF0DC] border-2 border-[#EFE3CE] text-xs font-numeral font-extrabold text-[#5A6B75] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Data Demo</span>
              <span className="sm:hidden">Reset</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        {resetNotice && (
          <div className="rounded-2xl bg-[#E3F9EA] border-2 border-[#58CC7A] px-4 py-3 text-sm font-numeral font-bold text-[#1F5E34] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Data demo berhasil dikembalikan ke kondisi awal (Adik Bintang · 850 XP · Rp75.000).
          </div>
        )}

        {/* Hero + Interactive Demo Access */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Story & Mascots */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF0DC] border-2 border-[#FF8A24] text-xs font-numeral font-black text-[#B85605]">
              <Sparkles className="w-4 h-4 text-[#FF8A24]" />
              MVP INTERAKTIF PKM-K · AKSES WEB TANPA INSTALASI
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263238] leading-[1.15]">
                Belajar Kelola Uang Jadi Petualangan Seru!
              </h1>
              <p className="text-base sm:text-lg font-semibold text-[#5A6B75] max-w-2xl">
                &ldquo;Menjelajahi Dunia Keuangan, Membangun Kebiasaan Finansial Sejak Dini.&rdquo;
              </p>
            </div>

            {/* Mascot Welcome Stage */}
            <TactileCard tone="cream" className="relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
                <div className="flex items-end gap-1 shrink-0">
                  <KakPesiarMascot size={92} mood="happy" />
                  <SiKoinMascot size={82} mood="excited" />
                </div>
                <SpeechBubble tail="left" tone="white" className="flex-1">
                  <p className="text-sm sm:text-base font-bold text-[#263238]">
                    &ldquo;Halo! Kami <span className="text-[#FF8A24]">Kak Pesiar</span> &amp;{' '}
                    <span className="text-[#D99B00]">Si Koin</span>. Ayo taklukkan misi menabung,
                    coba jualan di Mini Entrepreneur Lab, dan pantau progresnya bersama Orang Tua!&rdquo;
                  </p>
                </SpeechBubble>
              </div>
            </TactileCard>

            {/* Quick 1-Click Role Switcher Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TactileCard tone="orange" interactive onClick={() => handleQuickEnter('anak')}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-11 h-11 rounded-2xl bg-white border-2 border-[#FFD09B] flex items-center justify-center text-2xl">
                      {state.child.avatarEmoji}
                    </span>
                    <div>
                      <div className="text-[11px] font-numeral font-black uppercase text-[#B85605]">
                        Mode Anak (7–17 Thn)
                      </div>
                      <div className="font-display text-lg font-bold text-[#263238]">
                        {state.child.name}
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-numeral font-black text-[#D96809]">
                    {state.child.xp} XP
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#5A6B75] mt-3">
                  Jalur belajar 7 modul, 3 Lab Simulasi, misi harian, dan catatan tabungan{' '}
                  {formatRupiah(finance.virtualBalance)}.
                </p>
                <div className="mt-4">
                  <TactileButton variant="orange" size="sm" fullWidth>
                    <span>Masuk sebagai Anak</span>
                    <ArrowRight className="w-4 h-4" />
                  </TactileButton>
                </div>
              </TactileCard>

              <TactileCard tone="blue" interactive onClick={() => handleQuickEnter('orangtua')}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-11 h-11 rounded-2xl bg-white border-2 border-[#A6DDFB] flex items-center justify-center text-[#1189C4]">
                      <UserCheck className="w-6 h-6" />
                    </span>
                    <div>
                      <div className="text-[11px] font-numeral font-black uppercase text-[#1189C4]">
                        Mode Orang Tua
                      </div>
                      <div className="font-display text-lg font-bold text-[#263238]">
                        {state.parent.name}
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-numeral font-black text-[#1189C4]">
                    Sinkron
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#5A6B75] mt-3">
                  Pantau aktivitas belajar, grafik XP mingguan, kebiasaan menabung, dan laporan
                  cetak anak.
                </p>
                <div className="mt-4">
                  <TactileButton variant="blue" size="sm" fullWidth>
                    <span>Masuk sebagai Orang Tua</span>
                    <ArrowRight className="w-4 h-4" />
                  </TactileButton>
                </div>
              </TactileCard>
            </div>
          </div>

          {/* Right Simulated Login Card */}
          <div className="lg:col-span-5">
            <TactileCard tone="white" className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h2 className="font-display text-2xl font-bold text-[#263238]">
                  Masuk Akun Demo
                </h2>
                <span className="px-2.5 py-1 rounded-full bg-[#E3F9EA] border border-[#ACE8BF] text-[11px] font-numeral font-black text-[#1F5E34]">
                  Simulasi Lokal
                </span>
              </div>
              <p className="text-xs font-semibold text-[#5A6B75] mb-5">
                Perubahan aktivitas anak di browser ini langsung tersinkron ke dashboard orang tua.
              </p>

              {/* Quick Autofill Credentials */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('anak@pesiarkoin.demo');
                    setPassword('demo123');
                    setError('');
                  }}
                  className={`px-3 py-2 rounded-xl border-2 text-xs font-numeral font-extrabold cursor-pointer transition-colors ${
                    email === 'anak@pesiarkoin.demo'
                      ? 'bg-[#FFF0DC] border-[#FF8A24] text-[#B85605]'
                      : 'bg-[#FFF9EF] border-[#EFE3CE] text-[#5A6B75]'
                  }`}
                >
                  Isi Akun Anak
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('orangtua@pesiarkoin.demo');
                    setPassword('demo123');
                    setError('');
                  }}
                  className={`px-3 py-2 rounded-xl border-2 text-xs font-numeral font-extrabold cursor-pointer transition-colors ${
                    email === 'orangtua@pesiarkoin.demo'
                      ? 'bg-[#DFF3FF] border-[#1CB0F6] text-[#114F73]'
                      : 'bg-[#FFF9EF] border-[#EFE3CE] text-[#5A6B75]'
                  }`}
                >
                  Isi Akun Orang Tua
                </button>
              </div>

              <form onSubmit={handleFormLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-numeral font-extrabold text-[#263238] mb-1.5"
                  >
                    Username / Email Demo
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#5A6B75] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="demo-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="anak@pesiarkoin.demo"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] focus:border-[#FF8A24] focus:outline-none text-sm font-semibold text-[#263238]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-password"
                    className="block text-xs font-numeral font-extrabold text-[#263238] mb-1.5"
                  >
                    Kata Sandi Demo
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#5A6B75] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="demo-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="demo123"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] focus:border-[#FF8A24] focus:outline-none text-sm font-semibold text-[#263238]"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#FFE8E8] border-2 border-[#FF5E5B] px-3 py-2 text-xs font-bold text-[#B82522]"
                  >
                    {error}
                  </div>
                )}

                <TactileButton type="submit" variant="green" size="lg" fullWidth>
                  <span>Mulai Jelajah Pesiar KOIN</span>
                  <ArrowRight className="w-5 h-5" />
                </TactileButton>
              </form>

              <div className="mt-5 p-3.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] text-xs space-y-1.5">
                <div className="font-numeral font-black text-[#263238]">
                  Kredensial Demo Simulasi:
                </div>
                <div className="text-[#5A6B75]">
                  <span className="font-bold text-[#B85605]">Anak:</span>{' '}
                  <code>anak@pesiarkoin.demo</code> / <code>demo123</code>
                </div>
                <div className="text-[#5A6B75]">
                  <span className="font-bold text-[#1189C4]">Orang Tua:</span>{' '}
                  <code>orangtua@pesiarkoin.demo</code> / <code>demo123</code>
                </div>
              </div>
            </TactileCard>
          </div>
        </section>

        {/* 5 MVP Features Showcase */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#263238]">
                5 Fitur Utama MVP Pesiar KOIN
              </h2>
              <p className="text-sm text-[#5A6B75] font-medium">
                Dirancang sesuai proposal PKM-K untuk pembelajaran praktik dan pantauan orang tua.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {MVP_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`rounded-2xl border-2 border-b-4 p-4 ${feat.tone} flex flex-col justify-between gap-3`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white/90 border border-black/10 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-numeral font-black text-xs opacity-70">0{idx + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base leading-snug">{feat.title}</h3>
                    <p className="text-xs opacity-85 mt-1 leading-relaxed font-medium">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#EFE3CE] bg-white py-4 px-4 sm:px-6 text-center text-xs font-semibold text-[#5A6B75]">
        Pesiar KOIN MVP · Platform Edukasi Literasi Keuangan Anak &amp; Remaja (7–17 Tahun) · Data
        simulasi disimpan di LocalStorage browser.
      </footer>
    </div>
  );
}
