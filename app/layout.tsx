import type { Metadata } from 'next';
import '@fontsource/alan-sans/latin-300.css';
import '@fontsource/alan-sans/latin-400.css';
import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/inter/latin-300.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import '@fontsource/jost/latin-300.css';
import '@fontsource/jost/latin-400.css';
import '@fontsource/jost/latin-500.css';
import '@fontsource/jost/latin-600.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-400-italic.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/rethink-sans/latin-400.css';
import '@fontsource/rethink-sans/latin-500.css';
import '@fontsource/rethink-sans/latin-700.css';
import '@fontsource/shrikhand/latin-400.css';
import '@fontsource/syne/latin-600.css';
import '@fontsource/syne/latin-700.css';
import '@fontsource/syne/latin-800.css';
import './globals.css';
import Cursor from '@/components/site/Cursor';
import FloatingNav from '@/components/site/FloatingNav';
import SiteFooter from '@/components/site/SiteFooter';
import CookieBanner from '@/components/site/CookieBanner';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  metadataBase: new URL('https://rojinrokhosh.com'),
  title: { default: 'Rojin Rokhosh, Product Designer', template: '%s · Rojin Rokhosh' },
  description:
    'Product designer in Rome. 8+ years across fintech, Web3, healthcare and brand.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <FloatingNav />
        {children}
        <SiteFooter />
        <CookieBanner />
        <Cursor />
        <Analytics />
      </body>
    </html>
  );
}
