import { cn } from '@/lib/format';

const tones = {
  neutral: 'bg-surface/95 text-ink-soft ring-1 ring-line',
  primary: 'bg-primary-50 text-primary-800',
  accent: 'bg-accent-100 text-accent-500',
  success: 'bg-success/10 text-success',
  danger: 'bg-danger/10 text-danger',
} as const;

export interface BadgeProps {
  tone?: keyof typeof tones;
  className?: string;
  children: React.ReactNode;
}

export function Badge({ tone = 'neutral', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill px-2.5 py-1 text-xs font-medium backdrop-blur',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
