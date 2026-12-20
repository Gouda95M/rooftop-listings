'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export function SiteFooter() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-display text-lg font-semibold text-ink">{t('brand.name')}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">{t('footer.blurb')}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">{t('footer.explore')}</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            <li><Link href="/properties" className="hover:text-primary-700">{t('nav.properties')}</Link></li>
            <li><Link href="/about" className="hover:text-primary-700">{t('nav.about')}</Link></li>
            <li><Link href="/favorites" className="hover:text-primary-700">{t('nav.favorites')}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">{t('footer.contact')}</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            <li dir="ltr">{t('contact.office.phone')}</li>
            <li dir="ltr">{t('contact.office.email')}</li>
            <li className="text-ink-muted">{t('contact.office.address')}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.rights', { year })}</p>
          <p>{t('footer.demo')}</p>
        </div>
      </div>
    </footer>
  );
}
