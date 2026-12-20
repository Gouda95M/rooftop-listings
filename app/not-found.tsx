'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { buttonClass } from '@/components/ui/Button';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="container-page flex min-h-[50vh] flex-col items-start justify-center py-20">
      <p className="font-display text-sm font-semibold text-primary-600">404</p>
      <h1 className="mt-3 max-w-lg font-display text-3xl font-semibold tracking-tight text-ink">{t('notFound.title')}</h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-muted">{t('notFound.body')}</p>
      <Link href="/" className={buttonClass({ className: 'mt-6' })}>
        {t('notFound.cta')}
      </Link>
    </div>
  );
}
