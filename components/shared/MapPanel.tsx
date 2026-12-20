'use client';

import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { Property } from '@/lib/types';
import { cn, formatPriceShort } from '@/lib/format';

interface MapPanelProps {
  properties: Property[];
  activeId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
}

interface Plotted {
  property: Property;
  x: number;
  y: number;
}

function plot(properties: Property[]): Plotted[] {
  if (!properties.length) return [];
  if (properties.length === 1) return [{ property: properties[0], x: 50, y: 48 }];

  const lats = properties.map((item) => item.coordinates.lat);
  const lngs = properties.map((item) => item.coordinates.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const raw = properties.map((property) => {
    const x = 12 + ((property.coordinates.lng - minLng) / (maxLng - minLng || 1)) * 76;
    const y = 14 + (1 - (property.coordinates.lat - minLat) / (maxLat - minLat || 1)) * 72;
    return { property, x, y };
  });

  // nudge overlapping pins downwards so the price labels stay readable
  const placed: Plotted[] = [];
  for (const point of raw) {
    let y = point.y;
    let guard = 0;
    while (placed.some((other) => Math.abs(other.x - point.x) < 10 && Math.abs(other.y - y) < 8) && guard < 8) {
      y = Math.min(92, y + 7);
      guard += 1;
    }
    placed.push({ ...point, y });
  }

  return placed;
}

export function MapPanel({ properties, activeId, onSelect, className }: MapPanelProps) {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';
  const points = useMemo(() => plot(properties), [properties]);

  return (
    <div>
      <div className={cn('relative overflow-hidden rounded-lg border border-line bg-[#eef2ec]', className)}>
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <rect width="100" height="100" fill="#eef2ec" />
          <g stroke="#dde5db" strokeWidth="1.6">
            <path d="M0 24 H100" />
            <path d="M0 51 H100" />
            <path d="M0 77 H100" />
            <path d="M17 0 V100" />
            <path d="M43 0 V100" />
            <path d="M69 0 V100" />
            <path d="M87 0 V100" />
          </g>
          <g fill="#e4ecdf">
            <rect x="20" y="27" width="19" height="20" rx="2.5" />
            <rect x="46" y="55" width="20" height="18" rx="2.5" />
            <rect x="72" y="27" width="12" height="20" rx="2.5" />
          </g>
          <path
            d="M-4 63 C 18 59, 33 73, 54 67 S 84 54, 104 60"
            fill="none"
            stroke="#cfdfe6"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path d="M0 24 H100" stroke="#f6f8f4" strokeWidth="0.9" />
        </svg>

        {points.map(({ property, x, y }) => {
          const active = property.id === activeId;

          return (
            <button
              key={property.id}
              type="button"
              onClick={() => onSelect?.(property.id)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-pill border px-2.5 py-1 text-xs font-semibold shadow-card transition duration-200',
                active
                  ? 'z-10 scale-105 border-primary-700 bg-primary-700 text-white'
                  : 'border-line bg-surface text-ink hover:border-primary-400 hover:text-primary-700',
              )}
            >
              <bdi dir="ltr">{formatPriceShort(property.price, language)}</bdi>
            </button>
          );
        })}
      </div>

      <p className="mt-2 text-[11px] text-ink-muted">
        {t('map.caption')} · {t('map.hint')}
      </p>
    </div>
  );
}
