export interface ImpulseOption {
  id: string;
  label: string;
  emoji: string;
  price: number;
  categoryTag: 'Keinginan' | 'Kebutuhan' | 'Tabungan';
  isWise: boolean;
  savedContribution: number;
  consequenceTitle: string;
  consequenceDetail: string;
  goalImpactText: string;
  learningLesson: string;
  xpEarned: number;
  coinsEarned: number;
}

export interface ImpulseScenario {
  id: string;
  title: string;
  badgeLabel: string;
  pocketMoney: number;
  goalTitle: string;
  promptQuestion: string;
  storyContext: string;
  options: ImpulseOption[];
}

export const IMPULSE_SCENARIOS: ImpulseScenario[] = [
  {
    id: 'impulse-20k',
    title: 'Uang Saku Rp20.000 di Depan Toko',
    badgeLabel: 'Tantangan Utama',
    pocketMoney: 20000,
    goalTitle: 'Menabung untuk Membeli Sepeda',
    promptQuestion: 'Mana yang akan kamu pilih?',
    storyContext:
      'Kamu baru saja mendapat uang saku tambahan Rp20.000 dan sedang berjalan melewati deretan toko. Di pikiranmu ada target membeli sepeda baru!',
    options: [
      {
        id: 'opt-mainan',
        label: 'Mainan',
        emoji: '🤖',
        price: 15000,
        categoryTag: 'Keinginan',
        isWise: false,
        savedContribution: 5000,
        consequenceTitle: 'Kesenangan Sesaat, Target Sepeda Tertunda',
        consequenceDetail:
          'Mainan memang seru dimainkan hari ini, tetapi 75% uang sakumu langsung terpakai untuk keinginan. Sisa Rp5.000 saja yang bisa ditabung.',
        goalImpactText:
          'Progres target sepedamu hanya naik sangat sedikit (+Rp5.000) dan waktu mencapainya menjadi lebih lama.',
        learningLesson:
          'Belanja impulsif mengambil porsi besar dari uang yang sebenarnya bisa mempercepat impian utamamu.',
        xpEarned: 35,
        coinsEarned: 10,
      },
      {
        id: 'opt-camilan',
        label: 'Camilan',
        emoji: '🍩',
        price: 8000,
        categoryTag: 'Keinginan',
        isWise: false,
        savedContribution: 12000,
        consequenceTitle: 'Camilan Terasa Enak, Masih Ada Sisa untuk Tabungan',
        consequenceDetail:
          'Kamu mengeluarkan Rp8.000 untuk camilan di jalan. Untungnya pengeluaran ini tidak terlalu besar sehingga masih tersisa Rp12.000.',
        goalImpactText:
          'Jika sisa Rp12.000 langsung ditabung, target sepeda tetap maju, meski sedikit melambat dibanding menabung lebih dulu.',
        learningLesson:
          'Jajan sesekali boleh saja, asalkan nominalnya wajar dan sisanya tidak ikut habis.',
        xpEarned: 45,
        coinsEarned: 15,
      },
      {
        id: 'opt-buku',
        label: 'Buku',
        emoji: '📚',
        price: 10000,
        categoryTag: 'Kebutuhan',
        isWise: true,
        savedContribution: 10000,
        consequenceTitle: 'Kebutuhan Belajar Terpenuhi & Tabungan Bertambah!',
        consequenceDetail:
          'Membeli buku penunjang belajar Rp10.000 adalah keputusan bermanfaat, dan kamu tetap menyisihkan Rp10.000 sisanya untuk tabungan.',
        goalImpactText:
          'Target sepeda bertambah Rp10.000 sekaligus wawasan belajarmu ikut bertambah!',
        learningLesson:
          'Membagi uang antara kebutuhan bermanfaat dan tabungan adalah ciri pengatur keuangan yang seimbang.',
        xpEarned: 55,
        coinsEarned: 25,
      },
      {
        id: 'opt-menabung',
        label: 'Menabung',
        emoji: '🐷',
        price: 10000,
        categoryTag: 'Tabungan',
        isWise: true,
        savedContribution: 10000,
        consequenceTitle: 'Kendali Diri Hebat! Target Sepeda Melesat Naik',
        consequenceDetail:
          'Kamu menahan diri dari godaan mainan dan langsung menyisihkan Rp10.000 ke tabungan sepeda, sementara Rp10.000 sisanya aman untuk keperluan mendadak.',
        goalImpactText:
          'Tabungan sepedamu langsung bertambah Rp10.000! Semakin dekat dengan garis finis impianmu.',
        learningLesson:
          'Memprioritaskan tabungan di awal melatih kesabaran dan mempercepat tercapainya tujuan besar.',
        xpEarned: 60,
        coinsEarned: 30,
      },
    ],
  },
  {
    id: 'impulse-robot-35k',
    title: 'Godaan Mainan Robot Edisi Baru',
    badgeLabel: 'Uji Kendali Diri',
    pocketMoney: 35000,
    goalTitle: 'Menabung untuk Membeli Sepeda',
    promptQuestion: 'Mana yang akan kamu pilih?',
    storyContext:
      'Di etalase toko terpajang Mainan Robot Edisi Baru seharga Rp35.000 dengan stiker "Stok Terbatas!". Kamu membawa uang Rp35.000.',
    options: [
      {
        id: 'opt-robot-beli',
        label: 'Beli Robot Sekarang',
        emoji: '🦾',
        price: 35000,
        categoryTag: 'Keinginan',
        isWise: false,
        savedContribution: 0,
        consequenceTitle: 'Semua Uang Habis Karena Label "Stok Terbatas"',
        consequenceDetail:
          'Uang Rp35.000 langsung habis dalam satu transaksi. Setelah beberapa hari, rasa senang dari mainan baru bisa berkurang sementara celengan tidak bertambah.',
        goalImpactText: 'Progres tabungan sepeda tidak bergerak sama sekali (+Rp0).',
        learningLesson:
          'Tulisan "terbatas" sering dibuat agar kita terburu-buru membeli. Ambil jeda untuk berpikir tenang.',
        xpEarned: 35,
        coinsEarned: 10,
      },
      {
        id: 'opt-robot-tahan',
        label: 'Tahan & Tabung Rp25.000',
        emoji: '🛡️',
        price: 25000,
        categoryTag: 'Tabungan',
        isWise: true,
        savedContribution: 25000,
        consequenceTitle: 'Berhasil Menaklukkan Godaan Impulsif!',
        consequenceDetail:
          'Kamu menunda pembelian robot, menabung Rp25.000 untuk sepeda, dan masih memegang Rp10.000 cadangan untuk keperluan sekolah.',
        goalImpactText: 'Target sepedamu melonjak +Rp25.000 sekaligus!',
        learningLesson:
          'Menahan keinginan sesaat adalah kemenangan besar menuju impian jangka panjang.',
        xpEarned: 65,
        coinsEarned: 30,
      },
    ],
  },
  {
    id: 'impulse-promo-25k',
    title: 'Promo Aksesoris Game vs Alat Tulis',
    badgeLabel: 'Pilihan Cermat',
    pocketMoney: 25000,
    goalTitle: 'Menabung untuk Membeli Sepeda',
    promptQuestion: 'Mana yang akan kamu pilih?',
    storyContext:
      'Kamu punya Rp25.000. Besok ada tugas menggambar di kelas dan pensil warnamu sudah pendek, tetapi di aplikasi ada promo item game Rp25.000.',
    options: [
      {
        id: 'opt-game',
        label: 'Beli Item Game',
        emoji: '🎮',
        price: 25000,
        categoryTag: 'Keinginan',
        isWise: false,
        savedContribution: 0,
        consequenceTitle: 'Tugas Sekolah Jadi Terkendala',
        consequenceDetail:
          'Item game hanya dipakai di layar, sedangkan besok kamu tetap membutuhkan alat tulis untuk tugas kelas.',
        goalImpactText: 'Tidak ada tambahan ke tabungan (+Rp0) dan kebutuhan sekolah belum terpenuhi.',
        learningLesson:
          'Promo digital terasa mudah diklik, tetapi tetap mengurangi uang nyata yang dibutuhkan untuk aktivitas penting.',
        xpEarned: 35,
        coinsEarned: 10,
      },
      {
        id: 'opt-alat-tulis',
        label: 'Beli Alat Tulis & Tabung Sisa',
        emoji: '✏️',
        price: 12000,
        categoryTag: 'Kebutuhan',
        isWise: true,
        savedContribution: 13000,
        consequenceTitle: 'Tugas Lancar, Tabungan Juga Bertambah!',
        consequenceDetail:
          'Kamu membeli perlengkapan gambar Rp12.000 dan langsung memasukkan sisa Rp13.000 ke tabungan sepeda.',
        goalImpactText: 'Tabungan sepedamu naik +Rp13.000 dan persiapan sekolah beres!',
        learningLesson:
          'Memenuhi kebutuhan lebih dulu lalu menabung sisanya membuat aktivitas belajar dan rencana masa depan sama-sama sukses.',
        xpEarned: 60,
        coinsEarned: 30,
      },
    ],
  },
];
