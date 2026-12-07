import { AppState } from '@/types';
import { computeFinancialSummary, formatRupiah } from './format';

export interface ParentRecommendation {
  id: string;
  tag: string;
  tone: 'green' | 'orange' | 'blue';
  title: string;
  summary: string;
  actionTip: string;
}

export function generateParentRecommendations(state: AppState): ParentRecommendation[] {
  const recs: ParentRecommendation[] = [];
  const finance = computeFinancialSummary(state.transactions);
  const completedCount = state.child.completedLessonIds.length;
  const primaryGoal = state.savingsGoals[0];

  // 1. Saving behavior insight
  if (finance.totalSavings >= 75000) {
    recs.push({
      id: 'rec-saving',
      tag: 'Kebiasaan Menabung Baik',
      tone: 'green',
      title: `${state.child.name} konsisten menyisihkan tabungan`,
      summary: `Anak sudah cukup baik memahami konsep menabung dengan total ${formatRupiah(finance.totalSavings)} terkumpul${primaryGoal ? ` untuk "${primaryGoal.title}"` : ''}. Coba ajak anak berdiskusi mengenai perbedaan kebutuhan dan keinginan saat berbelanja bersama.`,
      actionTip: 'Berikan tantangan memilih 1 barang kebutuhan dan menunda 1 barang keinginan saat berkunjung ke toko akhir pekan ini.',
    });
  } else {
    recs.push({
      id: 'rec-saving-start',
      tag: 'Dorong Kebiasaan Menabung',
      tone: 'orange',
      title: 'Ajak anak menyisihkan uang saku di awal minggu',
      summary: `Total tabungan saat ini ${formatRupiah(finance.totalSavings)}. Mendorong anak menyisihkan minimal 20% uang saku di hari pertama sangat efektif membangun disiplin.`,
      actionTip: 'Gunakan tombol "Beri Apresiasi Tabungan" di menu Target Tabungan untuk memotivasi setoran anak.',
    });
  }

  // 2. Entrepreneurship Lab insight
  if (state.entrepreneurHistory.length > 0) {
    const latestRun = state.entrepreneurHistory[0];
    if (latestRun.profit > 0) {
      recs.push({
        id: 'rec-ent-profit',
        tag: 'Jiwa Wirausaha Tumbuh',
        tone: 'blue',
        title: `Berhasil meraih laba ${formatRupiah(latestRun.profit)} di simulasi ${latestRun.businessName}`,
        summary: `Anak sudah mempraktikkan cara menghitung modal (${formatRupiah(latestRun.capital)}), menentukan harga jual, dan memperoleh pendapatan ${formatRupiah(latestRun.revenue)}.`,
        actionTip: 'Tanyakan kepada anak bagaimana cara membagi hasil laba antara modal berputar dan tabungan impian.',
      });
    } else {
      recs.push({
        id: 'rec-ent-loss',
        tag: 'Belajar Evaluasi Harga',
        tone: 'orange',
        title: `Perlu pendampingan strategi harga di ${latestRun.businessName}`,
        summary: `Pada percobaan terakhir di Mini Entrepreneur Lab, simulasi mencatat selisih ${formatRupiah(latestRun.profit)}. Ini momen baik untuk belajar hubungan harga jual dan minat pembeli.`,
        actionTip: 'Dampingi anak mencoba ulang simulasi dengan harga jual yang sedikit lebih terjangkau.',
      });
    }
  } else {
    recs.push({
      id: 'rec-ent-try',
      tag: 'Rekomendasi Fitur',
      tone: 'blue',
      title: 'Ajak anak mencoba Mini Entrepreneur Lab',
      summary: `Anak telah menyelesaikan ${completedCount} dari 20 pelajaran, tetapi belum mencoba simulasi usaha virtual.`,
      actionTip: 'Sarankan anak menjalankan skenario "Es Jeruk Segar" agar mengenal konsep modal, harga jual, dan laba secara praktis.',
    });
  }

  // 3. Impulse & Dilemma Decision-Making insight
  if (state.impulseHistory.length > 0 || state.dilemmaHistory.length > 0) {
    const wiseImpulse = state.impulseHistory.filter((i) => i.isWiseChoice).length;
    const totalImpulse = state.impulseHistory.length;
    const avgDilemma =
      state.dilemmaHistory.length > 0
        ? Math.round(
            state.dilemmaHistory.reduce((acc, d) => acc + d.bijakScore, 0) / state.dilemmaHistory.length,
          )
        : null;

    recs.push({
      id: 'rec-decisions',
      tag: 'Pengambilan Keputusan',
      tone: wiseImpulse >= totalImpulse / 2 ? 'green' : 'orange',
      title: 'Perkembangan pengendalian belanja & dilema keuangan',
      summary: `Tercatat ${totalImpulse} simulasi kendali impuls (${wiseImpulse} pilihan prioritas tabungan/kebutuhan)${avgDilemma !== null ? ` dan rata-rata skor bijak ${avgDilemma}/100 di Money Dilemma Lab` : ''}.`,
      actionTip: 'Bahas satu skenario dilema keuangan bersama anak sebelum tidur untuk memperkuat nalar sebab-akibat.',
    });
  } else {
    recs.push({
      id: 'rec-needs-wants',
      tag: 'Latihan Harian',
      tone: 'orange',
      title: 'Latih kendali belanja impulsif lewat simulasi interaktif',
      summary: `Dari catatan pengeluaran anak (${formatRupiah(finance.needsExpense)} kebutuhan vs ${formatRupiah(finance.wantsExpense)} keinginan), simulasi Impulse Control Lab dapat membantu mempertajam prioritas.`,
      actionTip: 'Minta anak mencoba tantangan uang saku Rp20.000 di Impulse Control Lab.',
    });
  }

  return recs;
}
