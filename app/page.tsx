'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { ArrowRight, MapPin } from 'lucide-react';
import { useRequester } from '@/hooks/useRequester';
import type { ListingsResponse, LocalizedText } from '@/lib/types';
import { formatNumber, formatPrice, localized } from '@/lib/format';
import { useAppDispatch } from '@/store/hooks';
import { setFilters } from '@/store/slices/filtersSlice';
import { Button, buttonClass } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { PropertyCardSkeleton } from '@/components/shared/PropertyCardSkeleton';
import { SearchBar } from '@/components/shared/SearchBar';
import { SectionHeading } from '@/components/shared/SectionHeading';

interface NeighborhoodCount {
  name: LocalizedText;
  total: number;
}

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';
  const dispatch = useAppDispatch();
  const { data, loading, error, refetch } = useRequester<ListingsResponse>('/api/properties');

  const items = data?.items ?? [];
  const featured = items.filter((property) => property.featured).slice(0, 3);
  const spot = featured[0];

  const neighborhoods: NeighborhoodCount[] = [];
  items.forEach((property) => {
    const found = neighborhoods.find((entry) => entry.name.en === property.neighborhood.en);
    if (found) found.total += 1;
    else neighborhoods.push({ name: property.neighborhood, total: 1 });
  });
  neighborhoods.sort((a, b) => b.total - a.total);

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page grid gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary-600">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {t('home.eyebrow')}
            </p>
            <h1 className="mt-4 max-w-xl font-display text-[2.4rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              {t('home.title')}
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink-muted">{t('home.subtitle')}</p>

            <div className="mt-7 max-w-xl">
              <SearchBar />
            </div>

            <dl className="mt-9 grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:gap-x-7">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">{t('home.stats.listings')}</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                  {formatNumber(items.length || 12, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">{t('home.stats.neighborhoods')}</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                  {formatNumber(neighborhoods.length || 9, language)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">{t('home.stats.years')}</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink">12</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-raised lg:aspect-[4/5]">
              <Image
                src="/images/home-02.jpg"
                alt={t('brand.tagline')}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-[50%_62%]"
              />
            </div>

            {spot && (
              <Link
                href={`/properties/${spot.id}`}
                className="absolute -bottom-6 start-4 w-[260px] rounded-lg border border-line bg-surface p-4 shadow-lift transition hover:-translate-y-0.5 sm:start-8"
              >
                <p className="text-[11px] uppercase tracking-[0.14em] text-primary-600">{t('home.featured.eyebrow')}</p>
                <p className="mt-1.5 font-display text-lg font-semibold text-ink">
                  <bdi dir="ltr">{formatPrice(spot.price, language)}</bdi>
                </p>
                <p className="mt-0.5 text-sm text-ink-muted">{localized(spot.neighborhood, language)}</p>
                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-primary-700">
                  {t('common.viewDetails')}
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
                </p>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="container-page py-16 pt-20">
        <SectionHeading
          eyebrow={t('home.featured.eyebrow')}
          title={t('home.featured.title')}
          subtitle={t('home.featured.subtitle')}
          action={{ label: t('home.featured.action'), href: '/properties' }}
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading &&
            Array.from({ length: 3 }).map((_, index) => <PropertyCardSkeleton key={index} />)}

          {!loading && error && (
            <div className="sm:col-span-2 lg:col-span-3">
              <EmptyState
                title={t('common.errorTitle')}
                description={t('common.errorBody')}
                action={<Button variant="outline" onClick={refetch}>{t('common.retry')}</Button>}
              />
            </div>
          )}

          {!loading && !error && featured.map((property) => <PropertyCard key={property.id} property={property} />)}
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow={t('home.neighborhoods.eyebrow')}
            title={t('home.neighborhoods.title')}
            subtitle={t('home.neighborhoods.subtitle')}
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {neighborhoods.slice(0, 4).map((entry) => (
              <Link
                key={entry.name.en}
                href="/properties"
                onClick={() => dispatch(setFilters({ q: localized(entry.name, language), type: 'all' }))}
                className="group flex items-center justify-between rounded-lg border border-line bg-surface-raised px-5 py-6 transition hover:border-primary-300 hover:bg-surface"
              >
                <div>
                  <p className="font-display text-lg font-semibold text-ink">{localized(entry.name, language)}</p>
                  <p className="mt-1 text-sm text-ink-muted">{t('home.neighborhoods.count', { count: entry.total, total: entry.total })}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-primary-600 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <SectionHeading eyebrow={t('home.process.eyebrow')} title={t('home.process.title')} />

        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {['step1', 'step2', 'step3'].map((step, index) => (
            <li key={step} className="rounded-lg border border-line bg-surface p-6">
              <span className="font-display text-sm font-semibold text-primary-600">0{index + 1}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">{t(`home.process.${step}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t(`home.process.${step}.body`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-primary-800 px-8 py-10 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-white">{t('home.cta.title')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-primary-100">{t('home.cta.body')}</p>
          </div>
          <Link href="/contact" className={buttonClass({ variant: 'accent', size: 'lg' })}>
            {t('home.cta.button')}
          </Link>
        </div>
      </section>
    </>
  );
}
