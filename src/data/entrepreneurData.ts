export interface BusinessOption {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  unitLabel: string;
  unitCost: number;
  defaultCapital: number;
  minCapital: number;
  maxCapital: number;
  capitalStep: number;
  minPrice: number;
  maxPrice: number;
  priceStep: number;
  idealPrice: number;
  marketMaxPrice: number;
  defaultPrice: number;
}

export const STARTING_VIRTUAL_CAPITAL = 50000;

export const ENTREPRENEUR_BUSINESSES: BusinessOption[] = [
  {
    id: 'es-jeruk',
    name: 'Es Jeruk Segar',
    emoji: '🍊',
    tagline: 'Minuman segar favorit teman sekolah saat istirahat siang!',
    unitLabel: 'Gelas',
    unitCost: 3000,
    defaultCapital: 30000,
    minCapital: 15000,
    maxCapital: 45000,
    capitalStep: 3000,
    minPrice: 2000,
    maxPrice: 10000,
    priceStep: 500,
    idealPrice: 5000,
    marketMaxPrice: 8000,
    defaultPrice: 5000,
  },
  {
    id: 'roti-bakar',
    name: 'Roti Bakar Cokelat',
    emoji: '🍞',
    tagline: 'Camilan hangat mengenyangkan dengan taburan cokelat keju.',
    unitLabel: 'Porsi',
    unitCost: 5000,
    defaultCapital: 35000,
    minCapital: 20000,
    maxCapital: 50000,
    capitalStep: 5000,
    minPrice: 4000,
    maxPrice: 14000,
    priceStep: 1000,
    idealPrice: 8000,
    marketMaxPrice: 12000,
    defaultPrice: 8000,
  },
  {
    id: 'gelang-kreatif',
    name: 'Gelang Kreatif Manik',
    emoji: '📿',
    tagline: 'Aksesori kerajinan tangan warna-warni karya sendiri.',
    unitLabel: 'Buah',
    unitCost: 4000,
    defaultCapital: 32000,
    minCapital: 16000,
    maxCapital: 48000,
    capitalStep: 4000,
    minPrice: 3000,
    maxPrice: 12000,
    priceStep: 1000,
    idealPrice: 7000,
    marketMaxPrice: 11000,
    defaultPrice: 7000,
  },
];

export interface SimulationOutcome {
  unitsPrepared: number;
  unitsSold: number;
  unsoldUnits: number;
  revenue: number;
  capitalUsed: number;
  profit: number;
  demandComment: string;
  educationalReason: string;
  xpEarned: number;
  coinsEarned: number;
}

export function simulateEntrepreneurSales(
  business: BusinessOption,
  capital: number,
  sellingPrice: number,
): SimulationOutcome {
  const unitsPrepared = Math.max(1, Math.floor(capital / business.unitCost));
  const capitalUsed = unitsPrepared * business.unitCost;

  // Compute realistic demand elasticity around idealPrice
  let demandRatio = 0.9;
  let demandComment = '';

  if (sellingPrice <= business.unitCost) {
    demandRatio = 1.0;
    demandComment = 'Pembeli langsung memborong karena harganya di bawah atau sama dengan biaya bahan!';
  } else if (sellingPrice <= business.idealPrice) {
    demandRatio = 0.92;
    demandComment = 'Harganya ramah di kantong teman-teman, hampir semua stok laris terjual!';
  } else if (sellingPrice <= business.idealPrice + business.priceStep * 2) {
    demandRatio = 0.65;
    demandComment = 'Sebagian pembeli mau membeli, namun ada juga yang merasa agak mahal.';
  } else if (sellingPrice <= business.marketMaxPrice) {
    demandRatio = 0.35;
    demandComment = 'Harganya cukup mahal bagi uang saku teman, jadi hanya sedikit yang membeli.';
  } else {
    demandRatio = 0.15;
    demandComment = 'Pembeli mengurungkan niat karena harganya jauh di atas harga pasar.';
  }

  const unitsSold = Math.max(1, Math.min(unitsPrepared, Math.round(unitsPrepared * demandRatio)));
  const unsoldUnits = Math.max(0, unitsPrepared - unitsSold);
  const revenue = unitsSold * sellingPrice;
  const profit = revenue - capitalUsed;

  let educationalReason = '';
  if (profit > 0) {
    educationalReason =
      `Usahamu meraih keuntungan ${profit >= 10000 ? 'besar' : 'positif'} karena harga jual Rp${sellingPrice.toLocaleString('id-ID')} lebih tinggi dari modal per ${business.unitLabel.toLowerCase()} (Rp${business.unitCost.toLocaleString('id-ID')}), sekaligus tetap terjangkau sehingga ${unitsSold} dari ${unitsPrepared} ${business.unitLabel.toLowerCase()} laku terjual!`;
  } else if (profit === 0) {
    educationalReason =
      `Usahamu mencapai titik impas (balik modal): total pendapatan tepat sama dengan modal bahan Rp${capitalUsed.toLocaleString('id-ID')}. Coba atur harga sedikit lebih tinggi atau tekan biaya bahan agar menghasilkan laba.`;
  } else if (sellingPrice <= business.unitCost) {
    educationalReason =
      `Meskipun semua ${unitsSold} ${business.unitLabel.toLowerCase()} habis terjual, kamu mengalami rugi karena harga jual (Rp${sellingPrice.toLocaleString('id-ID')}) tidak lebih tinggi dari modal bahan per unit (Rp${business.unitCost.toLocaleString('id-ID')}).`;
  } else {
    educationalReason =
      `Kamu mengalami rugi karena harga jual terlalu mahal sehingga hanya ${unitsSold} dari ${unitsPrepared} ${business.unitLabel.toLowerCase()} yang terjual. Total pendapatan belum cukup menutup modal Rp${capitalUsed.toLocaleString('id-ID')}.`;
  }

  return {
    unitsPrepared,
    unitsSold,
    unsoldUnits,
    revenue,
    capitalUsed,
    profit,
    demandComment,
    educationalReason,
    xpEarned: profit > 0 ? 60 : 40,
    coinsEarned: profit > 0 ? 30 : 15,
  };
}
