import React from 'react';
import {ArrowRight, BookOpen, ExternalLink} from 'lucide-react';
import {hasChromeWebStoreUrl, webMemoryProduct} from '../config/site';
import {useI18n} from '../i18n/context';
import {WebMemoryFeatureExplorer} from '../components/WebMemoryVisuals';
import {AccordionList, Breadcrumbs, Button, LinkButton, Notice} from '../components/ui/Primitives';

export function WebMemoryPage() {
  const {locale, t} = useI18n();
  const isPublished = hasChromeWebStoreUrl(webMemoryProduct);

  return (
    <div>
      {/* Product Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-18 lg:px-8">
          <Breadcrumbs
            items={[
              {label: t.nav.home, to: '/'},
              {label: t.webmemory.breadcrumb},
            ]}
          />

          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              {t.webmemory.commercialName}
            </p>
            <h1 className="mt-3 text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)]">
              {t.webmemory.hero.title}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)]">
              {t.webmemory.hero.description}
            </p>
            <p className="mt-3 text-[14px] font-medium text-[var(--text-primary)]">
              {t.webmemory.slogan}
            </p>

            {/* Unboxed Clean Indicators */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13.5px] text-[var(--text-secondary)]">
              {t.webmemory.hero.indicators.map((indicator, idx) => (
                <React.Fragment key={indicator}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{indicator}</span>
                </React.Fragment>
              ))}
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[12.5px] text-[var(--text-primary)]">
                v{webMemoryProduct.version}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {isPublished ? (
                <LinkButton
                  to={webMemoryProduct.chromeWebStoreUrl}
                  external
                  variant="primary"
                  size="lg"
                >
                  {t.common.installCws}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              ) : (
                <Button variant="muted" size="lg" disabled aria-disabled="true">
                  {t.common.comingSoonCws}
                </Button>
              )}

              <LinkButton to="/webmemory/ajuda/" variant="secondary" size="lg">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {t.webmemory.hero.howToUseCta}
              </LinkButton>
            </div>

            {!isPublished && (
              <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {t.webmemory.hero.draftNote}
              </p>
            )}

            {locale !== 'pt-BR' && (
              <Notice
                tone="info"
                title={t.common.extensionLanguageNoticeTitle}
                className="mt-6 max-w-2xl"
              >
                {t.common.extensionLanguageNoticeBody}
              </Notice>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Interface Demonstration */}
      <section className="py-18 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              {t.webmemory.interactiveDemo.kicker}
            </p>
            <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-tight text-[var(--text-primary)]">
              {t.webmemory.interactiveDemo.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {t.webmemory.interactiveDemo.subtitle}
            </p>
          </div>

          <div className="mt-9">
            <WebMemoryFeatureExplorer />
          </div>
        </div>
      </section>

      {/* Complete 15 Real Features of v0.3.4 */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-surface)] py-18 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--accent)]">
              {t.webmemory.featuresList.kicker}
            </p>
            <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-tight text-[var(--text-primary)]">
              {t.webmemory.featuresList.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {t.webmemory.featuresList.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {t.webmemory.featuresList.items.map((feature) => (
              <div
                key={feature.number}
                className="bg-[var(--bg-surface)] p-6 dark:bg-[var(--bg-card)]"
              >
                <span className="font-mono text-[12px] tabular-nums text-[var(--accent)]">
                  {feature.number}
                </span>
                <h3 className="mt-2.5 text-[15.5px] font-semibold text-[var(--text-primary)]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="py-18 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[var(--accent)]">
                {t.webmemory.privacy.kicker}
              </p>
              <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-tight text-[var(--text-primary)]">
                {t.webmemory.privacy.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {t.webmemory.privacy.subtitle}
              </p>
              <div className="mt-6">
                <LinkButton to="/webmemory/privacidade/" variant="secondary" size="md">
                  {t.webmemory.privacy.policyLinkLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {t.webmemory.privacy.points.map((point) => (
                <div
                  key={point.title}
                  className="surface-panel rounded-lg p-5 dark:bg-[var(--bg-card)]"
                >
                  <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Early Access Section */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[var(--accent)]">
                {t.webmemory.earlyAccess.kicker}
              </p>
              <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight text-[var(--text-primary)]">
                {t.webmemory.earlyAccess.title}
              </h2>
              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {t.webmemory.earlyAccess.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <LinkButton to="/suporte/" variant="primary" size="md">
                {t.webmemory.earlyAccess.supportCta}
              </LinkButton>
              <LinkButton to="/webmemory/changelog/" variant="secondary" size="md">
                {t.webmemory.earlyAccess.changelogCta}
              </LinkButton>
              {isPublished && webMemoryProduct.chromeWebStoreReviewsUrl && (
                <LinkButton to={webMemoryProduct.chromeWebStoreReviewsUrl} external variant="secondary" size="md">
                  {t.common.reviewCws}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-20 py-18 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] font-medium text-[var(--accent)]">
            {t.webmemory.faq.kicker}
          </p>
          <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-tight text-[var(--text-primary)]">
            {t.webmemory.faq.title}
          </h2>
          <div className="mt-8">
            <AccordionList items={t.webmemory.faq.items} />
          </div>
        </div>
      </section>
    </div>
  );
}
