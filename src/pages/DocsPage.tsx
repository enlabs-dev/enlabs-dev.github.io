import React, {useMemo, useState} from 'react';
import {OnboardingGallery} from '../components/OnboardingGallery';
import {ArrowRight, Search, ExternalLink} from 'lucide-react';
import {webMemoryProduct} from '../config/site';
import type {DocTopic} from '../i18n/types';
import {useI18n} from '../i18n/context';
import {Breadcrumbs, Button, EmptyState, LinkButton, Notice} from '../components/ui/Primitives';

export function DocsPage() {
  const {locale, t} = useI18n();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<DocTopic['category'] | 'all'>('all');

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return t.docs.topics.filter((topic) => {
      const catMatch = activeCategory === 'all' || topic.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
        (topic.steps && topic.steps.some((s) => s.toLowerCase().includes(q)))
      );
    });
  }, [activeCategory, query, t.docs.topics]);

  const groupedByCategory = useMemo(() => {
    return t.docs.categories
      .map((cat) => ({
        ...cat,
        topics: filteredTopics.filter((topic) => topic.category === cat.id),
      }))
      .filter((group) => group.topics.length > 0);
  }, [filteredTopics, t.docs.categories]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          {label: t.nav.home, to: '/'},
          {label: t.webmemory.breadcrumb, to: '/webmemory/'},
          {label: t.docs.breadcrumb},
        ]}
      />

      {/* Page Header */}
      <header className="max-w-3xl border-b border-[var(--border)] pb-8">
        <p className="font-mono text-[12.5px] text-[var(--accent)]">WebMemory · v0.3.5</p>
        <h1 className="mt-2 text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-tight text-[var(--text-primary)]">
          {t.docs.title}
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
          {t.docs.subtitle}
        </p>

        {locale !== 'pt-BR' && (
          <Notice
            tone="info"
            title={t.common.extensionLanguageNoticeTitle}
            className="mt-5"
          >
            {t.common.extensionLanguageNoticeBody}
          </Notice>
        )}
      </header>

      <OnboardingGallery />

      {/* Main Documentation Grid */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-24 space-y-6">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.docs.searchPlaceholder}
                aria-label={t.docs.searchPlaceholder}
                className="h-10 w-full rounded-md border border-[var(--border)] bg-[var(--bg-surface)] pl-9 pr-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
              />
            </div>

            {/* Category filter */}
            <div>
              <div className="flex flex-wrap gap-1.5 lg:flex-col lg:gap-1">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`rounded-md px-3 py-2 text-left text-[13.5px] font-medium transition-colors ${
                    activeCategory === 'all'
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.docs.allCategories}
                </button>
                {t.docs.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-md px-3 py-2 text-left text-[13.5px] font-medium transition-colors ${
                      activeCategory === cat.id
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick topic links on desktop */}
            <nav
              aria-label={t.docs.title}
              className="hidden border-t border-[var(--border)] pt-5 lg:block"
            >
              <ul className="space-y-1.5 text-[13px]">
                {filteredTopics.map((topic) => (
                  <li key={topic.id}>
                    <a
                      href={`#${topic.id}`}
                      className="block rounded py-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {topic.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        {/* Documentation Content */}
        <div className="space-y-12 lg:col-span-8 xl:col-span-9">
          {groupedByCategory.length === 0 ? (
            <EmptyState
              title={t.docs.emptyTitle}
              description={t.docs.emptyDescription}
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery('');
                    setActiveCategory('all');
                  }}
                >
                  {t.docs.clearSearch}
                </Button>
              }
            />
          ) : (
            groupedByCategory.map((group) => (
              <section key={group.id} aria-labelledby={`cat-${group.id}`} className="space-y-6">
                <h2
                  id={`cat-${group.id}`}
                  className="border-b border-[var(--border)] pb-3 text-[20px] font-bold text-[var(--text-primary)]"
                >
                  {group.label}
                </h2>

                <div className="space-y-6">
                  {group.topics.map((topic) => (
                    <article
                      key={topic.id}
                      id={topic.id}
                      className="surface-panel scroll-mt-24 rounded-xl p-6 sm:p-7 dark:bg-[var(--bg-card)]"
                    >
                      <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                        {topic.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] font-medium text-[var(--text-secondary)]">
                        {topic.summary}
                      </p>

                      <div className="mt-4 space-y-3 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                        {topic.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      {topic.steps && topic.steps.length > 0 && (
                        <ol className="mt-4 list-decimal space-y-2 pl-5 text-[14.5px] leading-relaxed text-[var(--text-primary)]">
                          {topic.steps.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ol>
                      )}

                      {topic.id === 'instalacao' && webMemoryProduct.chromeWebStoreUrl && (
                        <LinkButton to={webMemoryProduct.chromeWebStoreUrl} external variant="primary" size="md" className="mt-5">
                          {t.common.installCws}
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </LinkButton>
                      )}

                      {topic.note && (
                        <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] p-3.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                          {topic.note}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))
          )}

          {/* Need more help footer block */}
          <div className="surface-panel rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-[17px] font-semibold text-[var(--text-primary)]">
                {t.docs.needMoreHelpTitle}
              </h2>
              <p className="mt-1 text-[14.5px] text-[var(--text-secondary)]">
                {t.docs.needMoreHelpDesc}
              </p>
            </div>
            <LinkButton to="/suporte/" variant="primary" size="md">
              {t.docs.needMoreHelpCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </div>
    </div>
  );
}
