'use client';

import { Bath, BedDouble, CalendarRange, Maximize } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Property } from '@/lib/types';

export function PropertySpecs({ property }: { property: Property }) {
  const { t } = useTranslation();

  const items = [
    { icon: BedDouble, label: t('property.rooms'), value: property.rooms },
    { icon: Bath, label: t('property.baths'), value: property.bathrooms },
    { icon: Maximize, label: t('property.area'), value: `${property.area} ${t('common.sqm')}` },
    { icon: CalendarRange, label: t('property.year'), value: property.yearBuilt },
  ];

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="bg-surface p-4">
          <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
            <Icon className="h-3.5 w-3.5" aria-hidden />
            {label}
          </dt>
          <dd className="mt-1 font-display text-lg font-semibold text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
