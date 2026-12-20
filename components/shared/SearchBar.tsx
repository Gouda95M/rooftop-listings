'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import type { PropertyType } from '@/lib/types';
import { useAppDispatch } from '@/store/hooks';
import { setFilters } from '@/store/slices/filtersSlice';
import { Button } from '../ui/Button';

const types: Array<PropertyType | 'all'> = ['all', 'apartment', 'house', 'villa', 'studio', 'townhouse'];

export function SearchBar() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [keyword, setKeyword] = useState('');
  const [type, setType] = useState<PropertyType | 'all'>('all');

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    dispatch(setFilters({ q: keyword.trim(), type }));
    router.push('/properties');
  };

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-2 shadow-card sm:flex-row sm:items-center"
    >
      <div className="flex flex-1 items-center gap-2 px-2">
        <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
        <input
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder={t('home.searchPlaceholder')}
          aria-label={t('filters.keyword')}
          className="h-10 w-full bg-transparent text-sm text-ink placeholder:text-ink-muted/80 focus:outline-none"
        />
      </div>

      <select
        value={type}
        onChange={(event) => setType(event.target.value as PropertyType | 'all')}
        aria-label={t('filters.type')}
        className="h-10 rounded-md border border-line bg-surface-raised px-3 text-sm text-ink-soft focus:border-primary-400 focus:outline-none sm:border-transparent sm:bg-transparent"
      >
        {types.map((option) => (
          <option key={option} value={option}>
            {option === 'all' ? t('filters.allTypes') : t(`types.${option}`)}
          </option>
        ))}
      </select>

      <Button type="submit" className="sm:px-6">
        {t('home.searchButton')}
      </Button>
    </form>
  );
}
