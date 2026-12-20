'use client';

import { useTranslation } from 'react-i18next';
import { RotateCcw, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resetFilters, setFilter, type FiltersState } from '@/store/slices/filtersSlice';
import type { PropertyType } from '@/lib/types';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

const types: Array<PropertyType | 'all'> = ['all', 'apartment', 'house', 'villa', 'studio', 'townhouse'];
const roomOptions = ['any', '1', '2', '3', '4'];

interface FiltersPanelProps {
  total?: number;
  onClose?: () => void;
}

export function FiltersPanel({ total, onClose }: FiltersPanelProps) {
  const { t } = useTranslation();
  const filters = useAppSelector((state) => state.filters);
  const dispatch = useAppDispatch();

  function update<K extends keyof FiltersState>(key: K, value: FiltersState[K]) {
    dispatch(setFilter({ key, value }));
  }

  return (
    <div className="rounded-lg border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-base font-semibold text-ink">{t('filters.title')}</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => dispatch(resetFilters())}
            className="inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1.5 text-xs text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            {t('common.reset')}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t('common.close')}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:bg-surface-sunken"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <Input
          label={t('filters.keyword')}
          placeholder={t('filters.keywordPlaceholder')}
          value={filters.q}
          onChange={(event) => update('q', event.target.value)}
        />

        <Select label={t('filters.type')} value={filters.type} onChange={(event) => update('type', event.target.value as FiltersState['type'])}>
          {types.map((type) => (
            <option key={type} value={type}>
              {type === 'all' ? t('filters.allTypes') : t(`types.${type}`)}
            </option>
          ))}
        </Select>

        <div>
          <p className="mb-1.5 text-sm font-medium text-ink-soft">{t('filters.price')}</p>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              placeholder={t('filters.min')}
              aria-label={`${t('filters.price')} ${t('filters.min')}`}
              value={filters.minPrice}
              onChange={(event) => update('minPrice', event.target.value)}
            />
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              placeholder={t('filters.max')}
              aria-label={`${t('filters.price')} ${t('filters.max')}`}
              value={filters.maxPrice}
              onChange={(event) => update('maxPrice', event.target.value)}
            />
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-sm font-medium text-ink-soft">{t('filters.area')}</p>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              placeholder={t('filters.min')}
              aria-label={`${t('filters.area')} ${t('filters.min')}`}
              value={filters.minArea}
              onChange={(event) => update('minArea', event.target.value)}
            />
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              placeholder={t('filters.max')}
              aria-label={`${t('filters.area')} ${t('filters.max')}`}
              value={filters.maxArea}
              onChange={(event) => update('maxArea', event.target.value)}
            />
          </div>
        </div>

        <Select label={t('filters.rooms')} value={filters.rooms} onChange={(event) => update('rooms', event.target.value)}>
          {roomOptions.map((option) => (
            <option key={option} value={option}>
              {option === 'any' ? t('filters.anyRooms') : t(`filters.${['', 'onePlus', 'twoPlus', 'threePlus', 'fourPlus'][Number(option)]}`)}
            </option>
          ))}
        </Select>
      </div>

      {typeof total === 'number' && (
        <p className="mt-5 border-t border-line pt-4 text-xs text-ink-muted">{t('filters.results', { total })}</p>
      )}
    </div>
  );
}
