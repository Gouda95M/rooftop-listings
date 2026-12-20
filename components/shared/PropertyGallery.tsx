'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/format';
import { IconButton } from '../ui/IconButton';

interface PropertyGalleryProps {
  images: string[];
  alt: string;
}

export function PropertyGallery({ images, alt }: PropertyGalleryProps) {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const total = images.length;

  const step = (direction: number) => setActive((current) => (current + direction + total) % total);

  return (
    <div>
      <div className="group relative aspect-[16/10] overflow-hidden rounded-lg bg-surface-raised">
        <Image
          src={images[active]}
          alt={`${alt} — ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3">
          <span className="rounded-pill bg-ink/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            {active + 1} / {total}
          </span>
          <div className="flex gap-2">
            <IconButton label={t('property.gallery.previous')} onClick={() => step(-1)}>
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </IconButton>
            <IconButton label={t('property.gallery.next')} onClick={() => step(1)}>
              <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </IconButton>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`${alt} — ${index + 1}`}
            aria-current={index === active}
            className={cn(
              'relative aspect-[4/3] overflow-hidden rounded-md border-2 transition',
              index === active ? 'border-primary-600' : 'border-transparent opacity-80 hover:opacity-100',
            )}
          >
            <Image src={image} alt="" fill sizes="20vw" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
