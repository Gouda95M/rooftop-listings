'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Bath, BedDouble, MapPin, Maximize } from 'lucide-react';
import type { Property } from '@/lib/types';
import { formatPrice, localized } from '@/lib/format';
import { Badge } from '../ui/Badge';
import { FavoriteButton } from './FavoriteButton';

export function PropertyCard({ property }: { property: Property }) {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';

  return (
    <article className="group relative overflow-hidden rounded-lg border border-line bg-surface transition duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <Link href={`/properties/${property.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-raised">
          <Image
            src={property.images[0]}
            alt={localized(property.title, language)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute start-3 top-3 flex gap-2">
            <Badge>{t(`types.${property.type}`)}</Badge>
            {property.featured && <Badge tone="accent">{t('common.featured')}</Badge>}
          </div>
        </div>

        <div className="space-y-3 p-5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-display text-xl font-semibold text-ink">
              <bdi dir="ltr">{formatPrice(property.price, language)}</bdi>
            </p>
            <p className="text-xs text-ink-muted">
              {t('common.year')} {property.yearBuilt}
            </p>
          </div>

          <div>
            <h3 className="text-[15px] font-medium leading-snug text-ink">{localized(property.title, language)}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {localized(property.location, language)}
            </p>
          </div>

          <div className="flex items-center gap-4 border-t border-line pt-3 text-sm text-ink-soft">
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-primary-600" aria-hidden />
              {property.rooms}
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-primary-600" aria-hidden />
              {property.bathrooms}
            </span>
            <span className="flex items-center gap-1.5">
              <Maximize className="h-4 w-4 text-primary-600" aria-hidden />
              {property.area} {t('common.sqm')}
            </span>
          </div>
        </div>
      </Link>

      <div className="absolute end-3 top-3 z-10">
        <FavoriteButton id={property.id} />
      </div>
    </article>
  );
}
