'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useRequester } from '@/hooks/useRequester';
import type { ListingsResponse } from '@/lib/types';
import { formatNumber } from '@/lib/format';
import { buttonClass } from '@/components/ui/Button';

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';
  const { data } = useRequester<ListingsResponse>('/api/properties');

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-600">{t('about.eyebrow')}</p>
            <h1 className="mt-4 max-w-xl font-display text-[2.2rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-4xl">
              {t('about.title')}
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink-soft">{t('about.lead')}</p>
            <div className="mt-4 max-w-lg space-y-3 text-[15px] leading-relaxed text-ink-muted">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-raised">
            <Image
              src="/images/home-11.jpg"
              alt={t('brand.tagline')}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <dl className="grid gap-6 sm:grid-cols-3">
          {[
            { value: '210', label: t('about.stats.sold') },
            { value: '26', label: t('about.stats.days') },
            { value: '3', label: t('about.stats.agents') },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-line bg-surface p-6">
              <dd className="font-display text-3xl font-semibold text-primary-700">
                {formatNumber(Number(item.value), language)}
              </dd>
              <dt className="mt-1 text-sm text-ink-muted">{item.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-line bg-surface py-16">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">{t('about.values.title')}</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {['one', 'two', 'three'].map((key) => (
              <div key={key} className="rounded-lg border border-line bg-surface-raised p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{t(`about.values.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t(`about.values.${key}.body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-surface px-8 py-9 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl font-semibold text-ink">{t('contact.office.title')}</p>
            <p className="mt-1.5 text-sm text-ink-muted">{t('contact.office.address')}</p>
            <p className="mt-1 text-sm text-ink-muted">{t('contact.office.hours')}</p>
          </div>
          <Link href="/contact" className={buttonClass({ size: 'lg' })}>
            {t('about.cta')}
          </Link>
        </div>

        {data && (
          <p className="mt-6 text-xs text-ink-muted">
            {t('home.stats.listings')}: {formatNumber(data.total, language)}
          </p>
        )}
      </section>
    </>
  );
}
