import type { Metadata } from 'next';
import { Fredoka, Nunito, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const fredoka = Fredoka({
  variable: '--font-fredoka',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
});

const nunito = Nunito({
  variable: '--font-nunito',
  subsets: ['latin'],
  weight: ['700', '800', '900'],
});

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Pesiar KOIN — Petualangan Literasi Keuangan Anak',
  description:
    'Platform edukasi literasi finansial interaktif berbasis gamifikasi untuk anak usia 7–17 tahun dengan pemantauan orang tua.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fredoka.variable} ${nunito.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FFF9EF] text-[#263238]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
