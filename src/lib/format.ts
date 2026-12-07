import { Transaction } from '@/types';

export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const absFormatted = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return rounded < 0 ? `-Rp${absFormatted}` : `Rp${absFormatted}`;
}

export function formatShortRupiah(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_000_000) {
    return `${sign}Rp${(abs / 1_000_000).toFixed(1).replace('.0', '')}jt`;
  }
  if (abs >= 1_000) {
    return `${sign}Rp${Math.round(abs / 1_000)}rb`;
  }
  return formatRupiah(amount);
}

const MONTHS_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

export function formatDateID(isoDate: string): string {
  const parts = isoDate.slice(0, 10).split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const monthName = MONTHS_ID[monthIdx] ?? 'Des';
  return `${day} ${monthName} ${year}`;
}

export function formatTimeID(isoTimestamp: string): string {
  if (isoTimestamp.length >= 16) {
    return isoTimestamp.slice(11, 16);
  }
  return '10:00';
}

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextLevelXp: number;
  progressPercent: number;
  xpToNext: number;
}

const LEVELS = [
  { level: 1, title: 'Penjelajah Baru', minXp: 0, nextLevelXp: 300 },
  { level: 2, title: 'Pengenal Koin', minXp: 300, nextLevelXp: 600 },
  { level: 3, title: 'Petualang Pemula', minXp: 600, nextLevelXp: 1200 },
  { level: 4, title: 'Penjaga Koin', minXp: 1200, nextLevelXp: 1800 },
  { level: 5, title: 'Ahli Finansial', minXp: 1800, nextLevelXp: 2500 },
];

export function getLevelInfo(xp: number): LevelInfo {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) {
      current = lvl;
    }
  }
  const span = current.nextLevelXp - current.minXp;
  const gained = Math.max(0, xp - current.minXp);
  const progressPercent = Math.min(100, Math.round((gained / span) * 100));
  const xpToNext = Math.max(0, current.nextLevelXp - xp);
  return {
    level: current.level,
    title: current.title,
    minXp: current.minXp,
    nextLevelXp: current.nextLevelXp,
    progressPercent,
    xpToNext,
  };
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpense: number;
  totalSavings: number;
  virtualBalance: number;
  needsExpense: number;
  wantsExpense: number;
}

export function computeFinancialSummary(transactions: Transaction[]): FinancialSummary {
  let totalIncome = 0;
  let totalExpense = 0;
  let totalSavings = 0;
  let needsExpense = 0;
  let wantsExpense = 0;

  for (const tx of transactions) {
    if (tx.type === 'income') {
      totalIncome += tx.amount;
    } else if (tx.type === 'expense') {
      totalExpense += tx.amount;
      if (tx.needOrWant === 'kebutuhan') {
        needsExpense += tx.amount;
      } else {
        wantsExpense += tx.amount;
      }
    } else if (tx.type === 'saving') {
      totalSavings += tx.amount;
    }
  }

  const virtualBalance = Math.max(0, totalIncome - totalExpense - totalSavings);

  return {
    totalIncome,
    totalExpense,
    totalSavings,
    virtualBalance,
    needsExpense,
    wantsExpense,
  };
}
