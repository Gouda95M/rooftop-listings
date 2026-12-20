import { cn } from '@/lib/format';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
}

export function Card({ padded = true, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn('rounded-lg border border-line bg-surface', padded && 'p-6', className)}
      {...rest}
    >
      {children}
    </div>
  );
}
