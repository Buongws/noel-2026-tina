import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import '@fontsource/phudu/600.css';
import '@fontsource/phudu/800.css';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/patrick-hand/400.css';
import '../album/album.css';

export const metadata: Metadata = {
  title: 'Năm 2026 của chúng mình',
  description: 'Album kỉ niệm 12 tháng, bấm để chuyển trang.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#a41e2e' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>
        {/* Danh sách ảnh, video và story có sẵn. Không có file này thì album bắt đầu trống. */}
        <Script src="/album/album.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  );
}
