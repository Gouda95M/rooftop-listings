'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check, Mail, MapPin, Phone } from 'lucide-react';
import { useRequester } from '@/hooks/useRequester';
import type { PropertyResponse } from '@/lib/types';
import { formatDate, formatPrice, localized } from '@/lib/format';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { FavoriteButton } from '@/components/shared/FavoriteButton';
import { MapPanel } from '@/components/shared/MapPanel';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { PropertyGallery } from '@/components/shared/PropertyGallery';
import { PropertySpecs } from '@/components/shared/PropertySpecs';
import { SectionHeading } from '@/components/shared/SectionHeading';

export default function PropertyPage() {
  const params = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';
  const { data, loading, error, refetch } = useRequester<PropertyResponse>(
    params?.id ? `/api/properties/${params.id}` : null,
  );

  if (loading) {
    return (
      <div className="container-page py-10">
        <Skeleton className="h-4 w-28" />
        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <Skeleton className="aspect-[16/10] w-full" />
            <Skeleton className="mt-8 h-8 w-3/4" />
            <Skeleton className="mt-3 h-4 w-1/3" />
            <Skeleton className="mt-8 h-24 w-full" />
          </div>
          <Skeleton className="h-72 w-full" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title={t('property.notFound.title')}
          description={t('property.notFound.body')}
          action={
            <div className="flex gap-3">
              <button type="button" onClick={refetch} className={buttonClass({ variant: 'outline' })}>
                {t('common.retry')}
              </button>
              <Link href="/properties" className={buttonClass()}>
                {t('property.notFound.cta')}
              </Link>
            </div>
          }
        />
      </div>
    );
  }

  const { property, agent, similar } = data;
  const title = localized(property.title, language);

  return (
    <div className="container-page py-8">
      <Link
        href="/properties"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
        {t('property.back')}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <PropertyGallery images={property.images} alt={title} />

          <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge tone="primary">{t(`types.${property.type}`)}</Badge>
                {property.featured && <Badge tone="accent">{t('common.featured')}</Badge>}
              </div>
              <h1 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight text-ink">
                {title}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-muted">
                <MapPin className="h-4 w-4" aria-hidden />
                {localized(property.location, language)}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="text-end">
                <p className="font-display text-3xl font-semibold text-ink">
                  <bdi dir="ltr">{formatPrice(property.price, language)}</bdi>
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {t('property.listedOn', { date: formatDate(property.listedAt, language) })}
                </p>
              </div>
              <FavoriteButton id={property.id} className="border border-line" />
            </div>
          </div>

          <div className="mt-7">
            <PropertySpecs property={property} />
          </div>

          <section className="mt-10">
            <h2 className="font-display text-xl font-semibold text-ink">{t('property.description')}</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.8] text-ink-soft">
              {localized(property.description, language)}
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-xl font-semibold text-ink">{t('property.features')}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {property.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2.5 text-sm text-ink-soft">
                  <Check className="h-4 w-4 text-success" aria-hidden />
                  {t(`features.${feature}`)}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-xl font-semibold text-ink">{t('property.location')}</h2>
            <MapPanel properties={[property]} activeId={property.id} className="mt-4 h-64" />
          </section>
        </div>

        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">{t('property.agent')}</p>

            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-700 font-display text-sm font-semibold text-white">
                {agent.initials}
              </span>
              <div>
                <p className="font-medium text-ink">{localized(agent.name, language)}</p>
                <p className="text-sm text-ink-muted">{localized(agent.role, language)}</p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-ink-soft">
              <a href={`tel:${agent.phone}`} className="flex items-center gap-2 hover:text-primary-700">
                <Phone className="h-4 w-4 text-ink-muted" aria-hidden />
                <span dir="ltr">{agent.phone}</span>
              </a>
              <a href={`mailto:${agent.email}`} className="flex items-center gap-2 hover:text-primary-700">
                <Mail className="h-4 w-4 text-ink-muted" aria-hidden />
                <span dir="ltr">{agent.email}</span>
              </a>
            </div>

            <Link href="/contact" className={buttonClass({ fullWidth: true, className: 'mt-5' })}>
              {t('property.contactAgent')}
            </Link>
          </Card>

          <Card>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-ink-muted">{t('property.referenceLabel')}</dt>
                <dd className="font-medium text-ink" dir="ltr">{property.id.toUpperCase()}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-muted">{t('property.year')}</dt>
                <dd className="font-medium text-ink">{property.yearBuilt}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-muted">{t('property.area')}</dt>
                <dd className="font-medium text-ink">
                  {property.area} {t('common.sqm')}
                </dd>
              </div>
            </dl>
          </Card>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <SectionHeading title={t('property.similar')} action={{ label: t('home.featured.action'), href: '/properties' }} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
