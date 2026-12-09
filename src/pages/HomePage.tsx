import React from 'react';
import {ArrowRight, BookOpen, ExternalLink} from 'lucide-react';
import {productsConfig} from '../config/site';
import {useI18n} from '../i18n/context';
import {HomeHeroComposition, WebMemoryProductCardVisual} from '../components/WebMemoryVisuals';
import {AppLink} from '../lib/router';
import {LinkButton} from '../components/ui/Primitives';

export function HomePage() {
  const {t} = useI18n();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative border-b border-[var(--border)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[var(--accent)]">
                {t.home.hero.kicker}
              </p>
              <h1 className="mt-4 text-[clamp(2.15rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
                {t.home.hero.title}
              </h1>
              <p className="mt-5 max-w-xl text-[16px] leading-[1.65] text-[var(--text-secondary)]">
                {t.home.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <LinkButton to="/#produtos" variant="primary" size="lg">
                  {t.home.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
                <LinkButton to="/#sobre" variant="secondary" size="lg">
                  {t.home.hero.secondaryCta}
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HomeHeroComposition />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section (data-driven & extensible via productsConfig) */}
      <section id="produtos" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              {t.home.products.kicker}
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight text-[var(--text-primary)]">
              {t.home.products.title}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              {t.home.products.subtitle}
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {productsConfig.map((product) => (
              <article
                key={product.id}
                className="surface-card rounded-xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-6">
                    <p className="text-[13px] text-[var(--text-secondary)] tabular-nums">
                      {t.home.products.categoryBrowserProductivity} · {t.common.earlyAccess} ·{' '}
                      <span className="font-mono">
                        {t.common.versionPrefix} {product.version}
                      </span>
                    </p>
                    <h3 className="mt-3 text-[28px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                      {product.name}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                      {t.home.products.webMemoryDescription}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      {product.chromeWebStoreUrl && (
                        <LinkButton to={product.chromeWebStoreUrl} external variant="primary" size="md">
                          {t.common.installCws}
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </LinkButton>
                      )}
                      <LinkButton to={product.route} variant={product.chromeWebStoreUrl ? 'secondary' : 'primary'} size="md">
                        {t.home.products.webMemoryCta}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </LinkButton>
                      <AppLink
                        to={product.docsRoute}
                        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        {t.home.products.webMemoryDocsLink}
                      </AppLink>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <WebMemoryProductCardVisual />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              {t.home.principles.kicker}
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-tight text-[var(--text-primary)]">
              {t.home.principles.title}
            </h2>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {t.home.principles.items.map((item) => (
              <div
                key={item.number}
                className="flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-7 dark:bg-[var(--bg-card)]"
              >
                <div>
                  <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--accent)]">
                    {item.number}
                  </span>
                  <h3 className="mt-4 text-[17px] font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About EN Labs Section */}
      <section id="sobre" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[var(--accent)]">
                {t.home.about.kicker}
              </p>
              <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-tight text-[var(--text-primary)]">
                {t.home.about.title}
              </h2>
              <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[var(--text-secondary)]">
                {t.home.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="surface-panel rounded-xl p-6 sm:p-8">
                <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">
                  {t.home.about.focusAreasTitle}
                </h3>
                <dl className="mt-5 divide-y divide-[var(--border)]">
                  {t.home.about.focusAreas.map((area) => (
                    <div key={area.label} className="py-4 first:pt-0 last:pb-0">
                      <dt className="text-[15px] font-medium text-[var(--text-primary)]">
                        {area.label}
                      </dt>
                      <dd className="mt-1 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                        {area.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-surface)] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-[clamp(1.65rem,3vw,2.15rem)] font-bold leading-tight text-[var(--text-primary)]">
                {t.home.cta.title}
              </h2>
              <p className="mt-2.5 text-[15.5px] text-[var(--text-secondary)]">
                {t.home.cta.description}
              </p>
            </div>
            <LinkButton to="/webmemory/" variant="primary" size="lg">
              {t.home.cta.button}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
