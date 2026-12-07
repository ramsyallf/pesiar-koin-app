'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Activity,
  Bell,
  ChevronDown,
  FileBarChart2,
  LayoutDashboard,
  LogOut,
  MoreHorizontal,
  PiggyBank,
  RotateCcw,
  Settings,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDateID, formatTimeID } from '@/lib/format';
import { Modal } from '@/components/ui/Modal';
import { TactileButton } from '@/components/ui/TactileButton';

const PARENT_NAV_ITEMS = [
  { href: '/orangtua', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/orangtua/laporan', label: 'Progress Report', icon: FileBarChart2 },
  { href: '/orangtua/aktivitas', label: 'Aktivitas Anak', icon: Activity },
  { href: '/orangtua/keuangan', label: 'Keuangan Anak', icon: Wallet },
  { href: '/orangtua/tabungan', label: 'Target Tabungan', icon: PiggyBank },
  { href: '/orangtua/pengaturan', label: 'Pengaturan', icon: Settings },
];

export const ParentShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { state, switchRole, logout, markNotificationsRead, resetDemoData } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

  const unreadCount = state.activities.filter((a) => !a.readByParent).length;

  const isActive = (href: string) => {
    if (href === '/orangtua') return pathname === '/orangtua';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSwitchChild = () => {
    switchRole('anak');
    router.push('/anak');
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#263238] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 bg-white border-r-2 border-[#EFE3CE] sticky top-0 h-screen p-5 justify-between">
        <div>
          <Link
            href="/orangtua"
            className="flex items-center gap-3 px-2 py-1.5 rounded-2xl hover:bg-[#FFF9EF]"
          >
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
              <div className="inline-block px-2 py-0.5 rounded-full bg-[#DFF3FF] text-[#114F73] text-[10px] font-numeral font-black uppercase">
                Portal Orang Tua
              </div>
            </div>
          </Link>

          <nav className="mt-6 space-y-1.5" aria-label="Navigasi Orang Tua">
            {PARENT_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-2xl font-numeral font-extrabold text-sm transition-colors duration-150 ${
                    active
                      ? 'bg-[#DFF3FF] text-[#114F73] border-2 border-[#1CB0F6] border-b-4'
                      : 'text-[#5A6B75] hover:bg-[#FFF9EF] hover:text-[#263238] border-2 border-transparent'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-[#1189C4]' : ''}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t-2 border-[#EFE3CE]">
          <button
            type="button"
            onClick={handleSwitchChild}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#FFF0DC] hover:bg-[#FFE3BE] border-2 border-[#FFAD58] text-[#B85605] font-numeral font-extrabold text-xs cursor-pointer transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#FF8A24]" />
            <span>Beralih ke Mode Anak</span>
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 lg:pb-8">
        {/* Top Header */}
        <header className="no-print sticky top-0 z-30 bg-[#FFF9EF]/95 backdrop-blur-sm border-b-2 border-[#EFE3CE] px-4 sm:px-6 py-3">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link href="/orangtua" className="lg:hidden shrink-0">
                <Image
                  src="/assets/logo-official.png"
                  alt="Pesiar KOIN"
                  width={40}
                  height={28}
                  className="w-10 h-auto object-contain"
                />
              </Link>
              <div>
                <div className="font-display font-bold text-base sm:text-lg leading-tight text-[#263238]">
                  Halo, {state.parent.name}
                </div>
                <div className="text-xs font-semibold text-[#5A6B75]">
                  Pengawasan Belajar &amp; Keuangan Keluarga
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Child Selector Pill */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border-2 border-[#EFE3CE] text-xs font-numeral font-extrabold">
                <span>{state.child.avatarEmoji}</span>
                <span>{state.child.name}</span>
                <span className="text-[#5A6B75] font-semibold">({state.child.age} Thn)</span>
                <span className="w-2 h-2 rounded-full bg-[#58CC7A]" title="Tersinkronisasi" />
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((o) => !o);
                    setAccountOpen(false);
                    if (!notifOpen && unreadCount > 0) {
                      markNotificationsRead();
                    }
                  }}
                  aria-label="Notifikasi aktivitas anak"
                  className="relative w-10 h-10 rounded-2xl bg-white border-2 border-[#EFE3CE] flex items-center justify-center text-[#263238] hover:bg-[#FFF4DF] cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[#FF5E5B] text-white text-[10px] font-numeral font-black flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl bg-white border-2 border-[#EFE3CE] shadow-xl p-3.5 z-50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-numeral font-black text-xs uppercase text-[#5A6B75]">
                        Aktivitas Terbaru Anak
                      </span>
                      <Link
                        href="/orangtua/aktivitas"
                        onClick={() => setNotifOpen(false)}
                        className="text-xs font-bold text-[#1189C4] hover:underline"
                      >
                        Lihat Semua
                      </Link>
                    </div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {state.activities.slice(0, 5).map((act) => (
                        <div
                          key={act.id}
                          className="p-2.5 rounded-xl bg-[#FFF9EF] border border-[#EFE3CE] text-xs"
                        >
                          <div className="font-bold text-[#263238]">{act.title}</div>
                          <div className="text-[#5A6B75] mt-0.5 line-clamp-2">{act.detail}</div>
                          <div className="text-[10px] text-[#5A6B75] mt-1">
                            {formatDateID(act.timestamp)} · {formatTimeID(act.timestamp)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Account Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen((o) => !o);
                    setNotifOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white border-2 border-[#EFE3CE] hover:bg-[#FFF4DF] text-xs font-numeral font-extrabold cursor-pointer"
                >
                  <span>Akun</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {accountOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border-2 border-[#EFE3CE] shadow-xl p-2 z-50 space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        handleSwitchChild();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FFF0DC] text-left text-xs font-bold text-[#B85605] cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Beralih ke Mode Anak</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        resetDemoData();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FFF9EF] text-left text-xs font-bold text-[#5A6B75] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Reset Data Demo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FFE8E8] text-left text-xs font-bold text-[#D63B38] cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Keluar</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Body */}
        <main className="flex-1 px-4 sm:px-6 py-5 sm:py-6 print-container">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi Bawah Orang Tua"
        className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t-2 border-[#EFE3CE] px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_16px_rgba(38,50,56,0.06)]"
      >
        <Link
          href="/orangtua"
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold ${
            isActive('/orangtua') ? 'text-[#1189C4] bg-[#DFF3FF]' : 'text-[#5A6B75]'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <Link
          href="/orangtua/laporan"
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold ${
            isActive('/orangtua/laporan') ? 'text-[#1189C4] bg-[#DFF3FF]' : 'text-[#5A6B75]'
          }`}
        >
          <FileBarChart2 className="w-5 h-5" />
          <span>Laporan</span>
        </Link>
        <Link
          href="/orangtua/aktivitas"
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold ${
            isActive('/orangtua/aktivitas') ? 'text-[#1189C4] bg-[#DFF3FF]' : 'text-[#5A6B75]'
          }`}
        >
          <Activity className="w-5 h-5" />
          <span>Aktivitas</span>
        </Link>
        <Link
          href="/orangtua/keuangan"
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold ${
            isActive('/orangtua/keuangan') ? 'text-[#1189C4] bg-[#DFF3FF]' : 'text-[#5A6B75]'
          }`}
        >
          <Wallet className="w-5 h-5" />
          <span>Keuangan</span>
        </Link>
        <button
          type="button"
          onClick={() => setMoreSheetOpen(true)}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[11px] font-numeral font-extrabold cursor-pointer ${
            isActive('/orangtua/tabungan') || isActive('/orangtua/pengaturan')
              ? 'text-[#1189C4] bg-[#DFF3FF]'
              : 'text-[#5A6B75]'
          }`}
        >
          <MoreHorizontal className="w-5 h-5" />
          <span>Lainnya</span>
        </button>
      </nav>

      {/* Mobile More Sheet */}
      <Modal
        open={moreSheetOpen}
        onClose={() => setMoreSheetOpen(false)}
        title="Menu Orang Tua Lainnya"
      >
        <div className="space-y-3">
          <Link
            href="/orangtua/tabungan"
            onClick={() => setMoreSheetOpen(false)}
            className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#E3F9EA] border-2 border-[#58CC7A]"
          >
            <PiggyBank className="w-5 h-5 text-[#36A658]" />
            <span className="font-numeral font-extrabold text-sm">Target Tabungan Anak</span>
          </Link>
          <Link
            href="/orangtua/pengaturan"
            onClick={() => setMoreSheetOpen(false)}
            className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE]"
          >
            <Settings className="w-5 h-5 text-[#5A6B75]" />
            <span className="font-numeral font-extrabold text-sm">Pengaturan &amp; Akun</span>
          </Link>
          <div className="pt-2 border-t border-[#EFE3CE] flex gap-2">
            <TactileButton variant="orange" size="sm" fullWidth onClick={handleSwitchChild}>
              Mode Anak
            </TactileButton>
            <TactileButton variant="white" size="sm" fullWidth onClick={handleLogout}>
              Keluar
            </TactileButton>
          </div>
        </div>
      </Modal>
    </div>
  );
};
