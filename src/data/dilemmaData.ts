export interface DilemmaChoice {
  id: string;
  label: string;
  emoji: string;
  badgeText: string;
  consequencePreview: string;
  followUpPrompt?: string;
  followUpChoices?: {
    id: string;
    label: string;
    emoji: string;
    outcomeTitle: string;
    outcomeStory: string;
    tabunganDelta: number;
    bijakScore: number;
    learningPoints: string[];
  }[];
}

export interface DilemmaScenario {
  id: string;
  title: string;
  shortTag: string;
  emoji: string;
  description: string;
  initialAmount: number;
  choices: DilemmaChoice[];
}

export const DILEMMA_SCENARIOS: DilemmaScenario[] = [
  {
    id: 'dilemma-1',
    title: 'Mendapat Uang Saku Tambahan',
    shortTag: 'Rezeki Tambahan',
    emoji: '🎁',
    description:
      'Kakek memberimu uang hadiah Rp50.000 karena nilai rapor matematikamu meningkat! Kamu belum memiliki rencana sebelumnya.',
    initialAmount: 50000,
    choices: [
      {
        id: 'd1-a',
        label: 'Bagi 50% Tabungan, 30% Kebutuhan, 20% Jajan',
        emoji: '⚖️',
        badgeText: 'Seimbang',
        consequencePreview: 'Rp25.000 langsung diamankan ke tabungan, Rp15.000 untuk keperluan sekolah, Rp10.000 untuk merayakan.',
        followUpPrompt: 'Seminggu kemudian, teman mengajak patungan kado ulang tahun teman sekelas sebesar Rp10.000. Bagaimana reaksimu?',
        followUpChoices: [
          {
            id: 'd1-a1',
            label: 'Pakai sisa pos jajan/keperluan tanpa membongkar tabungan',
            emoji: '🌟',
            outcomeTitle: 'Perencanaan Berlapis yang Sukses!',
            outcomeStory:
              'Karena sejak awal membagi uang ke beberapa pos, kamu tetap bisa ikut patungan kado dengan tenang tanpa mengganggu tabungan sepeda.',
            tabunganDelta: 25000,
            bijakScore: 98,
            learningPoints: [
              'Membagi uang rezeki ke beberapa pos mencegah uang habis sekaligus.',
              'Menyisihkan untuk perayaan kecil tetap boleh selama tabungan utama aman.',
              'Dana cadangan kecil menyelamatkanmu saat ada acara sosial mendadak.',
            ],
          },
          {
            id: 'd1-a2',
            label: 'Ambil sedikit dari tabungan karena pos jajan sudah habis',
            emoji: '💡',
            outcomeTitle: 'Masih Terkendali, Perlu Dana Sosial',
            outcomeStory:
              'Kamu tetap punya tabungan bersih Rp15.000, namun jadi belajar pentingnya menyiapkan sedikit pos dana sosial sejak awal.',
            tabunganDelta: 15000,
            bijakScore: 82,
            learningPoints: [
              'Evaluasi pos anggaran membantumu menyesuaikan pembagian bulan depan.',
              'Tabungan yang tersisa tetap berarti kemajuan nyata.',
              'Kebiasaan berbagi sebaiknya direncanakan agar tidak menggerus target.',
            ],
          },
        ],
      },
      {
        id: 'd1-b',
        label: 'Belanjakan Semua di Toko Permainan Hari Ini',
        emoji: '🛍️',
        badgeText: 'Konsumtif',
        consequencePreview: 'Seluruh Rp50.000 langsung berubah menjadi mainan dan permen dalam 15 menit.',
        followUpPrompt: 'Dua hari kemudian, buku gambar sekolahmu habis dan perlu diganti segera seharga Rp12.000. Apa yang terjadi?',
        followUpChoices: [
          {
            id: 'd1-b1',
            label: 'Menunda jajan 3 hari agar uang saku harian bisa beli buku',
            emoji: '🔄',
            outcomeTitle: 'Pelajaran Berharga dari Kesalahan',
            outcomeStory:
              'Kamu terpaksa berhemat ketat di kantin selama 3 hari demi membeli buku gambar. Pengalaman ini mengajarimu agar tidak menghabiskan hadiah sekaligus.',
            tabunganDelta: 0,
            bijakScore: 60,
            learningPoints: [
              'Menghabiskan uang tanpa sisa berisiko menyulitkan diri sendiri di kemudian hari.',
              'Berani memperbaiki kesalahan dengan berhemat adalah langkah pendewasaan.',
              'Simpan sebagian uang hadiah sebagai cadangan sebelum berbelanja.',
            ],
          },
          {
            id: 'd1-b2',
            label: 'Meminta uang tambahan lagi ke orang tua',
            emoji: '😅',
            outcomeTitle: 'Ketergantungan Mengurangi Kemandirian',
            outcomeStory:
              'Orang tua mengingatkan bahwa uang hadiah Rp50.000 seharusnya bisa menyisihkan sedikit untuk keperluan sekolah dan tabungan.',
            tabunganDelta: 0,
            bijakScore: 45,
            learningPoints: [
              'Kemandirian finansial dimulai dari bertanggung jawab atas uang sendiri.',
              'Selalu sisihkan minimal 30–50% saat mendapat uang tambahan.',
              'Catat rencana pengeluaran sebelum masuk ke toko.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'dilemma-2',
    title: 'Ingin Membeli Mainan Baru',
    shortTag: 'Keinginan vs Target',
    emoji: '🚀',
    description:
      'Semua teman di kelas sedang membicarakan figur koleksi seharga Rp40.000. Tabungan sepedamu baru terkumpul Rp75.000.',
    initialAmount: 40000,
    choices: [
      {
        id: 'd2-a',
        label: 'Tahan Diri & Tetap Fokus pada Target Sepeda',
        emoji: '🚲',
        badgeText: 'Disiplin',
        consequencePreview: 'Kamu memilih tidak ikut tren sesaat dan menjaga tabungan sepedamu utuh.',
        followUpPrompt: 'Sebulan kemudian, tren figur koleksi di kelas mulai mereda, sedangkan sepeda impianmu makin dekat. Apa rencanamu?',
        followUpChoices: [
          {
            id: 'd2-a1',
            label: 'Menambah setoran tabungan agar sepeda cepat terbeli',
            emoji: '🏆',
            outcomeTitle: 'Juara Kendali Diri!',
            outcomeStory:
              'Tren mainan ternyata hanya bertahan dua minggu! Kamu sangat bersyukur tidak membuang Rp40.000 dan kini jauh lebih dekat mengendarai sepeda baru.',
            tabunganDelta: 15000,
            bijakScore: 96,
            learningPoints: [
              'Tren teman sebaya sering cepat berlalu (FOMO).',
              'Tujuan jangka panjang memberi kepuasan yang jauh lebih awet.',
              'Menunda kepuasan sesaat adalah kunci keberhasilan finansial.',
            ],
          },
        ],
      },
      {
        id: 'd2-b',
        label: 'Ambil Uang Tabungan Sepeda untuk Beli Mainan',
        emoji: '🧸',
        badgeText: 'Impulsif',
        consequencePreview: 'Tabungan sepedamu langsung berkurang dari Rp75.000 menjadi Rp35.000.',
        followUpPrompt: 'Melihat progres tabungan turun drastis, bagaimana cara kamu memulihkannya?',
        followUpChoices: [
          {
            id: 'd2-b1',
            label: 'Membuat tantangan menabung ekstra selama 2 minggu',
            emoji: '💪',
            outcomeTitle: 'Bangkit Mengejar Target Lagi',
            outcomeStory:
              'Meski target sepeda sempat mundur 3 minggu, kamu bertekad tidak lagi mengambil tabungan untuk hal yang hanya populer sesaat.',
            tabunganDelta: -40000,
            bijakScore: 68,
            learningPoints: [
              'Mengambil tabungan utama memperlambat pencapaian tujuan besar.',
              'Pisahkan tabungan khusus hiburan jika ingin membeli koleksi.',
              'Komitmen dan konsistensi diperlukan untuk mengejar ketertinggalan.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'dilemma-3',
    title: 'Uang Saku Hampir Habis Sebelum Akhir Minggu',
    shortTag: 'Manajemen Mingguan',
    emoji: '⏳',
    description:
      'Baru hari Kamis, namun uang saku mingguanmu tinggal Rp5.000 karena kemarin terlalu banyak jajan. Masih ada hari Jumat dan Sabtu!',
    initialAmount: 5000,
    choices: [
      {
        id: 'd3-a',
        label: 'Bawa Bekal dari Rumah & Simpan Rp5.000 untuk Darurat',
        emoji: '🍱',
        badgeText: 'Solusi Cerdas',
        consequencePreview: 'Kamu berdiskusi dengan Ibu untuk membawa bekal nasi dan air minum sehingga Rp5.000 tetap aman.',
        followUpPrompt: 'Di hari Jumat, ternyata kamu bisa melewati hari tanpa jajan sama sekali. Apa yang kamu lakukan dengan Rp5.000?',
        followUpChoices: [
          {
            id: 'd3-a1',
            label: 'Masukkan Rp5.000 ke celengan sebagai hadiah hemat!',
            emoji: '✨',
            outcomeTitle: 'Berubah dari Krisis Jadi Kemenangan!',
            outcomeStory:
              'Membawa bekal membuatmu kenyang, sehat, dan berhasil menyelamatkan sisa Rp5.000 untuk ditabung. Minggu depan kamu berjanji membagi jatah harian lebih rapi.',
            tabunganDelta: 5000,
            bijakScore: 95,
            learningPoints: [
              'Membawa bekal adalah cara paling efektif menekan pengeluaran jajan.',
              'Saat anggaran menipis, ubah kebiasaan belanja lebih dulu daripada meminjam.',
              'Mengevaluasi hari Senin–Rabu mencegah kehabisan uang di akhir minggu.',
            ],
          },
        ],
      },
      {
        id: 'd3-b',
        label: 'Meminjam Uang ke Teman Sebangku untuk Jajan',
        emoji: '💸',
        badgeText: 'Berisiko',
        consequencePreview: 'Kamu jajan lagi dengan berutang Rp10.000 kepada teman.',
        followUpPrompt: 'Minggu depan saat mendapat uang saku baru, apa akibat yang harus kamu hadapi?',
        followUpChoices: [
          {
            id: 'd3-b1',
            label: 'Melunasi utang teman di hari Senin, sehingga jatah minggu depan berkurang',
            emoji: '📝',
            outcomeTitle: 'Utang Harus Dibayar, Jatah Pekan Depan Menyusut',
            outcomeStory:
              'Kamu menepati janji melunasi utang teman Rp10.000, tetapi uang saku minggu barumu langsung terpotong di hari pertama.',
            tabunganDelta: -10000,
            bijakScore: 55,
            learningPoints: [
              'Berutang untuk jajan hanya memindahkan masalah ke minggu depan.',
              'Jika terpaksa berutang, wajib mencatat dan melunasinya tepat waktu.',
              'Atur batas maksimal belanja harian sejak hari Senin.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'dilemma-4',
    title: 'Memilih Menabung atau Membeli Makanan',
    shortTag: 'Lapar vs Target',
    emoji: '🥪',
    description:
      'Sepulang ekskul sore, kamu lapar. Ada pilihan beli jajanan kekinian Rp18.000 atau roti gandum sehat Rp7.000 di koperasi sekolah (uangmu Rp20.000).',
    initialAmount: 20000,
    choices: [
      {
        id: 'd4-a',
        label: 'Beli Roti Sehat Rp7.000 & Tabung Sisa Rp13.000',
        emoji: '🥖',
        badgeText: 'Hemat & Sehat',
        consequencePreview: 'Rasa lapar teratasi dengan makanan bergizi, sekaligus menyisakan Rp13.000!',
        followUpPrompt: 'Sampai di rumah, Ibu menyiapkan makan malam hangat. Bagaimana perasaanmu melihat sisa Rp13.000?',
        followUpChoices: [
          {
            id: 'd4-a1',
            label: 'Langsung catat & masukkan Rp13.000 ke target tabungan',
            emoji: '💚',
            outcomeTitle: 'Keputusan Cerdas untuk Kesehatan & Dompet!',
            outcomeStory:
              'Kamu tidak kelaparan saat pulang dan berhasil menabung 65% uangmu. Tubuh bertenaga, tabungan pun bertambah cepat.',
            tabunganDelta: 13000,
            bijakScore: 97,
            learningPoints: [
              'Kebutuhan makan bisa dipenuhi dengan pilihan yang sehat dan ramah anggaran.',
              'Mengambil porsi cukup membuat uang sisa masih bisa ditabung.',
              'Membandingkan pilihan produk menyelamatkan lebih dari separuh uangmu.',
            ],
          },
        ],
      },
      {
        id: 'd4-b',
        label: 'Beli Jajanan Kekinian Rp18.000',
        emoji: '🧋',
        badgeText: 'Boros',
        consequencePreview: 'Rasa haus/lapar hilang sebentar, tetapi uang tinggal Rp2.000 saja.',
        followUpPrompt: 'Kamu melihat temanmu menabung Rp13.000 hari ini. Apa refleksimu?',
        followUpChoices: [
          {
            id: 'd4-b1',
            label: 'Tabung sisa Rp2.000 & pilih porsi lebih hemat lain kali',
            emoji: '🌱',
            outcomeTitle: 'Menyadari Selisih Harga Berdampak Besar',
            outcomeStory:
              'Jajanan mahal memang menggoda setelah lelah beraktivitas, tetapi selisih Rp11.000 bisa dipakai menabung hampir satu minggu!',
            tabunganDelta: 2000,
            bijakScore: 70,
            learningPoints: [
              'Mengendalikan belanja saat lelah atau lapar butuh kesadaran lebih.',
              'Bandingkan alternatif makanan bergizi dengan harga lebih hemat.',
              'Sisa kecil Rp2.000 pun tetap layak ditabung daripada dihabiskan.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'dilemma-5',
    title: 'Mengatur Uang untuk Kebutuhan Sekolah',
    shortTag: 'Proyek Sekolah',
    emoji: '🎒',
    description:
      'Sekolah mengumumkan proyek prakarya minggu depan yang butuh perlengkapan Rp30.000. Kamu punya uang kas pribadi Rp40.000.',
    initialAmount: 40000,
    choices: [
      {
        id: 'd5-a',
        label: 'Cek Bahan di Rumah Dulu, Baru Beli yang Kurang (Rp18.000)',
        emoji: '✂️',
        badgeText: 'Kreatif & Hemat',
        consequencePreview: 'Kardus dan lem di rumah masih bisa dipakai! Biaya berkurang jadi Rp18.000 saja.',
        followUpPrompt: 'Ternyata hasil prakaryamu tetap bagus dan kamu hemat Rp12.000. Ke mana sisa uang Rp22.000 diarahkan?',
        followUpChoices: [
          {
            id: 'd5-a1',
            label: 'Tabung Rp15.000 & simpan Rp7.000 sebagai cadangan kelas',
            emoji: '🏅',
            outcomeTitle: 'Kreativitas Menghemat Biaya Nyata!',
            outcomeStory:
              'Dengan mengecek barang yang sudah ada di rumah, kamu menghindari belanja ganda dan berhasil menabung Rp15.000 sekaligus!',
            tabunganDelta: 15000,
            bijakScore: 99,
            learningPoints: [
              'Memanfaatkan barang yang sudah dimiliki adalah penghematan paling cerdas.',
              'Membuat daftar belanja khusus proyek mencegah pembelian bahan berlebih.',
              'Selalu siapkan cadangan kecil jika ada bahan tambahan mendadak.',
            ],
          },
        ],
      },
      {
        id: 'd5-b',
        label: 'Beli Semua Perlengkapan Paket Lengkap Baru Rp38.000',
        emoji: '🖍️',
        badgeText: 'Kurang Efisien',
        consequencePreview: 'Semua dibeli baru tanpa mengecek isi laci belajar di rumah.',
        followUpPrompt: 'Di rumah ternyata sudah ada gunting, penggaris, dan lem yang sama persis. Apa pelajaranmu?',
        followUpChoices: [
          {
            id: 'd5-b1',
            label: 'Mulai membiasakan cek inventaris rumah sebelum belanja',
            emoji: '📋',
            outcomeTitle: 'Belajar Menghindari Pembelian Ganda',
            outcomeStory:
              'Uang sisa hanya Rp2.000 padahal Rp18.000 bisa dihemat jika mengecek laci meja belajar terlebih dahulu.',
            tabunganDelta: 2000,
            bijakScore: 65,
            learningPoints: [
              'Cek barang di rumah sebelum membeli alat sekolah baru.',
              'Daftar kebutuhan tertulis menjaga anggaran tetap efisien.',
              'Pembelian ganda mengurangi ruang untuk menabung.',
            ],
          },
        ],
      },
    ],
  },
];
