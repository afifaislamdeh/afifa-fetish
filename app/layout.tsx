import { Gloock, Literata, Noto_Serif_Bengali } from 'next/font/google';
import type { Metadata } from 'next';
import './globals.css';

const display = Gloock({ weight: '400', subsets: ['latin'], variable: '--display' });
const body = Literata({ subsets: ['latin'], variable: '--body' });
const bengali = Noto_Serif_Bengali({ subsets: ['bengali'], variable: '--bengali' });

export const metadata: Metadata = {
  title: 'Fetish: Language Limitation and the Silence of Human Experience',
  description: 'How Social Pressure Convert Taboo Desire into Somantic and Behavioral Symptoms',
  authors: [{ name: 'Afifa Islam' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${bengali.variable}`}>
      <body>{children}</body>
    </html>
  );
}
