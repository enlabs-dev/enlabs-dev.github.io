import React from 'react';
import {ArrowLeft} from 'lucide-react';
import {useI18n} from '../i18n/context';
import {LinkButton} from '../components/ui/Primitives';

export function NotFoundPage() {
  const {t} = useI18n();

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="font-mono text-[13px] font-medium text-[var(--accent)]">404</p>
      <h1 className="mt-3 text-[32px] font-bold text-[var(--text-primary)]">
        {t.common.notFoundTitle}
      </h1>
      <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
        {t.common.notFoundDescription}
      </p>
      <div className="mt-8 flex justify-center">
        <LinkButton to="/" variant="primary" size="md">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.common.backToHome}
        </LinkButton>
      </div>
    </div>
  );
}
