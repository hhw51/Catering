import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Fresh Catering Service | Hot & Fresh Food Delivery',
  description: 'Premium catering service delivering hot and fresh food for all your events. Professional catering with a focus on quality and taste.',
  keywords: 'catering, food delivery, event catering, fresh food, hot food delivery, professional catering service',
  openGraph: {
    title: 'Fresh Catering Service | Hot & Fresh Food Delivery',
    description: 'Premium catering service delivering hot and fresh food for all your events.',
    type: 'website',
    locale: 'en_US',
    url: 'https://freshcatering.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fresh Catering Service | Hot & Fresh Food Delivery',
    description: 'Premium catering service delivering hot and fresh food for all your events.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}