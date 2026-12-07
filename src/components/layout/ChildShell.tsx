'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Award,
  Compass,
  Coins,
  Flame,
  Heart,
  Home,
  LogOut,
  Map,
  Scale,
  ShieldCheck,
  Store,
  UserCheck,
  Wallet,
  Zap,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getLevelInfo } from '@/lib/format';
import { Modal } from '@/components/ui/Modal';
import { TactileButton } from '@/components/ui/TactileButton';

const CHILD_NAV_ITEMS = [
  { href: '/anak', label: 'Beranda', icon: Home },
  { href: '/anak/belajar', label: 'Jalur Belajar', icon: Map },
  { href: '/anak/entrepreneur', label: 'Mini Entrepreneur Lab', icon: Store },
  { href: '/anak/impulse', label: 'Impulse Control Lab', icon: ShieldCheck },
  { href: '/anak/dilemma', label: 'Money Dilemma Lab', icon: Scale },
  { href: '/anak/keuangan', label: 'Keuangan Saya', icon: Wallet },
  { href: '/anak/prestasi', label: 'Prestasi Saya', icon: Award },
];

export const ChildShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { state, switchRole, logout, refillHearts } = useApp();
  const [labSheetOpen, setLabSheetOpen] = useState(false);
  const [heartModalOpen, setHeartModalOpen] = useState(false);

  const levelInfo = getLevelInfo(state.child.xp);

  const isActive = (href: string) => {
    if (href === '/anak') return pathname === '/anak';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isLabRoute =
    pathname.startsWith('/anak/entrepreneur') ||
    pathname.startsWith('/anak/impulse') ||
    pathname.startsWith('/anak/dilemma');

  const handleSwitchParent = () => {
    switchRole('orangtua');
    router.push('/orangtua');
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#263238] flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 bg-white border-r-2 border-[#EFE3CE] sticky top-0 h-screen p-5 justify-between">
        <div>
          <Link href="/anak" className="flex items-center gap-3 px-2 py-1.5 rounded-2xl hover:bg-[#FFF9EF]">
            <Image
              src="/assets/logo-official.png"
              alt="Logo Pesiar KOIN"
              width={52}
              height={34}
              className="w-12 h-auto object-contain"
              priority
            />
            <div>
              <div className="font-display font-bold text-lg leading-tight text-[#FF8A24]">
                Pesiar KOIN
              </div>
              <div className="text-[11px] font-bold text-[#5A6B75]">Petualangan Anak</div>
            </div>
          </Link>

          <nav className="mt-6 space-y-1.5" aria-label="Navigasi Anak">
            {CHILD_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-2xl font-numeral font-extrabold text-sm transition-colors duration-150 ${
                    active
                      ? 'bg-[#FFF0DC] text-[#D96809] border-2 border-[#FF8A24] border-b-4'
                      : 'text-[#5A6B75] hover:bg-[#FFF9EF] hover:text-[#263238] border-2 border-transparent'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-[#FF8A24]' : ''}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t-2 border-[#EFE3CE]">
          <button
            type="button"
            onClick={handleSwitchParent}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#DFF3FF] hover:bg-[#CBEBFF] border-2 border-[#A6DDFB] text-[#114F73] font-numeral font-extrabold text-xs cursor-pointer transition-colors"
          >
            <UserCheck className="w-4 h-4 text-[#1189C4]" />
            <span>Beralih ke Mode Orang Tua</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#FFF9EF] hover:bg-[#FFE8E8] border-2 border-[#EFE3CE] text-[#5A6B75] hover:text-[#D63B38] font-numeral font-bold text-xs cursor-pointer transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar / Ganti Akun</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 lg:pb-8">
        {/* Top Status Header */}
        <header className="sticky top-0 z-30 bg-[#FFF9EF]/95 backdrop-blur-sm border-b-2 border-[#EFE3CE] px-4 sm:px-6 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            {/* Greeting + Avatar */}
            <div className="flex items-center gap-3">
              <Link href="/anak" className="lg:hidden shrink-0">
                <Image
                  src="/assets/logo-official.png"
                  alt="Pesiar KOIN"
                  width={40}
                  height={28}
                  className="w-10 h-auto object-contain"
                />
              </Link>
              <div className="w-10 h-10 rounded-2xl bg-[#FFD65A] border-2 border-[#E0AE1B] flex items-center justify-center text-xl shadow-xs">
                {state.child.avatarEmoji}
              </div>
              <div>
                <div className="font-display font-bold text-base sm:text-lg leading-tight text-[#263238]">
                  Halo, {state.child.name}!
                </div>
                <div className="text-xs font-bold text-[#5A6B75]">
                  Level {levelInfo.level} · {levelInfo.title}
                </div>
              </div>
            </div>

            {/* Gamification Indicators */}
            <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
              <div
                title="Saldo Koin Reward"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF9DB] border-2 border-[#FFD65A] font-numeral font-black text-xs sm:text-sm text-[#8A6100]"
              >
                <Coins className="w-4 h-4 text-[#E0AE1B]" />
                <span>{state.child.coins}</span>
              </div>

              <div
                title="Total XP"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF0DC] border-2 border-[#FF8A24] font-numeral font-black text-xs sm:text-sm text-[#B85605]"
              >
                <Zap className="w-4 h-4 text-[#FF8A24] fill-[#FF8A24]" />
                <span>{state.child.xp} XP</span>
              </div>

              <div
                title="Streak Belajar Harian"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E3F9EA] border-2 border-[#58CC7A] font-numeral font-black text-xs sm:text-sm text-[#1F5E34]"
              >
                <Flame className="w-4 h-4 text-[#FF8A24] fill-[#FFD65A]" />
                <span>{state.child.streakDays} Hari</span>
              </div>

              <button
                type="button"
                onClick={() => setHeartModalOpen(true)}
                title="Nyawa Kuis (Klik untuk isi ulang)"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFE8E8] border-2 border-[#FF5E5B] font-numeral font-black text-xs sm:text-sm text-[#B82522] cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#FF5E5B] fill-[#FF5E5B]" />
                <span>
                  {state.child.hearts}/{state.child.maxHearts}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSwitchParent}
                className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#DFF3FF] border-2 border-[#1CB0F6] text-[11px] font-numeral font-black text-[#114F73] cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Ortu</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
          <div className="max-w-5xl mx-auto">{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi Bawah Anak"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t-2 border-[#EFE3CE] px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_16px_rgba(38,50,56,0.06)]"
      >
        <Link
          href="/anak"
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold ${
            isActive('/anak') ? 'text-[#FF8A24] bg-[#FFF0DC]' : 'text-[#5A6B75]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Beranda</span>
        </Link>
        <Link
          href="/anak/belajar"
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold ${
            isActive('/anak/belajar') ? 'text-[#FF8A24] bg-[#FFF0DC]' : 'text-[#5A6B75]'
          }`}
        >
          <Map className="w-5 h-5" />
          <span>Belajar</span>
        </Link>
        <button
          type="button"
          onClick={() => setLabSheetOpen(true)}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold cursor-pointer ${
            isLabRoute ? 'text-[#FF8A24] bg-[#FFF0DC]' : 'text-[#5A6B75]'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Lab</span>
        </button>
        <Link
          href="/anak/keuangan"
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold ${
            isActive('/anak/keuangan') ? 'text-[#FF8A24] bg-[#FFF0DC]' : 'text-[#5A6B75]'
          }`}
        >
          <Wallet className="w-5 h-5" />
          <span>Keuangan</span>
        </Link>
        <Link
          href="/anak/prestasi"
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold ${
            isActive('/anak/prestasi') ? 'text-[#FF8A24] bg-[#FFF0DC]' : 'text-[#5A6B75]'
          }`}
        >
          <Award className="w-5 h-5" />
          <span>Prestasi</span>
        </Link>
      </nav>

      {/* Mobile Lab Selector Drawer Modal */}
      <Modal
        open={labSheetOpen}
        onClose={() => setLabSheetOpen(false)}
        title="Pilih Lab Simulasi Keuangan"
      >
        <div className="space-y-3">
          <Link
            href="/anak/entrepreneur"
            onClick={() => setLabSheetOpen(false)}
            className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FFF0DC] border-2 border-[#FF8A24]"
          >
            <div className="w-11 h-11 rounded-xl bg-[#FF8A24] text-white flex items-center justify-center shrink-0">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <div className="font-numeral font-black text-sm">Mini Entrepreneur Lab</div>
              <div className="text-xs text-[#5A6B75]">Simulasi usaha virtual &amp; hitung laba</div>
            </div>
          </Link>
          <Link
            href="/anak/impulse"
            onClick={() => setLabSheetOpen(false)}
            className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#E3F9EA] border-2 border-[#58CC7A]"
          >
            <div className="w-11 h-11 rounded-xl bg-[#58CC7A] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-numeral font-black text-sm">Impulse Control Lab</div>
              <div className="text-xs text-[#5A6B75]">Latihan menahan belanja impulsif</div>
            </div>
          </Link>
          <Link
            href="/anak/dilemma"
            onClick={() => setLabSheetOpen(false)}
            className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#DFF3FF] border-2 border-[#1CB0F6]"
          >
            <div className="w-11 h-11 rounded-xl bg-[#1CB0F6] text-white flex items-center justify-center shrink-0">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <div className="font-numeral font-black text-sm">Money Dilemma Lab</div>
              <div className="text-xs text-[#5A6B75]">Skenario keputusan uang bercabang</div>
            </div>
          </Link>
          <div className="pt-2 border-t border-[#EFE3CE] flex gap-2">
            <TactileButton variant="blue" size="sm" fullWidth onClick={handleSwitchParent}>
              Mode Orang Tua
            </TactileButton>
            <TactileButton variant="white" size="sm" fullWidth onClick={handleLogout}>
              Keluar
            </TactileButton>
          </div>
        </div>
      </Modal>

      {/* Hearts Refill Modal */}
      <Modal
        open={heartModalOpen}
        onClose={() => setHeartModalOpen(false)}
        title="Nyawa Belajar & Kuis"
        maxWidthClass="max-w-sm"
      >
        <div className="text-center space-y-4">
          <div className="flex justify-center gap-2">
            {Array.from({ length: state.child.maxHearts }).map((_, idx) => (
              <Heart
                key={idx}
                className={`w-8 h-8 ${
                  idx < state.child.hearts
                    ? 'text-[#FF5E5B] fill-[#FF5E5B]'
                    : 'text-[#E5E5E5] fill-[#F3F3F3]'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-[#5A6B75]">
            {state.child.hearts === state.child.maxHearts
              ? 'Nyawa belajarmu penuh! Siap menaklukkan pelajaran dan kuis hari ini.'
              : 'Salah menjawab kuis mengurangi 1 nyawa. Kamu bisa mengisi ulang gratis kapan saja di mode latihan!'}
          </p>
          {state.child.hearts < state.child.maxHearts ? (
            <TactileButton
              variant="green"
              fullWidth
              onClick={() => {
                refillHearts();
                setHeartModalOpen(false);
              }}
            >
              <Sparkles className="w-4 h-4" />
              Isi Penuh Nyawa Gratis
            </TactileButton>
          ) : (
            <TactileButton variant="orange" fullWidth onClick={() => setHeartModalOpen(false)}>
              <X className="w-4 h-4 hidden" />
              Oke, Mengerti!
            </TactileButton>
          )}
        </div>
      </Modal>
    </div>
  );
};
