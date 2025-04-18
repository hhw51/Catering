import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import ContactUsFloatingIcons from '@/components/ContactUsFloatingIcons';
import Footer from '@/components/Footer';
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Fozia's Kitchen | Fresh Catering Service | Hot & Fresh Food Delivery",
  description: "Fozia's Kitchen offers premium catering service delivering hot and fresh food for all your events. Professional catering with a focus on quality and taste.",
  keywords: 'catering, food delivery, event catering, fresh food, hot food delivery, professional catering service, Fozia\'s Kitchen',
  openGraph: {
    title: "Fozia's Kitchen | Fresh Catering Service | Hot & Fresh Food Delivery",
    description: "Fozia's Kitchen offers premium catering service delivering hot and fresh food for all your events.",
    type: 'website',
    locale: 'en_US',
    url: 'https://foziaskitchen.com',
    images: [
      {
        url: 'https://foziaskitchen.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Fozia\'s Kitchen - Hot & Fresh Food Delivery'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: "Fozia's Kitchen | Fresh Catering Service | Hot & Fresh Food Delivery",
    description: "Fozia's Kitchen offers premium catering service delivering hot and fresh food for all your events.",
    images: [
      {
        url: 'https://foziaskitchen.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Fozia\'s Kitchen - Hot & Fresh Food Delivery'
      }
    ]
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/logo.jpg" />
        
        {/* Google Ads Global Site Tag (gtag.js) */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=YOUR_TRACKING_ID`}></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'YOUR_TRACKING_ID');
            `,
          }}
        ></script>
      </head>
      <body className={inter.className}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Toaster />
        <div className="fixed bottom-1/3 md:bottom-1/4 left-1">
          <ContactUsFloatingIcons />
        </div>
        <Footer />
      </body>
    </html>
  );
}
