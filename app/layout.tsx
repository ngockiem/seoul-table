import type { Metadata } from 'next';
import { Cormorant_Garamond, Be_Vietnam_Pro, Noto_Sans_KR } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-noto-kr',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SEOUL TABLE — Korean Dining, Saigon',
  description:
    'Trải nghiệm nghệ thuật ẩm thực Hàn Quốc chuẩn vị giữa lòng Sài Gòn — Authentic Korean Dining in Sala, Ho Chi Minh City.',
  openGraph: {
    title: 'SEOUL TABLE — Korean Dining, Saigon',
    description:
      'Trải nghiệm nghệ thuật ẩm thực Hàn Quốc chuẩn vị giữa lòng Sài Gòn — Authentic Korean Dining in Sala, Ho Chi Minh City.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEOUL TABLE — Korean Dining, Saigon',
    description:
      'Trải nghiệm nghệ thuật ẩm thực Hàn Quốc chuẩn vị giữa lòng Sài Gòn — Authentic Korean Dining in Sala, Ho Chi Minh City.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${beVietnamPro.variable} ${notoSansKr.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-deep-charcoal text-on-surface font-body antialiased selection:bg-champagne-gold selection:text-deep-charcoal"
      >
        {children}
      </body>
    </html>
  );
}
