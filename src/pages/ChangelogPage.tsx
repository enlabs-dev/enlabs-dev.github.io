import React from 'react';
import {useI18n} from '../i18n/context';
import {Breadcrumbs} from '../components/ui/Primitives';

export function ChangelogPage() {
  const {t} = useI18n();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          {label: t.nav.home, to: '/'},
          {label: t.webmemory.breadcrumb, to: '/webmemory/'},
          {label: t.changelog.breadcrumb},
        ]}
      />

      <header className="border-b border-[var(--border)] pb-8">
        <p className="font-mono text-[12.5px] text-[var(--accent)]">WebMemory</p>
        <h1 className="mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-tight text-[var(--text-primary)]">
          {t.changelog.title}
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
          {t.changelog.subtitle}
        </p>
        <p className="mt-3 text-[13.5px] text-[var(--text-secondary)]">
          {t.changelog.scopeNote}
        </p>
      </header>

      {/* Vertical Timeline */}
      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px bg-[var(--border)] sm:left-[126px]"
        />

        <ol className="space-y-10">
          {t.changelog.entries.map((entry, idx) => (
            <li
              key={entry.version}
              className="relative grid gap-3 pl-7 sm:grid-cols-[110px_1fr] sm:gap-10 sm:pl-0"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute left-[2px] top-1.5 h-3 w-3 rounded-full border-2 sm:left-[121px] ${
                  idx === 0
                    ? 'border-[var(--accent)] bg-[var(--accent)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-canvas)]'
                }`}
              />

              {/* Version column */}
              <div className="sm:pr-2 sm:text-right">
                <p className="font-mono text-[15px] font-semibold tabular-nums text-[var(--text-primary)]">
                  {entry.version}
                </p>
                {entry.tag && (
                  <p className="mt-0.5 text-[12px] font-medium text-[var(--accent)]">
                    {entry.tag}
                  </p>
                )}
              </div>

              {/* Content card */}
              <article className="surface-panel rounded-xl p-6 dark:bg-[var(--bg-card)]">
                <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">
                  {entry.version} — {entry.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {entry.summary}
                </p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  {entry.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
