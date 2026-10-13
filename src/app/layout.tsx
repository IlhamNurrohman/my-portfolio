import type { Metadata } from 'next';
import './globals.css';
import { ConfigProvider } from 'antd';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-ilham.vercel.app/'),
  title: 'Ilham Nurrohman | Fullstack Web Developer',
  description: 'Portofolio Ilham Nurrohman, seorang Fullstack Web Developer dengan pengalaman lebih dari 4 tahun membangun solusi web berskala enterprise, arsitektur micro frontend, dan infrastruktur sistem berkinerja tinggi.',
  keywords: ['Fullstack Developer', 'Web Developer', 'Next.js', 'React', 'Laravel', 'Portfolio', 'Indonesia'],
  authors: [{ name: 'Ilham Nurrohman' }],
  creator: 'Ilham Nurrohman',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://portfolio-ilham.vercel.app/',
    title: 'Ilham Nurrohman | Fullstack Web Developer',
    description: 'Portofolio Ilham Nurrohman, seorang Fullstack Web Developer dengan pengalaman 4+ tahun dalam merancang dan mengoptimalkan aplikasi web berskala enterprise.',
    siteName: 'Ilham Nurrohman Portfolio',
    images: [{
      url: '/img/sam/dashboard.png', // Fallback image for social share
      width: 1200,
      height: 630,
      alt: 'Ilham Nurrohman - Fullstack Developer'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ilham Nurrohman | Fullstack Web Developer',
    description: 'Portofolio web modern seorang Fullstack Developer berspesialisasi dalam Next.js dan Laravel.',
    images: ['/img/sam/dashboard.png'],
  },
};

import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <style>{`
          @media (pointer: fine) {
            * { cursor: none !important; }
          }
        `}</style>
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            <CustomCursor />
            <ScrollToTop />
            <ConfigProvider
              theme={{
                token: {
                  colorPrimary: '#0052cc',
                  fontFamily: 'DM Sans, sans-serif',
                },
              }}
            >
              {children}
            </ConfigProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
