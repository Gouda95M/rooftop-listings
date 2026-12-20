'use client';

import { Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/format';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleFavorite } from '@/store/slices/favoritesSlice';
import { IconButton } from '../ui/IconButton';

export function FavoriteButton({ id, className }: { id: string; className?: string }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const saved = useAppSelector((state) => state.favorites.ids.includes(id));

  return (
    <IconButton
      label={saved ? t('common.saved') : t('common.save')}
      aria-pressed={saved}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        dispatch(toggleFavorite(id));
      }}
    >
      <Heart className={cn('h-4 w-4 transition-colors', saved ? 'fill-danger text-danger' : 'text-ink-soft')} aria-hidden />
    </IconButton>
  );
}
