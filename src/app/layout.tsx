import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Kit Gamificado por Capítulo | Como Fazer Amigos e Influenciar Pessoas',
  description:
    'Aprenda e fixe o essencial de um clássico de relações humanas com um kit autoral por capítulo: áudios, vídeos, infográficos e quizzes com gamificação.',
  openGraph: {
    title: 'Kit Gamificado por Capítulo | Como Fazer Amigos e Influenciar Pessoas',
    description:
      'Transforme leitura passiva em prática diária com áudio, vídeo, infográfico e quizzes gamificados.',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-[var(--font-inter)]">{children}</body>
    </html>
  );
}
