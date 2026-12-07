import { LearningModule, Lesson } from '@/types';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'm1',
    order: 1,
    title: 'Mengenal Uang',
    description: 'Kenali sejarah, fungsi, nilai uang Rupiah, dan cara uang bekerja dalam kehidupan sehari-hari.',
    color: 'orange',
    badgeHint: 'Dasar Keuangan',
    lessons: [
      {
        id: 'm1-l1',
        moduleId: 'm1',
        order: 1,
        title: 'Apa Itu Uang?',
        subtitle: 'Dari barter zaman dulu sampai uang Rupiah modern',
        durationLabel: '3 mnt',
        xpReward: 40,
        coinReward: 15,
        introText:
          'Halo Petualang! Dulu orang bertukar barang langsung alias barter. Sekarang kita memakai uang sebagai alat tukar yang adil dan praktis.',
        keyTakeaway: 'Uang adalah alat tukar sah untuk mendapatkan barang dan jasa.',
        visualExample: {
          title: 'Dari Barter ke Uang Rupiah',
          leftLabel: 'Zaman Barter',
          leftValue: '2 Ikan ditukar 1 Keranjang Pisang (susah mencari kecocokan)',
          leftTone: 'orange',
          rightLabel: 'Dengan Uang',
          rightValue: 'Rp10.000 bisa langsung ditukar barang yang dibutuhkan',
          rightTone: 'green',
          siKoinTip: 'Uang harus dijaga dengan baik dan dipakai untuk hal yang bermanfaat!',
        },
        questions: [
          {
            id: 'm1-l1-q1',
            prompt: 'Sebelum ada uang, bagaimana cara orang zaman dahulu mendapatkan barang yang dibutuhkan?',
            options: [
              'Menggunakan kartu debit',
              'Barter atau tukar-menukar barang',
              'Memakai poin game online',
              'Menunggu kiriman paket gratis',
            ],
            correctIndex: 1,
            explanation:
              'Benar! Barter adalah tukar-menukar barang secara langsung sebelum masyarakat mengenal uang sebagai alat tukar.',
          },
          {
            id: 'm1-l1-q2',
            prompt: 'Apa mata uang resmi yang digunakan di Indonesia?',
            options: ['Ringgit', 'Dolar', 'Rupiah', 'Yen'],
            correctIndex: 2,
            explanation:
              'Tepat sekali! Rupiah (Rp) adalah mata uang resmi Negara Kesatuan Republik Indonesia.',
          },
        ],
      },
      {
        id: 'm1-l2',
        moduleId: 'm1',
        order: 2,
        title: 'Mengenal Pecahan Rupiah',
        subtitle: 'Membedakan uang logam, uang kertas, dan nilainya',
        durationLabel: '3 mnt',
        xpReward: 40,
        coinReward: 15,
        introText:
          'Setiap lembar dan keping Rupiah punya nilai berbeda. Mengetahui nilainya membantumu menghitung kembalian saat jajan atau belanja.',
        keyTakeaway: 'Periksa nominal uang dan hitung kembalian dengan teliti.',
        visualExample: {
          title: 'Menghitung Nilai Uang',
          leftLabel: '2 Lembar Rp5.000',
          leftValue: 'Totalnya sama dengan 1 lembar Rp10.000',
          leftTone: 'blue',
          rightLabel: 'Belanja Rp7.000',
          rightValue: 'Membayar Rp10.000 → Kembalian Rp3.000',
          rightTone: 'green',
          siKoinTip: 'Selalu hitung ulang uang kembalian sebelum pergi dari kasir, ya!',
        },
        questions: [
          {
            id: 'm1-l2-q1',
            prompt: 'Jika kamu membeli buku tulis seharga Rp6.000 dengan uang Rp10.000, berapa kembaliannya?',
            options: ['Rp3.000', 'Rp4.000', 'Rp5.000', 'Rp6.000'],
            correctIndex: 1,
            explanation:
              'Hebat! Rp10.000 dikurangi Rp6.000 sama dengan Rp4.000.',
          },
          {
            id: 'm1-l2-q2',
            prompt: 'Manakah gabungan uang yang nilainya tepat Rp15.000?',
            options: [
              '1 lembar Rp10.000 + 1 lembar Rp2.000',
              '1 lembar Rp10.000 + 1 lembar Rp5.000',
              '2 lembar Rp5.000 + 1 lembar Rp2.000',
              '3 lembar Rp2.000',
            ],
            correctIndex: 1,
            explanation:
              'Benar! Rp10.000 + Rp5.000 = Rp15.000.',
          },
        ],
      },
      {
        id: 'm1-l3',
        moduleId: 'm1',
        order: 3,
        title: 'Dari Mana Uang Berasal?',
        subtitle: 'Menghargai kerja keras di balik uang saku',
        durationLabel: '4 mnt',
        xpReward: 45,
        coinReward: 20,
        introText:
          'Uang tidak muncul begitu saja dari mesin ATM. Orang tua bekerja keras atau berwirausaha untuk memperoleh penghasilan keluarga.',
        keyTakeaway: 'Menghargai uang berarti menghargai usaha orang tua dan diri sendiri.',
        visualExample: {
          title: 'Alur Penghasilan Keluarga',
          leftLabel: 'Sumber Uang',
          leftValue: 'Bekerja, berdagang, atau membuat karya bermanfaat',
          leftTone: 'orange',
          rightLabel: 'Sikap Bijak Anak',
          rightValue: 'Menggunakan uang saku secara terencana dan tidak boros',
          rightTone: 'green',
          siKoinTip: 'Saat kamu berhemat, kamu ikut membantu rencana besar keluargamu!',
        },
        questions: [
          {
            id: 'm1-l3-q1',
            prompt: 'Mengapa kita perlu menghargai uang saku yang diberikan orang tua?',
            options: [
              'Karena uang saku didapat dari hasil kerja keras',
              'Supaya bisa dipamerkan ke teman',
              'Agar cepat habis dalam satu hari',
              'Karena uang tidak bisa dihitung',
            ],
            correctIndex: 0,
            explanation:
              'Tepat! Uang berasal dari usaha dan kerja keras, sehingga perlu kita kelola dengan bijak.',
          },
          {
            id: 'm1-l3-q2',
            prompt: 'Uang digital di dompet elektronik tetap memiliki nilai yang sama dengan...',
            options: [
              'Poin permainan gratis',
              'Uang Rupiah nyata yang tersimpan di rekening',
              'Kertas gambar mainan',
              'Stiker hadiah',
            ],
            correctIndex: 1,
            explanation:
              'Benar! Uang digital tetap mewakili Rupiah nyata, jadi belanjanya juga harus tetap hati-hati.',
          },
        ],
      },
    ],
  },
  {
    id: 'm2',
    order: 2,
    title: 'Kebutuhan vs Keinginan',
    description: 'Latih mata jeli membedakan barang yang benar-benar diperlukan dengan keinginan sesaat.',
    color: 'green',
    badgeHint: 'Prioritas Cerdas',
    lessons: [
      {
        id: 'm2-l1',
        moduleId: 'm2',
        order: 1,
        title: 'Mengenal Kebutuhan Utama',
        subtitle: 'Hal penting untuk belajar, sehat, dan beraktivitas',
        durationLabel: '3 mnt',
        xpReward: 45,
        coinReward: 20,
        introText:
          'Kebutuhan adalah hal-hal yang harus dipenuhi agar kita bisa hidup sehat, aman, dan belajar dengan baik—seperti makanan bergizi dan buku pelajaran.',
        keyTakeaway: 'Penuhi kebutuhan pokok lebih dulu sebelum membeli keinginan.',
        visualExample: {
          title: 'Bandingkan Keduanya',
          leftLabel: 'Kebutuhan (Wajib)',
          leftValue: 'Buku pelajaran, seragam sekolah, makan siang bergizi',
          leftTone: 'green',
          rightLabel: 'Keinginan (Bisa Ditunda)',
          rightValue: 'Mainan baru, stiker koleksi, minuman kekinian mahal',
          rightTone: 'orange',
          siKoinTip: 'Tanyakan pada dirimu: "Apakah aku benar-benar butuh ini hari ini?"',
        },
        questions: [
          {
            id: 'm2-l1-q1',
            prompt: 'Mana yang termasuk kebutuhan?',
            options: ['Mainan baru', 'Buku pelajaran', 'Konsol game', 'Boneka'],
            correctIndex: 1,
            explanation:
              'Benar! Buku pelajaran adalah kebutuhan utama untuk mendukung belajarmu di sekolah.',
          },
          {
            id: 'm2-l1-q2',
            prompt: 'Saat uangmu pas-pasan, mana yang sebaiknya didahulukan?',
            options: [
              'Membeli pernak-pernik lucu',
              'Membeli kebutuhan sekolah yang habis',
              'Membeli es krim mahal setiap hari',
              'Ikut-ikutan membeli barang teman',
            ],
            correctIndex: 1,
            explanation:
              'Cerdas! Mendahulukan kebutuhan memastikan aktivitas sekolah dan keseharianmu tidak terganggu.',
          },
        ],
      },
      {
        id: 'm2-l2',
        moduleId: 'm2',
        order: 2,
        title: 'Mengenali Godaan Keinginan',
        subtitle: 'Kenapa iklan dan diskon bikin kita ingin belanja?',
        durationLabel: '4 mnt',
        xpReward: 45,
        coinReward: 20,
        introText:
          'Pernah melihat tulisan "Diskon 50% Hari Ini Saja!" lalu langsung ingin membeli? Itu godaan keinginan! Keinginan boleh dibeli, asal direncanakan.',
        keyTakeaway: 'Tunggu 24 jam sebelum membeli barang keinginan agar keputusanmu tenang.',
        visualExample: {
          title: 'Trik Aturan Jeda 24 Jam',
          leftLabel: 'Belanja Impulsif',
          leftValue: 'Langsung beli karena warna menarik → Uang tabungan berkurang',
          leftTone: 'coral',
          rightLabel: 'Berpikir Sejenak',
          rightValue: 'Tunda sehari → Jika tidak perlu, uang aman di celengan!',
          rightTone: 'green',
          siKoinTip: 'Diskon tetap membuatmu keluar uang kalau barangnya tidak kamu perlukan!',
        },
        questions: [
          {
            id: 'm2-l2-q1',
            prompt: 'Apa manfaat menunggu sebentar (aturan jeda) sebelum membeli mainan?',
            options: [
              'Memastikan apakah kita benar-benar menginginkannya atau hanya tergoda sesaat',
              'Supaya harga mainannya naik dua kali lipat',
              'Agar teman-teman tidak tahu',
              'Karena toko tidak mau menjualnya',
            ],
            correctIndex: 0,
            explanation:
              'Tepat! Memberi jeda waktu membantu otak membedakan dorongan sesaat dan rencana yang matang.',
          },
          {
            id: 'm2-l2-q2',
            prompt: 'Bolehkah anak membeli barang keinginan seperti komik atau camilan favorit?',
            options: [
              'Tidak boleh sama sekali',
              'Boleh, asal kebutuhan sudah terpenuhi dan memakai uang sisihan khusus',
              'Boleh memakai semua uang tabungan darurat',
              'Harus setiap jam membeli',
            ],
            correctIndex: 1,
            explanation:
              'Betul! Keinginan tetap boleh dinikmati secara seimbang jika sudah direncanakan.',
          },
        ],
      },
      {
        id: 'm2-l3',
        moduleId: 'm2',
        order: 3,
        title: 'Skala Prioritas Harian',
        subtitle: 'Menyusun urutan barang dari paling penting ke bisa ditunda',
        durationLabel: '4 mnt',
        xpReward: 50,
        coinReward: 20,
        introText:
          'Skala prioritas membantumu memilih saat ada dua hal yang sama-sama menarik, tapi uang saku hanya cukup untuk satu.',
        keyTakeaway: 'Urutkan pengeluaran: Kebutuhan mendesak → Tabungan → Keinginan.',
        visualExample: {
          title: 'Contoh Prioritas Rp20.000',
          leftLabel: 'Urutan 1 & 2',
          leftValue: 'Pensil warna sekolah (Rp10.000) + Tabungan Sepeda (Rp5.000)',
          leftTone: 'green',
          rightLabel: 'Urutan 3 (Sisa)',
          rightValue: 'Jajan sehat secukupnya (Rp5.000)',
          rightTone: 'blue',
          siKoinTip: 'Dengan skala prioritas, kebutuhan beres, tabungan naik, jajan tetap senang!',
        },
        questions: [
          {
            id: 'm2-l3-q1',
            prompt: 'Kamu punya Rp15.000. Pensilmu patah semua, tapi ada gantungan kunci lucu Rp15.000. Pilihan paling prioritas adalah...',
            options: [
              'Beli gantungan kunci dulu, pinjam pensil terus-menerus',
              'Beli pensil untuk belajar, sisanya ditabung',
              'Habiskan untuk jajan permen',
              'Buang uangnya',
            ],
            correctIndex: 1,
            explanation:
              'Mantap! Alat tulis mendukung kewajiban belajarmu, dan sisanya tetap bisa masuk tabungan.',
          },
          {
            id: 'm2-l3-q2',
            prompt: 'Apa arti skala prioritas dalam mengatur keuangan?',
            options: [
              'Membeli barang yang paling mahal terlebih dahulu',
              'Menyusun daftar mana yang paling penting untuk didahulukan',
              'Menghabiskan seluruh uang di awal minggu',
              'Menghindari mencatat pengeluaran',
            ],
            correctIndex: 1,
            explanation:
              'Benar! Skala prioritas mengurutkan pengeluaran berdasarkan tingkat kepentingannya.',
          },
        ],
      },
    ],
  },
  {
    id: 'm3',
    order: 3,
    title: 'Belajar Menabung',
    description: 'Bangun kebiasaan menyisihkan uang sejak awal dan capai target impianmu.',
    color: 'blue',
    badgeHint: 'Penabung Hebat',
    lessons: [
      {
        id: 'm3-l1',
        moduleId: 'm3',
        order: 1,
        title: 'Sisihkan di Awal, Bukan Sisa',
        subtitle: 'Rahasia mengapa tabungan cepat penuh',
        durationLabel: '3 mnt',
        xpReward: 45,
        coinReward: 20,
        introText:
          'Banyak anak menunggu sisa uang jajan untuk menabung—akhirnya tidak pernah tersisa! Rahasianya: tabung di awal begitu menerima uang saku.',
        keyTakeaway: 'Rumus emas: Uang Saku → Tabung dulu → Baru sisanya untuk kebutuhan & jajan.',
        visualExample: {
          title: 'Beda Cara Menabung',
          leftLabel: 'Menabung Sisa',
          leftValue: 'Terima Rp10.000 → Jajan Rp10.000 → Tabungan Rp0',
          leftTone: 'coral',
          rightLabel: 'Menabung di Awal',
          rightValue: 'Terima Rp10.000 → Tabung Rp3.000 → Jajan Rp7.000',
          rightTone: 'green',
          siKoinTip: 'Sedikit demi sedikit setiap hari, lama-lama jadi bukit koin!',
        },
        questions: [
          {
            id: 'm3-l1-q1',
            prompt: 'Kapan waktu terbaik menyisihkan uang untuk tabungan?',
            options: [
              'Segera setelah menerima uang saku',
              'Setelah semua uang jajan habis',
              'Hanya saat ulang tahun saja',
              'Ketika toko sudah tutup',
            ],
            correctIndex: 0,
            explanation:
              'Benar! Menyisihkan di awal memastikan target tabunganmu selalu terisi konsisten.',
          },
          {
            id: 'm3-l1-q2',
            prompt: 'Jika menyisihkan Rp2.000 setiap hari selama 10 hari, berapa total tabunganmu?',
            options: ['Rp10.000', 'Rp15.000', 'Rp20.000', 'Rp25.000'],
            correctIndex: 2,
            explanation:
              'Tepat! Rp2.000 × 10 hari = Rp20.000. Konsistensi kecil menghasilkan jumlah besar!',
          },
        ],
      },
      {
        id: 'm3-l2',
        moduleId: 'm3',
        order: 2,
        title: 'Menentukan Target Tabungan',
        subtitle: 'Menetapkan tujuan jelas agar makin semangat menabung',
        durationLabel: '4 mnt',
        xpReward: 50,
        coinReward: 20,
        introText:
          'Menabung terasa jauh lebih seru jika kamu punya gambar jelas tentang barang impianmu, misalnya sepeda baru atau tas sekolah.',
        keyTakeaway: 'Target tabungan yang jelas punya nama barang, nominal harga, dan perkiraan waktu.',
        visualExample: {
          title: 'Rencana Target Sepeda',
          leftLabel: 'Target Jelas',
          leftValue: 'Sepeda Rp200.000 · Sudah terkumpul Rp75.000',
          leftTone: 'blue',
          rightLabel: 'Sisa Target',
          rightValue: 'Kurang Rp125.000 → Nabung Rp25.000/minggu = 5 minggu lagi!',
          rightTone: 'green',
          siKoinTip: 'Melihat bar progres naik bikin kamu makin tahan godaan jajan sembarangan.',
        },
        questions: [
          {
            id: 'm3-l2-q1',
            prompt: 'Mengapa penting memiliki target tabungan yang spesifik?',
            options: [
              'Agar kita punya motivasi jelas dan mudah mengukur progresnya',
              'Supaya celengan terlihat berat saja',
              'Agar tidak perlu berhitung lagi',
              'Supaya uang boleh dipakai jajan setiap jam',
            ],
            correctIndex: 0,
            explanation:
              'Benar! Target yang jelas membuat kamu bersemangat dan tahu berapa lagi yang harus dikumpulkan.',
          },
          {
            id: 'm3-l2-q2',
            prompt: 'Target tabunganmu Rp100.000 dan kamu sudah punya Rp40.000. Berapa kekurangannya?',
            options: ['Rp40.000', 'Rp50.000', 'Rp60.000', 'Rp70.000'],
            correctIndex: 2,
            explanation:
              'Tepat! Rp100.000 − Rp40.000 = Rp60.000 lagi menuju targetmu!',
          },
        ],
      },
      {
        id: 'm3-l3',
        moduleId: 'm3',
        order: 3,
        title: 'Tabungan Darurat & Sabar',
        subtitle: 'Menjaga tabungan tetap aman saat ada kebutuhan mendadak',
        durationLabel: '4 mnt',
        xpReward: 55,
        coinReward: 25,
        introText:
          'Kadang ada kejadian tak terduga seperti alat tulis hilang atau sumbangan sosial di kelas. Tabungan cadangan siap menyelamatkanmu!',
        keyTakeaway: 'Pisahkan celengan impian dan cadangan darurat agar target utamamu tetap aman.',
        visualExample: {
          title: 'Dua Kantong Tabungan',
          leftLabel: 'Tabungan Impian',
          leftValue: 'Khusus untuk target besar seperti sepeda atau buku seri',
          leftTone: 'yellow',
          rightLabel: 'Cadangan Darurat',
          rightValue: 'Untuk kebutuhan mendadak tanpa mengganggu tabungan utama',
          rightTone: 'green',
          siKoinTip: 'Jangan mudah membongkar celengan impian hanya karena godaan sesaat!',
        },
        questions: [
          {
            id: 'm3-l3-q1',
            prompt: 'Apa fungsi utama dari uang cadangan atau dana darurat?',
            options: [
              'Untuk membeli mainan diskon mendadak',
              'Membantu saat ada kebutuhan mendadak tanpa mengganggu tabungan impian',
              'Untuk dibelanjakan camilan di akhir pekan',
              'Agar bisa pamer ke teman',
            ],
            correctIndex: 1,
            explanation:
              'Hebat! Cadangan darurat melindungi tujuan tabungan utamamu saat situasi mendadak terjadi.',
          },
          {
            id: 'm3-l3-q2',
            prompt: 'Jika temanmu mengajak membeli jajanan mahal sementara celenganmu baru setengah penuh, sikap bijaknya adalah...',
            options: [
              'Membongkar celengan langsung habis',
              'Menolak dengan sopan dan tetap menjaga target tabungan',
              'Meminjam uang dari banyak teman',
              'Berhenti menabung selamanya',
            ],
            correctIndex: 1,
            explanation:
              'Mantap! Menolak ajakan konsumtif dengan sopan adalah tanda kendali diri yang kuat.',
          },
        ],
      },
    ],
  },
  {
    id: 'm4',
    order: 4,
    title: 'Mengatur Uang Saku',
    description: 'Bagi uang saku harian atau mingguan agar cukup sampai akhir pekan.',
    color: 'yellow',
    badgeHint: 'Pengatur Andal',
    lessons: [
      {
        id: 'm4-l1',
        moduleId: 'm4',
        order: 1,
        title: 'Membagi Uang Saku Mingguan',
        subtitle: 'Supaya uang saku Senin tidak habis di hari Selasa',
        durationLabel: '4 mnt',
        xpReward: 50,
        coinReward: 20,
        introText:
          'Jika mendapat uang saku mingguan Rp50.000 untuk 5 hari sekolah, artinya batas aman belanjamu maksimal Rp10.000 per hari—atau lebih kecil agar bisa menabung!',
        keyTakeaway: 'Bagi uang saku mingguan menjadi jatah harian agar tidak kehabisan di tengah minggu.',
        visualExample: {
          title: 'Simulasi Uang Saku Rp50.000 / 5 Hari',
          leftLabel: 'Tabungan Awal',
          leftValue: 'Sisihkan Rp15.000 di hari Senin',
          leftTone: 'green',
          rightLabel: 'Jatah Harian',
          rightValue: 'Rp35.000 ÷ 5 hari = Rp7.000 per hari sekolah',
          rightTone: 'blue',
          siKoinTip: 'Bawa botol minum dan bekal dari rumah bikin uang sakumu jauh lebih awet!',
        },
        questions: [
          {
            id: 'm4-l1-q1',
            prompt: 'Kamu mendapat Rp40.000 untuk 4 hari sekolah. Setelah menabung Rp8.000 di awal, berapa jatah harianmu?',
            options: ['Rp6.000', 'Rp8.000', 'Rp10.000', 'Rp12.000'],
            correctIndex: 1,
            explanation:
              'Tepat! Sisa Rp32.000 dibagi 4 hari = Rp8.000 per hari.',
          },
          {
            id: 'm4-l1-q2',
            prompt: 'Kebiasaan apa yang membantu uang saku bertahan sampai akhir minggu?',
            options: [
              'Membawa bekal dan air minum dari rumah',
              'Selalu mentraktir teman setiap hari',
              'Tidak pernah mengecek sisa uang di dompet',
              'Membeli semua jajanan baru di kantin',
            ],
            correctIndex: 0,
            explanation:
              'Cerdas! Membawa bekal sehat membuatmu hemat sekaligus tetap bertenaga.',
          },
        ],
      },
      {
        id: 'm4-l2',
        moduleId: 'm4',
        order: 2,
        title: 'Mencatat Pemasukan & Pengeluaran',
        subtitle: 'Kenali ke mana uangmu pergi setiap hari',
        durationLabel: '4 mnt',
        xpReward: 50,
        coinReward: 25,
        introText:
          'Pernah merasa uang tiba-tiba habis padahal tidak membeli barang mahal? Pengeluaran kecil yang tidak dicatat sering menjadi penyebabnya!',
        keyTakeaway: 'Mencatat setiap pengeluaran membantu menemukan kebocoran uang kecil.',
        visualExample: {
          title: 'Efek Catatan Uang Saku',
          leftLabel: 'Tanpa Catatan',
          leftValue: 'Jajan kecil Rp3.000 × 5 kali = Rp15.000 hilang tak terasa',
          leftTone: 'coral',
          rightLabel: 'Dengan Catatan',
          rightValue: 'Langsung terlihat di Dashboard Keuangan & bisa dikurangi',
          rightTone: 'green',
          siKoinTip: 'Gunakan fitur Keuangan Saya setiap selesai bertransaksi, ya!',
        },
        questions: [
          {
            id: 'm4-l2-q1',
            prompt: 'Mengapa mencatat pengeluaran kecil seperti jajan Rp3.000 tetap penting?',
            options: [
              'Karena jika sering dilakukan, jumlah totalnya bisa sangat besar',
              'Agar buku catatan cepat habis',
              'Supaya bisa meminta uang lebih banyak',
              'Karena disuruh teman',
            ],
            correctIndex: 0,
            explanation:
              'Benar! Pengeluaran kecil yang berulang sering disebut kebocoran halus pada uang saku.',
          },
          {
            id: 'm4-l2-q2',
            prompt: 'Dalam catatan keuangan, uang saku atau hadiah lomba yang diterima disebut...',
            options: ['Pengeluaran', 'Pemasukan', 'Utang', 'Kerugian'],
            correctIndex: 1,
            explanation:
              'Tepat! Uang yang kita terima dicatat sebagai Pemasukan.',
          },
        ],
      },
      {
        id: 'm4-l3',
        moduleId: 'm4',
        order: 3,
        title: 'Berbagi & Kebaikan Finansial',
        subtitle: 'Menyisihkan sebagian kecil untuk membantu sesama',
        durationLabel: '3 mnt',
        xpReward: 50,
        coinReward: 25,
        introText:
          'Uang bukan hanya untuk diri sendiri. Menyisihkan sedikit uang untuk kotak amal, teman yang kesusahan, atau hadiah orang tua melatih empati.',
        keyTakeaway: 'Berbagi sesuai kemampuan membuat pengelolaan uang lebih bermakna.',
        visualExample: {
          title: 'Pos Kebaikan Kecil',
          leftLabel: 'Contoh Berbagi',
          leftValue: 'Menyisihkan Rp2.000/minggu untuk kas sosial kelas',
          leftTone: 'yellow',
          rightLabel: 'Tetap Seimbang',
          rightValue: 'Masuk dalam rencana uang saku tanpa mengganggu kebutuhan',
          rightTone: 'green',
          siKoinTip: 'Kebaikan kecil yang rutin jauh lebih berharga daripada jumlah besar tapi memaksa!',
        },
        questions: [
          {
            id: 'm4-l3-q1',
            prompt: 'Bagaimana cara berbagi yang bijak menggunakan uang saku?',
            options: [
              'Menyisihkan sebagian kecil sesuai rencana dan kemampuan',
              'Memberikan seluruh uang kebutuhan sekolah hingga tidak bisa beli buku',
              'Berbagi hanya untuk dipuji di media sosial',
              'Meminjam uang orang lain untuk disumbangkan',
            ],
            correctIndex: 0,
            explanation:
              'Bijak sekali! Berbagi dilakukan dengan tulus dan sesuai kemampuan.',
          },
          {
            id: 'm4-l3-q2',
            prompt: 'Apa manfaat membiasakan diri menyisihkan dana sosial sejak kecil?',
            options: [
              'Menumbuhkan rasa peduli dan syukur atas rezeki yang dimiliki',
              'Membuat uang menjadi tidak bernilai',
              'Mengurangi semangat belajar',
              'Menghapus kebutuhan menabung',
            ],
            correctIndex: 0,
            explanation:
              'Benar! Kepedulian sosial berjalan beriringan dengan literasi keuangan yang sehat.',
          },
        ],
      },
    ],
  },
  {
    id: 'm5',
    order: 5,
    title: 'Mengenal Anggaran',
    description: 'Susun anggaran sederhana 50-30-20 versi anak untuk rencana keuangan yang seimbang.',
    color: 'orange',
    badgeHint: 'Perencana Jitu',
    lessons: [
      {
        id: 'm5-l1',
        moduleId: 'm5',
        order: 1,
        title: 'Apa Itu Anggaran (Budget)?',
        subtitle: 'Peta perjalanan uangmu sebelum dibelanjakan',
        durationLabel: '4 mnt',
        xpReward: 55,
        coinReward: 25,
        introText:
          'Anggaran adalah rencana pembagian uang sebelum uang itu dipakai. Seperti peta berlayar, anggaran menjaga kapalmu agar tidak tersesat!',
        keyTakeaway: 'Anggaran dibuat sebelum belanja, bukan setelah uang habis.',
        visualExample: {
          title: 'Peta Anggaran Rp100.000',
          leftLabel: 'Pos Kebutuhan (50%)',
          leftValue: 'Rp50.000 untuk alat tulis & keperluan penting',
          leftTone: 'blue',
          rightLabel: 'Pos Tabungan (30%) & Jajan (20%)',
          rightValue: 'Rp30.000 ditabung + Rp20.000 untuk hiburan',
          rightTone: 'green',
          siKoinTip: 'Rumus 50-30-20 versi anak mudah diingat dan bikin semua pos aman!',
        },
        questions: [
          {
            id: 'm5-l1-q1',
            prompt: 'Kapan sebaiknya anggaran keuangan dibuat?',
            options: [
              'Sebelum membelanjakan uang yang diterima',
              'Setelah seluruh uang habis tidak bersisa',
              'Hanya setahun sekali',
              'Saat tidak punya uang sama sekali',
            ],
            correctIndex: 0,
            explanation:
              'Tepat! Anggaran berfungsi sebagai panduan sebelum kita mengeluarkan uang.',
          },
          {
            id: 'm5-l1-q2',
            prompt: 'Dalam aturan 50% Kebutuhan, 30% Tabungan, 20% Keinginan, berapa tabungan dari Rp50.000?',
            options: ['Rp10.000', 'Rp15.000', 'Rp20.000', 'Rp25.000'],
            correctIndex: 1,
            explanation:
              'Cerdas! 30% dari Rp50.000 adalah Rp15.000 untuk tabungan.',
          },
        ],
      },
      {
        id: 'm5-l2',
        moduleId: 'm5',
        order: 2,
        title: 'Belanja Cerdas & Bandingkan Harga',
        subtitle: 'Memeriksa kualitas dan harga sebelum membayar',
        durationLabel: '4 mnt',
        xpReward: 55,
        coinReward: 25,
        introText:
          'Barang yang sama bisa punya harga berbeda di dua toko. Pembeli cerdas selalu membandingkan harga dan kualitas sebelum memutuskan.',
        keyTakeaway: 'Bandingkan harga per isi, bukan hanya melihat kemasan yang menarik.',
        visualExample: {
          title: 'Memilih Buku Tulis Hemat',
          leftLabel: 'Toko A (Satuan)',
          leftValue: '1 buku sampul gliter seharga Rp10.000',
          leftTone: 'orange',
          rightLabel: 'Toko B (Paket Hemat)',
          rightValue: '3 buku tebal polos seharga Rp15.000 (Rp5.000/buku)',
          rightTone: 'green',
          siKoinTip: 'Pilih kualitas bagus dengan harga wajar, sisanya bisa masuk tabungan!',
        },
        questions: [
          {
            id: 'm5-l2-q1',
            prompt: 'Kamu butuh 2 pensil. Toko X menjual Rp4.000/buah, sedangkan Toko Y menjual paket 2 pensil Rp6.000 dengan kualitas sama. Mana yang lebih hemat?',
            options: [
              'Toko X karena beli satuan',
              'Toko Y karena totalnya Rp6.000 untuk 2 pensil (hemat Rp2.000)',
              'Keduanya sama mahal',
              'Membeli 10 pensil mahal agar terlihat keren',
            ],
            correctIndex: 1,
            explanation:
              'Hebat! Membandingkan harga membuatmu menghemat Rp2.000 dengan kualitas yang sama.',
          },
          {
            id: 'm5-l2-q2',
            prompt: 'Hal penting yang dicek selain harga murah saat membeli barang adalah...',
            options: [
              'Kualitas dan apakah barang benar-benar dibutuhkan',
              'Warna kantong plastiknya',
              'Apakah teman sekelas juga membelinya',
              'Seberapa besar gambar iklannya',
            ],
            correctIndex: 0,
            explanation:
              'Benar! Barang murah tapi cepat rusak justru bikin boros. Kualitas dan fungsi tetap nomor satu.',
          },
        ],
      },
      {
        id: 'm5-l3',
        moduleId: 'm5',
        order: 3,
        title: 'Evaluasi Anggaran Akhir Pekan',
        subtitle: 'Memeriksa apakah pengeluaran sesuai rencana',
        durationLabel: '3 mnt',
        xpReward: 55,
        coinReward: 25,
        introText:
          'Setiap akhir minggu, coba luangkan 5 menit mengecek: apakah pos jajan melebihi anggaran? Jika iya, perbaiki di minggu depan!',
        keyTakeaway: 'Evaluasi rutin membuat kebiasaan keuanganmu makin rapi setiap minggu.',
        visualExample: {
          title: 'Cek Rapor Mingguan',
          leftLabel: 'Jika Sesuai Anggaran',
          leftValue: 'Target tabungan tercapai + hati tenang',
          leftTone: 'green',
          rightLabel: 'Jika Melebihi Anggaran',
          rightValue: 'Cari penyebabnya (misal jajan berlebih) & kurangi minggu depan',
          rightTone: 'blue',
          siKoinTip: 'Orang tua juga bisa melihat progresmu lewat Progress Report, lho!',
        },
        questions: [
          {
            id: 'm5-l3-q1',
            prompt: 'Apa yang harus dilakukan jika minggu ini uang jajanmu melebihi anggaran?',
            options: [
              'Mengevaluasi pengeluaran yang berlebihan dan memperbaikinya minggu depan',
              'Menghapus seluruh catatan keuangan',
              'Berhenti membuat anggaran selamanya',
              'Menyalahkan celengan',
            ],
            correctIndex: 0,
            explanation:
              'Tepat! Evaluasi bukan untuk menghukum diri, melainkan belajar memperbaiki kebiasaan.',
          },
          {
            id: 'm5-l3-q2',
            prompt: 'Jika masih ada sisa dari anggaran jajan di akhir minggu, langkah terbaik adalah...',
            options: [
              'Memasukkannya ke tabungan agar target cepat tercapai',
              'Dipaksakan habis membeli barang tidak penting',
              'Dihilangkan dari catatan',
              'Dibuang',
            ],
            correctIndex: 0,
            explanation:
              'Luar biasa! Sisa anggaran jajan bisa menjadi bonus tambahan untuk tabungan impianmu.',
          },
        ],
      },
    ],
  },
  {
    id: 'm6',
    order: 6,
    title: 'Belajar Berwirausaha',
    description: 'Pahami konsep modal, harga pokok, harga jual, dan laba lewat usaha cilik!',
    color: 'green',
    badgeHint: 'Pengusaha Cilik',
    lessons: [
      {
        id: 'm6-l1',
        moduleId: 'm6',
        order: 1,
        title: 'Mengenal Modal & Biaya Produksi',
        subtitle: 'Menghitung biaya bahan sebelum mulai berjualan',
        durationLabel: '4 mnt',
        xpReward: 60,
        coinReward: 30,
        introText:
          'Saat berjualan Es Jeruk di sekolah atau bazar, kamu butuh modal awal untuk membeli jeruk, gula, es batu, dan gelas cup.',
        keyTakeaway: 'Modal adalah uang awal untuk menyiapkan barang/jasa yang akan dijual.',
        visualExample: {
          title: 'Modal 10 Gelas Es Jeruk',
          leftLabel: 'Biaya Bahan & Cup',
          leftValue: 'Jeruk + Gula + Es + Cup = Rp30.000 (Rp3.000/gelas)',
          leftTone: 'orange',
          rightLabel: 'Mengapa Perlu Dihitung?',
          rightValue: 'Agar tahu batas minimal harga jual supaya tidak rugi',
          rightTone: 'blue',
          siKoinTip: 'Coba langsung praktik menghitung modal di Mini Entrepreneur Lab!',
        },
        questions: [
          {
            id: 'm6-l1-q1',
            prompt: 'Jika total modal membuat 10 gelas es jeruk adalah Rp30.000, berapa modal rata-rata per gelas?',
            options: ['Rp2.000', 'Rp3.000', 'Rp4.000', 'Rp5.000'],
            correctIndex: 1,
            explanation:
              'Benar! Rp30.000 dibagi 10 gelas = Rp3.000 per gelas.',
          },
          {
            id: 'm6-l1-q2',
            prompt: 'Apa yang dimaksud dengan modal usaha?',
            options: [
              'Uang atau bahan awal yang dipakai untuk memulai dan menjalankan usaha',
              'Semua hadiah ulang tahun dari teman',
              'Sisa uang kembalian jajan',
              'Harga diskon di supermarket',
            ],
            correctIndex: 0,
            explanation:
              'Tepat! Modal adalah bekal awal yang diolah untuk menghasilkan penjualan.',
          },
        ],
      },
      {
        id: 'm6-l2',
        moduleId: 'm6',
        order: 2,
        title: 'Menentukan Harga Jual & Laba',
        subtitle: 'Rumus sederhana: Pendapatan − Modal = Keuntungan',
        durationLabel: '4 mnt',
        xpReward: 60,
        coinReward: 30,
        introText:
          'Harga jual harus lebih tinggi dari modal per unit agar mendapat laba (untung), tetapi tetap terjangkau oleh pembeli!',
        keyTakeaway: 'Jika Pendapatan > Modal = Untung (Laba). Jika Pendapatan < Modal = Rugi.',
        visualExample: {
          title: 'Hitungan Usaha Es Jeruk',
          leftLabel: 'Pendapatan 9 Gelas × Rp5.000',
          leftValue: 'Total uang masuk = Rp45.000',
          leftTone: 'blue',
          rightLabel: 'Dikurangi Modal Rp30.000',
          rightValue: 'Keuntungan Bersih = +Rp15.000!',
          rightTone: 'green',
          siKoinTip: 'Jangan mematok harga terlalu mahal nanti sepi pembeli, jangan terlalu murah nanti rugi!',
        },
        questions: [
          {
            id: 'm6-l2-q1',
            prompt: 'Modal jualan roti bakar Rp30.000, lalu seluruh roti laku terjual dengan total pendapatan Rp45.000. Berapa keuntungannya?',
            options: ['Rp10.000', 'Rp15.000', 'Rp30.000', 'Rp45.000'],
            correctIndex: 1,
            explanation:
              'Mantap! Keuntungan = Pendapatan (Rp45.000) − Modal (Rp30.000) = Rp15.000.',
          },
          {
            id: 'm6-l2-q2',
            prompt: 'Apa yang terjadi jika harga jual ditetapkan terlalu mahal dibanding harga wajar?',
            options: [
              'Pembeli bisa berkurang sehingga barang tidak laku dan berisiko rugi',
              'Pembeli pasti semakin ramai',
              'Modal menjadi gratis',
              'Semua barang langsung habis dalam 1 detik',
            ],
            correctIndex: 0,
            explanation:
              'Betul! Harga yang terlalu tinggi membuat calon pembeli ragu sehingga penjualan turun.',
          },
        ],
      },
      {
        id: 'm6-l3',
        moduleId: 'm6',
        order: 3,
        title: 'Mengelola Untung Hasil Usaha',
        subtitle: 'Memutar kembali modal dan menabung sebagian laba',
        durationLabel: '4 mnt',
        xpReward: 60,
        coinReward: 30,
        introText:
          'Pengusaha cilik yang hebat tidak langsung menghabiskan semua uang hasil jualan! Pisahkan uang modal untuk jualan besok dan tabung keuntungannya.',
        keyTakeaway: 'Simpan kembali uang modal, lalu bagi laba untuk tabungan dan apresiasi diri.',
        visualExample: {
          title: 'Membagi Hasil Rp45.000',
          leftLabel: 'Putar Modal (Rp30.000)',
          leftValue: 'Disimpan untuk beli bahan jualan berikutnya',
          leftTone: 'orange',
          rightLabel: 'Tabung Laba (Rp15.000)',
          rightValue: 'Masuk celengan target atau kembangkan usaha!',
          rightTone: 'green',
          siKoinTip: 'Memisahkan uang modal dan laba adalah rahasia usaha bertahan lama!',
        },
        questions: [
          {
            id: 'm6-l3-q1',
            prompt: 'Jika uang hasil jualan Rp45.000 langsung dipakai jajan semuanya tanpa menyisakan modal Rp30.000, apa akibatnya?',
            options: [
              'Tidak punya modal lagi untuk berjualan di hari berikutnya',
              'Usaha otomatis menjadi dua kali lebih besar',
              'Modal bertambah sendiri',
              'Tidak ada pengaruhnya',
            ],
            correctIndex: 0,
            explanation:
              'Benar! Uang modal harus dijaga agar usaha bisa terus berjalan.',
          },
          {
            id: 'm6-l3-q2',
            prompt: 'Sebagian keuntungan usaha paling bijak digunakan untuk...',
            options: [
              'Ditabung atau menambah variasi produk jualan',
              'Dibelanjakan barang impulsif sampai habis',
              'Dihilangkan',
              'Tidak dicatat sama sekali',
            ],
            correctIndex: 0,
            explanation:
              'Cerdas! Menabung laba dan mengembangkan produk membuat usahamu terus tumbuh.',
          },
        ],
      },
    ],
  },
  {
    id: 'm7',
    order: 7,
    title: 'Mengambil Keputusan Keuangan',
    description: 'Gabungkan seluruh ilmumu untuk menghadapi dilema keuangan nyata dengan percaya diri.',
    color: 'blue',
    badgeHint: 'Ahli Keputusan',
    lessons: [
      {
        id: 'm7-l1',
        moduleId: 'm7',
        order: 1,
        title: 'Menilai Konsekuensi Pilihan',
        subtitle: 'Setiap pilihan uang punya dampak jangka pendek & panjang',
        durationLabel: '4 mnt',
        xpReward: 65,
        coinReward: 30,
        introText:
          'Dalam kehidupan nyata, kita sering dihadapkan pada dua pilihan sulit. Anak yang bijak selalu memikirkan dampak pilihannya sebelum bertindak.',
        keyTakeaway: 'Pikirkan konsekuensi jangka panjang (target impian), bukan hanya senang sesaat.',
        visualExample: {
          title: 'Pikirkan Sebelum Memilih',
          leftLabel: 'Dampak Sesaat',
          leftValue: 'Senang 10 menit karena beli barang tren, lalu uang habis',
          leftTone: 'coral',
          rightLabel: 'Dampak Jangka Panjang',
          rightValue: 'Target impian tercapai dan hati bangga atas usaha sendiri',
          rightTone: 'green',
          siKoinTip: 'Uji kemampuan keputusanmu di Money Dilemma Lab!',
        },
        questions: [
          {
            id: 'm7-l1-q1',
            prompt: 'Apa arti "biaya peluang" (opportunity cost) saat memilih membeli mainan Rp20.000?',
            options: [
              'Kesempatan menabung Rp20.000 atau membeli kebutuhan lain menjadi hilang',
              'Mendapat diskon gratis di toko sebelah',
              'Uang saku bertambah Rp20.000',
              'Mainan otomatis rusak',
            ],
            correctIndex: 0,
            explanation:
              'Hebat! Setiap kali memilih satu hal, kita melepaskan kesempatan menggunakan uang itu untuk pilihan terbaik lainnya.',
          },
          {
            id: 'm7-l1-q2',
            prompt: 'Langkah pertama sebelum mengambil keputusan keuangan yang besar adalah...',
            options: [
              'Mengumpulkan informasi harga, membandingkan pilihan, dan mengecek target tabungan',
              'Langsung membeli tanpa berpikir',
              'Mengikuti pilihan teman tanpa cek uang sendiri',
              'Menghabiskan sisa uang terlebih dahulu',
            ],
            correctIndex: 0,
            explanation:
              'Tepat sekali! Informasi yang cukup membuat keputusan finansial jauh lebih akurat.',
          },
        ],
      },
      {
        id: 'm7-l2',
        moduleId: 'm7',
        order: 2,
        title: 'Petualang Finansial Sejati',
        subtitle: 'Membangun kebiasaan keuangan sehat untuk masa depan',
        durationLabel: '5 mnt',
        xpReward: 75,
        coinReward: 40,
        introText:
          'Selamat sudah sampai di misi puncak! Literasi keuangan adalah bekal seumur hidup: menabung rutin, belanja sadar, mencatat uang, dan berani berkarya.',
        keyTakeaway: 'Kebiasaan kecil yang dilakukan setiap hari membentuk masa depan finansial yang kuat.',
        visualExample: {
          title: '4 Pilar Petualang Finansial',
          leftLabel: 'Kendali & Rencana',
          leftValue: 'Catat uang saku + bedakan kebutuhan & keinginan',
          leftTone: 'blue',
          rightLabel: 'Bertumbuh & Bijak',
          rightValue: 'Tabung konsisten + berani berwirausaha secara jujur',
          rightTone: 'green',
          siKoinTip: 'Kamu siap jadi teladan keuangan bagi teman-temanmu!',
        },
        questions: [
          {
            id: 'm7-l2-q1',
            prompt: 'Manakah kombinasi kebiasaan finansial terbaik bagi pelajar?',
            options: [
              'Menabung di awal, mencatat pengeluaran, memprioritaskan kebutuhan, dan belajar mandiri',
              'Membeli semua yang sedang viral tanpa anggaran',
              'Menghindari mencatat uang dan sering meminjam',
              'Menunggu dewasa baru belajar mengelola uang',
            ],
            correctIndex: 0,
            explanation:
              'Sempurna! Kebiasaan baik sejak dini membuatmu siap menghadapi keputusan keuangan yang lebih besar kelak.',
          },
          {
            id: 'm7-l2-q2',
            prompt: 'Jika orang tua mengajak berdiskusi tentang pengelolaan uang sakumu, sikap terbaik adalah...',
            options: [
              'Terbuka berdiskusi dan menunjukkan catatan serta target tabunganmu',
              'Menyembunyikan pengeluaran jajan',
              'Menolak membahas keuangan',
              'Meminta uang tambahan tanpa alasan',
            ],
            correctIndex: 0,
            explanation:
              'Luar biasa! Komunikasi terbuka bersama orang tua membuat perjalanan literasi keuanganmu makin kuat.',
          },
        ],
      },
    ],
  },
];

export const ALL_LESSONS: Lesson[] = LEARNING_MODULES.flatMap((mod) => mod.lessons);

export function findLessonById(lessonId: string): { lesson: Lesson; module: LearningModule } | null {
  for (const mod of LEARNING_MODULES) {
    const found = mod.lessons.find((l) => l.id === lessonId);
    if (found) {
      return { lesson: found, module: mod };
    }
  }
  return null;
}

export function getLessonStatus(
  lessonId: string,
  completedIds: string[],
): 'completed' | 'current' | 'available' | 'locked' {
  if (completedIds.includes(lessonId)) {
    return 'completed';
  }
  const index = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (index === -1) return 'locked';
  if (index === 0) return 'current';

  // Find the first uncompleted lesson overall -> that's 'current'
  const firstUncompletedIndex = ALL_LESSONS.findIndex((l) => !completedIds.includes(l.id));
  if (index === firstUncompletedIndex) {
    return 'current';
  }
  // Allow the lesson right after current to be previewed/available or strictly sequential after current
  if (index === firstUncompletedIndex + 1 && completedIds.includes(ALL_LESSONS[index - 2]?.id ?? '')) {
    return 'available';
  }
  return 'locked';
}
