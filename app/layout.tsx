import type { Metadata } from 'next';
import { Providers } from '@/src/components/Providers';
import '@/src/globals.css';

export const metadata: Metadata = {
  title: 'Cashback Shopee Affiliate',
  description: 'Kiếm tiền từ affiliate links Shopee',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" data-theme="light">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
