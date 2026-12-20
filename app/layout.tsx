import type { Metadata } from 'next';
import { Cairo, Inter, Manrope } from 'next/font/google';
import { cookies } from 'next/headers';
import './globals.css';
import { Providers } from './providers';
import { SiteHeader } from '@/components/shared/SiteHeader';
import { SiteFooter } from '@/components/shared/SiteFooter';
import { LANGUAGE_COOKIE, isLanguage } from '@/lib/locale';
import type { Language } from '@/lib/types';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'Rooftop — homes for sale in Austin',
    template: '%s · Rooftop',
  },
  description: 'A three-agent Austin agency listing homes it has walked through itself.',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const stored = cookieStore.get(LANGUAGE_COOKIE)?.value;
  const language: Language = isLanguage(stored) ? stored : 'en';

  return (
    <html
      lang={language}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`${inter.variable} ${manrope.variable} ${cairo.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <Providers language={language}>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
