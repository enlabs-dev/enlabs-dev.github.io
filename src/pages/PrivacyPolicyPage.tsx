import React from 'react';
import {
  getDisplaySupportEmail,
  hasSupportEmail,
  siteConfig,
  webMemoryProduct,
} from '../config/site';
import {useI18n} from '../i18n/context';
import {Breadcrumbs} from '../components/ui/Primitives';

export function PrivacyPolicyPage() {
  const {t} = useI18n();
  const displayEmail = getDisplaySupportEmail();
  const emailActive = hasSupportEmail();

  const metaRows = [
    {label: t.privacy.metaLabels.product, value: webMemoryProduct.name},
    {label: t.privacy.metaLabels.publisher, value: siteConfig.brandName},
    {label: t.privacy.metaLabels.version, value: '0.3.4–' + webMemoryProduct.version, mono: true},
    {label: t.privacy.metaLabels.responsible, value: siteConfig.legal.responsibleName},
    {label: t.privacy.metaLabels.contact, value: displayEmail, isEmail: emailActive},
    {label: t.privacy.metaLabels.lastUpdated, value: siteConfig.legal.privacyLastUpdated},
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          {label: t.nav.home, to: '/'},
          {label: t.webmemory.breadcrumb, to: '/webmemory/'},
          {label: t.privacy.breadcrumb},
        ]}
      />

      <div className="grid gap-12 lg:grid-cols-12">
        {/* Sticky Table of Contents on Desktop */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label={t.privacy.tocTitle} className="sticky top-24">
            <p className="text-[12px] font-semibold text-[var(--text-primary)]">
              {t.privacy.tocTitle}
            </p>
            <ol className="mt-3 space-y-2 border-l border-[var(--border)] pl-3.5 text-[13px] text-[var(--text-secondary)]">
              {t.privacy.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block py-0.5 hover:text-[var(--text-primary)] transition-colors"
                  >
                    {sec.number}. {sec.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* Policy Document */}
        <article className="lg:col-span-9">
          <header className="border-b border-[var(--border)] pb-8">
            <p className="font-mono text-[12.5px] text-[var(--accent)]">
              {siteConfig.brandName} · {webMemoryProduct.name} v{webMemoryProduct.version}
            </p>
            <h1 className="mt-2 text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-tight text-[var(--text-primary)]">
              {t.privacy.title}
            </h1>

            {/* Official Metadata Table */}
            <dl className="mt-6 grid gap-x-6 gap-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 text-[14px] sm:grid-cols-2 dark:bg-[var(--bg-card)]">
              {metaRows.map((row) => (
                <div key={row.label} className="flex flex-col">
                  <dt className="text-[12px] font-medium text-[var(--text-secondary)]">
                    {row.label}
                  </dt>
                  <dd
                    className={`mt-0.5 font-medium text-[var(--text-primary)] ${
                      row.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {row.isEmail ? (
                      <a
                        href={`mailto:${row.value}`}
                        className="text-[var(--accent)] hover:underline"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </header>

          {/* Policy Clauses */}
          <div className="mt-10 space-y-10">
            {t.privacy.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`heading-${section.id}`}
                className="scroll-mt-24"
              >
                <h2
                  id={`heading-${section.id}`}
                  className="text-[20px] font-bold text-[var(--text-primary)]"
                >
                  {section.number}. {section.title}
                </h2>

                <div className="mt-3 space-y-3 text-[15.5px] leading-[1.72] text-[var(--text-secondary)]">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.permissions && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] dark:bg-[var(--bg-card)]">
                    <dl className="divide-y divide-[var(--border)]">
                      {section.permissions.map((perm) => (
                        <div
                          key={perm.name}
                          className="grid gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4"
                        >
                          <dt className="font-mono text-[13.5px] font-medium text-[var(--text-primary)] sm:col-span-4">
                            {perm.name}
                          </dt>
                          <dd className="text-[14.5px] leading-relaxed text-[var(--text-secondary)] sm:col-span-8">
                            {perm.description}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {section.id === 'contato' && (
                  <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 text-[14.5px] dark:bg-[var(--bg-card)]">
                    <p>
                      <span className="font-medium text-[var(--text-primary)]">
                        {t.privacy.metaLabels.publisher}:
                      </span>{' '}
                      <span className="text-[var(--text-secondary)]">{siteConfig.brandName}</span>
                    </p>
                    <p className="mt-1.5">
                      <span className="font-medium text-[var(--text-primary)]">
                        {t.privacy.metaLabels.responsible}:
                      </span>{' '}
                      <span className="text-[var(--text-secondary)]">
                        {siteConfig.legal.responsibleName}
                      </span>
                    </p>
                    <p className="mt-1.5">
                      <span className="font-medium text-[var(--text-primary)]">
                        {t.privacy.metaLabels.contact}:
                      </span>{' '}
                      {emailActive ? (
                        <a
                          href={`mailto:${displayEmail}`}
                          className="text-[var(--accent)] hover:underline"
                        >
                          {displayEmail}
                        </a>
                      ) : (
                        <span className="text-[var(--text-secondary)]">{displayEmail}</span>
                      )}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
