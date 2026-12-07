# Pesiar KOIN — Gamified Financial Literacy Web App (MVP)

> **"Menjelajahi Dunia Keuangan, Membangun Kebiasaan Finansial Sejak Dini."**

Pesiar KOIN adalah platform edukasi literasi keuangan interaktif berbasis gamifikasi untuk anak dan remaja usia **7–17 tahun**, dilengkapi **Portal Orang Tua** untuk memantau perkembangan belajar, kebiasaan finansial, serta target tabungan anak secara sinkron.

## 5 Fitur Utama MVP (Sesuai Proposal PKM-K)

1. **Mini Entrepreneur Lab** (`/anak/entrepreneur`): Simulasi usaha virtual (*Es Jeruk Segar*, *Roti Bakar Cokelat*, *Gelang Kreatif Manik*) — memilih usaha, mengatur modal, menentukan harga jual, mensimulasikan penjualan, dan menghitung pendapatan serta laba/rugi.
2. **Impulse Control Lab** (`/anak/impulse`): Tantangan mengendalikan belanja impulsif (skenario uang saku Rp20.000, Mainan Robot Rp35.000, dan Promo Aksesoris Game) dengan pratinjau langsung dampak terhadap target tabungan.
3. **Money Dilemma Lab** (`/anak/dilemma`): 5 skenario dilema keuangan sehari-hari dengan alur keputusan bercabang 2 tahap, skor kebijaksanaan, dan poin pembelajaran.
4. **Dashboard Keuangan Anak** (`/anak/keuangan`): Saldo virtual, catatan pemasukan/pengeluaran (Kebutuhan vs Keinginan), serta progres target tabungan impian (*Menabung untuk Membeli Sepeda*).
5. **Progress Report & Portal Orang Tua** (`/orangtua` & `/orangtua/laporan`): Monitoring aktivitas, grafik XP mingguan, komposisi belanja, rekomendasi pendampingan edukatif, dan laporan perkembangan ramah cetak (*Print / Save PDF*).

## Akun Demo Simulasi (LocalStorage)

| Peran | Email Demo | Password | Rute Utama |
|---|---|---|---|
| **Anak** (Adik Bintang) | `anak@pesiarkoin.demo` | `demo123` | `/anak` |
| **Orang Tua** (Ibu Bintang) | `orangtua@pesiarkoin.demo` | `demo123` | `/orangtua` |

> Catatan: MVP ini menggunakan mock data lokal dan `localStorage` browser (`pesiar_koin_mvp_v1`). Seluruh aksi anak pada browser yang sama langsung tersinkronisasi ke dashboard orang tua.

## Menjalankan Secara Lokal

```bash
cd pesiar-koin-app
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Skenario Demonstrasi yang Disarankan

1. Masuk sebagai **Anak** (`anak@pesiarkoin.demo` / `demo123`).
2. Selesaikan 1 pelajaran kuis di **Jalur Belajar** (`/anak/belajar`) untuk melihat feedback edukatif, animasi konfeti, dan penambahan XP/Koin.
3. Buka **Mini Entrepreneur Lab** (`/anak/entrepreneur`), pilih **Es Jeruk Segar**, atur modal Rp30.000 dan harga jual Rp5.000, jalankan simulasi, dan klaim laba virtual + XP + lencana **Pengusaha Cilik**.
4. Klik **Beralih ke Mode Orang Tua** (atau login ulang dengan `orangtua@pesiarkoin.demo`) dan tunjukkan di `/orangtua` serta `/orangtua/laporan` bahwa XP, saldo virtual, aktivitas Es Jeruk, dan rekomendasi pendampingan otomatis terbarui.

## Deployment ke Vercel

Proyek ini siap di-deploy langsung ke Vercel tanpa database eksternal atau API key:

1. Push repositori ke GitHub/GitLab/Bitbucket (atau gunakan `npx vercel` langsung dari folder `pesiar-koin-app`).
2. Jika menghubungkan repositori induk `ATTD` di dashboard Vercel, atur **Root Directory** ke `pesiar-koin-app`.
3. Biarkan pengaturan build default Next.js (`npm run build`).
4. Klik **Deploy**.
