import { Gloock, Literata, Noto_Serif_Bengali } from 'next/font/google';
import type { Metadata } from 'next';
import './globals.css';

const display = Gloock({ weight: '400', subsets: ['latin'], variable: '--display' });
const body = Literata({ subsets: ['latin'], variable: '--body' });
const bengali = Noto_Serif_Bengali({ subsets: ['bengali'], variable: '--bengali' });

const title = 'Fetish: Language Limitation and the Silence of Human Experience';
const description = 'How Social Pressure Convert Taboo Desire into Somantic and Behavioral Symptoms';

export const metadata: Metadata = {
  // share previews need absolute image URLs; Render provides RENDER_EXTERNAL_URL
  metadataBase: new URL(process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'http://localhost:3000'),
  title,
  description,
  openGraph: { title, description, type: 'article', url: '/', siteName: title, locale: 'en_US', authors: ['Afifa Islam'] },
  twitter: { card: 'summary_large_image', title, description },
  authors: [{ name: 'Afifa Islam' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${bengali.variable}`}>
      <body>{children}</body>
    </html>
  );
}
