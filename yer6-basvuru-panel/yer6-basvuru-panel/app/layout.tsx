import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'YER6 Başvuru Paneli',
  description: 'YER6 Roleplay başvuru ve yetkili paneli'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}
