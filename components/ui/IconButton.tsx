'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/format';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: 'surface' | 'ghost';
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, tone = 'surface', className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-150',
        tone === 'surface'
          ? 'bg-surface/90 text-ink-soft shadow-card backdrop-blur hover:text-primary-700'
          : 'text-ink-muted hover:bg-surface-sunken hover:text-ink',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
});
