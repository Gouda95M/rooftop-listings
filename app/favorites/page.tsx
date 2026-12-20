'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Heart } from 'lucide-react';
import { useRequester } from '@/hooks/useRequester';
import type { ListingsResponse } from '@/lib/types';
import { useAppSelector } from '@/store/hooks';
import { buttonClass } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { PropertyCardSkeleton } from '@/components/shared/PropertyCardSkeleton';

export default function FavoritesPage() {
  const { t } = useTranslation();
  const ids = useAppSelector((state) => state.favorites.ids);
  const { data, loading } = useRequester<ListingsResponse>('/api/properties');

  const saved = (data?.items ?? []).filter((property) => ids.includes(property.id));

  return (
    <div className="container-page py-10">
      <header>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">{t('favorites.title')}</h1>
        <p className="mt-1.5 text-sm text-ink-muted">{t('favorites.subtitle')}</p>
      </header>

      <div className="mt-8">
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <PropertyCardSkeleton key={index} />
            ))}
          </div>
        )}

        {!loading && saved.length === 0 && (
          <EmptyState
            icon={<Heart className="h-5 w-5" aria-hidden />}
            title={t('favorites.empty.title')}
            description={t('favorites.empty.body')}
            action={
              <Link href="/properties" className={buttonClass()}>
                {t('favorites.empty.cta')}
              </Link>
            }
          />
        )}

        {!loading && saved.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
