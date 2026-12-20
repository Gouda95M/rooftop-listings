'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Menu, X } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { cn } from '@/lib/format';
import { LanguageSwitch } from './LanguageSwitch';

const links = [
  { href: '/', key: 'nav.home' },
  { href: '/properties', key: 'nav.properties' },
  { href: '/about', key: 'nav.about' },
  { href: '/contact', key: 'nav.contact' },
];

function RoofMark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary-700 text-white">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 10.5V20h12v-9.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function SiteHeader() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const saved = useAppSelector((state) => state.favorites.ids.length);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur">
      <div className="container-page flex h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <RoofMark />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight text-ink">{t('brand.name')}</span>
            <span className="block text-[11px] uppercase tracking-[0.14em] text-ink-muted">{t('brand.tagline')}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-pill px-3.5 py-2 text-sm transition-colors duration-150',
                isActive(link.href) ? 'bg-primary-50 text-primary-800' : 'text-ink-soft hover:bg-surface-sunken',
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitch className="hidden sm:inline-flex" />
          <Link
            href="/favorites"
            aria-label={t('nav.favorites')}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-surface-sunken hover:text-primary-700"
          >
            <Heart className="h-[18px] w-[18px]" aria-hidden />
            {saved > 0 && (
              <span className="absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-400 px-1 text-[10px] font-semibold text-ink">
                {saved}
              </span>
            )}
          </Link>
          {pathname !== '/contact' && (
            <Link
              href="/contact"
              className="hidden h-9 items-center rounded-pill bg-primary-600 px-4 text-sm font-medium text-white transition-colors hover:bg-primary-700 sm:inline-flex"
            >
              {t('nav.contact')}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? t('nav.close') : t('nav.menu')}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-surface-sunken md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-surface md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-md px-3 py-2.5 text-sm',
                  isActive(link.href) ? 'bg-primary-50 text-primary-800' : 'text-ink-soft',
                )}
              >
                {t(link.key)}
              </Link>
            ))}
            <Link href="/favorites" className="rounded-md px-3 py-2.5 text-sm text-ink-soft">
              {t('nav.favorites')}
            </Link>
            <div className="mt-1 border-t border-line pt-2">
              <LanguageSwitch />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
