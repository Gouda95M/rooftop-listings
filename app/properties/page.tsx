'use client';

import { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { LayoutGrid, Map as MapIcon, SlidersHorizontal } from 'lucide-react';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useRequester } from '@/hooks/useRequester';
import type { ListingsResponse } from '@/lib/types';
import { cn } from '@/lib/format';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resetFilters, setFilter, type SortKey } from '@/store/slices/filtersSlice';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Select } from '@/components/ui/Select';
import { FiltersPanel } from '@/components/shared/FiltersPanel';
import { MapPanel } from '@/components/shared/MapPanel';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { PropertyCardSkeleton } from '@/components/shared/PropertyCardSkeleton';

const sortKeys: SortKey[] = ['newest', 'price-asc', 'price-desc', 'area-desc'];

export default function PropertiesPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const debounced = useDebouncedValue(filters, 350);
  const searchParams = useSearchParams();
  const [view, setView] = useState<'grid' | 'map'>(searchParams.get('view') === 'map' ? 'map' : 'grid');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const params = useMemo(() => {
    const next: Record<string, string> = { sort: debounced.sort };
    if (debounced.q) next.q = debounced.q;
    if (debounced.type !== 'all') next.type = debounced.type;
    if (debounced.minPrice) next.minPrice = debounced.minPrice;
    if (debounced.maxPrice) next.maxPrice = debounced.maxPrice;
    if (debounced.minArea) next.minArea = debounced.minArea;
    if (debounced.maxArea) next.maxArea = debounced.maxArea;
    if (debounced.rooms !== 'any') next.rooms = debounced.rooms;
    return next;
  }, [debounced]);

  const { data, loading, error, refetch } = useRequester<ListingsResponse>('/api/properties', { params });
  const items = data?.items ?? [];

  return (
    <div className="container-page py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">{t('nav.properties')}</h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            {loading ? `${t('common.loading')}…` : t('common.results', { count: data?.total ?? 0, total: data?.total ?? 0 })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setDrawerOpen(true)}>
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            {t('common.filters')}
          </Button>

          <div className="w-48">
            <Select
              aria-label={t('common.sortBy')}
              value={filters.sort}
              onChange={(event) => dispatch(setFilter({ key: 'sort', value: event.target.value as SortKey }))}
            >
              {sortKeys.map((key) => (
                <option key={key} value={key}>
                  {t(`sort.${key}`)}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex rounded-pill border border-line bg-surface p-1">
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-pressed={view === 'grid'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-sm transition',
                view === 'grid' ? 'bg-primary-50 text-primary-800' : 'text-ink-muted hover:text-ink',
              )}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden />
              {t('map.list')}
            </button>
            <button
              type="button"
              onClick={() => setView('map')}
              aria-pressed={view === 'map'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-sm transition',
                view === 'map' ? 'bg-primary-50 text-primary-800' : 'text-ink-muted hover:text-ink',
              )}
            >
              <MapIcon className="h-4 w-4" aria-hidden />
              {t('map.grid')}
            </button>
          </div>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <FiltersPanel total={data?.total} />
          </div>
        </aside>

        <div>
          {error && (
            <EmptyState
              title={t('common.errorTitle')}
              description={t('common.errorBody')}
              action={<Button variant="outline" onClick={refetch}>{t('common.retry')}</Button>}
            />
          )}

          {!error && loading && (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <PropertyCardSkeleton key={index} />
              ))}
            </div>
          )}

          {!error && !loading && items.length === 0 && (
            <EmptyState
              title={t('properties.empty.title')}
              description={t('properties.empty.body')}
              action={<Button variant="outline" onClick={() => dispatch(resetFilters())}>{t('filters.reset')}</Button>}
            />
          )}

          {!error && !loading && items.length > 0 && view === 'grid' && (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          {!error && !loading && items.length > 0 && view === 'map' && (
            <MapPanel
              properties={items}
              className="h-[420px] sm:h-[560px]"
              onSelect={(id) => router.push(`/properties/${id}`)}
            />
          )}
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label={t('common.close')}
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-ink/40"
          />
          <div className="absolute inset-y-0 start-0 w-[86%] max-w-sm overflow-y-auto bg-surface-sunken p-4">
            <FiltersPanel total={data?.total} onClose={() => setDrawerOpen(false)} />
            <Button fullWidth className="mt-3" onClick={() => setDrawerOpen(false)}>
              {t('common.viewAll')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
