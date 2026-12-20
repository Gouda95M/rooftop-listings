'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useRequester } from '@/hooks/useRequester';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

interface ContactValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const emptyValues: ContactValues = { name: '', email: '', phone: '', message: '' };

export default function ContactPage() {
  const { t } = useTranslation();
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [sent, setSent] = useState(false);

  const { run, loading, error } = useRequester<{ ok: boolean }>('/api/contact', { method: 'post', auto: false });

  const update = (key: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();

    const next: Partial<Record<keyof ContactValues, string>> = {};
    if (!values.name.trim()) next.name = t('contact.form.nameRequired');
    if (!values.email.trim()) next.email = t('contact.form.emailRequired');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = t('contact.form.emailInvalid');
    if (!values.message.trim()) next.message = t('contact.form.messageRequired');

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const result = await run({ body: values });
    if (result?.ok) setSent(true);
  };

  return (
    <div className="container-page py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-600">{t('contact.eyebrow')}</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {t('contact.title')}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{t('contact.subtitle')}</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="p-6 sm:p-8">
          {sent ? (
            <div className="flex flex-col items-start gap-3 py-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
                <CheckCircle2 className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="font-display text-xl font-semibold text-ink">{t('contact.form.successTitle')}</h2>
              <p className="text-sm text-ink-muted">{t('contact.form.successBody')}</p>
              <Button
                variant="outline"
                className="mt-2"
                onClick={() => {
                  setValues(emptyValues);
                  setSent(false);
                }}
              >
                {t('contact.form.another')}
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label={t('contact.form.name')}
                  value={values.name}
                  error={errors.name}
                  onChange={(event) => update('name', event.target.value)}
                  autoComplete="name"
                />
                <Input
                  label={t('contact.form.email')}
                  type="email"
                  value={values.email}
                  error={errors.email}
                  onChange={(event) => update('email', event.target.value)}
                  autoComplete="email"
                  dir="ltr"
                />
              </div>

              <Input
                label={t('contact.form.phone')}
                value={values.phone}
                onChange={(event) => update('phone', event.target.value)}
                autoComplete="tel"
                dir="ltr"
              />

              <Textarea
                label={t('contact.form.message')}
                placeholder={t('contact.form.messagePlaceholder')}
                rows={5}
                value={values.message}
                error={errors.message}
                onChange={(event) => update('message', event.target.value)}
              />

              {error && <p className="text-sm text-danger">{t('common.errorBody')}</p>}

              <Button type="submit" size="lg" loading={loading}>
                {loading ? t('contact.form.sending') : t('contact.form.send')}
              </Button>
            </form>
          )}
        </Card>

        <aside>
          <Card>
            <h2 className="font-display text-lg font-semibold text-ink">{t('contact.office.title')}</h2>

            <div className="mt-5 space-y-4 text-sm text-ink-soft">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
                {t('contact.office.address')}
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
                {t('contact.office.hours')}
              </p>
              <a href="tel:+15125550110" className="flex items-center gap-2.5 hover:text-primary-700">
                <Phone className="h-4 w-4 text-ink-muted" aria-hidden />
                <span dir="ltr">{t('contact.office.phone')}</span>
              </a>
              <a href="mailto:hello@rooftop.example" className="flex items-center gap-2.5 hover:text-primary-700">
                <Mail className="h-4 w-4 text-ink-muted" aria-hidden />
                <span dir="ltr">{t('contact.office.email')}</span>
              </a>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
