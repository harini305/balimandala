import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const serif = localFont({ variable: '--font-serif', src: [
  { path: '../public/fonts/cormorant-0.woff2', weight: '400' },
  { path: '../public/fonts/cormorant-1.woff2', weight: '500' },
  { path: '../public/fonts/cormorant-2.woff2', weight: '600' }
] });
const sans = localFont({ variable: '--font-sans', src: [
  { path: '../public/fonts/manrope-0.woff2', weight: '400' },
  { path: '../public/fonts/manrope-1.woff2', weight: '500' },
  { path: '../public/fonts/manrope-2.woff2', weight: '600' }
] });

export const metadata = { title: { default: 'Bali Mandala | Northern Bali', template: '%s | Bali Mandala' }, description: 'A beachfront retreat for yoga, meditation and unhurried holidays in Northern Bali.' };

export default function RootLayout({ children }) {
  return <html lang="en"><body className={`${serif.variable} ${sans.variable}`}><Header /><main>{children}</main><Footer /></body></html>;
}
