'use client';

import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { applyDocumentLanguage } from '@/lib/locale';
import { cn } from '@/lib/format';

export function LanguageSwitch({ className }: { className?: string }) {
  const { i18n } = useTranslation();
  const next = i18n.language === 'ar' ? 'en' : 'ar';

  const change = () => {
    i18n.changeLanguage(next);
    applyDocumentLanguage(next);
  };

  return (
    <button
      type="button"
      onClick={change}
      lang={next}
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-pill px-3 text-sm text-ink-soft transition-colors duration-150 hover:bg-surface-sunken hover:text-ink',
        className,
      )}
    >
      <Languages className="h-4 w-4" aria-hidden />
      {next === 'ar' ? 'العربية' : 'English'}
    </button>
  );
}
