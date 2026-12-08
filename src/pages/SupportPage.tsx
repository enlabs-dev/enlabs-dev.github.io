import React, {useEffect, useMemo, useState} from 'react';
import {
  BookOpen,
  Bug,
  Check,
  Copy,
  Download,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  Mail,
  RotateCcw,
} from 'lucide-react';
import {
  hasChromeWebStoreSupportUrl,
  hasSupportEmail,
  productsConfig,
  siteConfig,
  webMemoryProduct,
} from '../config/site';
import {useI18n} from '../i18n/context';
import {AppLink, useRouter} from '../lib/router';
import {Breadcrumbs, Button, Notice} from '../components/ui/Primitives';

type RequestType = 'bug' | 'feature' | 'question' | 'other';

export function SupportPage() {
  const {t} = useI18n();
  const {hash} = useRouter();

  const [product, setProduct] = useState(productsConfig[0].name);
  const [version, setVersion] = useState(productsConfig[0].version);
  const [browser, setBrowser] = useState('');
  const [requestType, setRequestType] = useState<RequestType>('bug');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (hash === '#sugestao') {
      setRequestType('feature');
    } else if (hash === '#relato') {
      setRequestType('bug');
    }
  }, [hash]);

  const formattedReport = useMemo(() => {
    const typeLabel = t.support.form.types[requestType];
    const lines = [
      `=== EN Labs — ${typeLabel} ===`,
      `${t.support.form.productLabel}: ${product}`,
      `${t.support.form.versionLabel}: ${version || '—'}`,
      `${t.support.form.browserLabel}: ${browser || '—'}`,
      `${t.support.form.typeLabel}: ${typeLabel}`,
      `${t.support.form.titleLabel}: ${title.trim() || '—'}`,
      '',
      `${t.support.form.descriptionLabel}:`,
      description.trim() || '—',
    ];

    if (steps.trim()) {
      lines.push('', `${t.support.form.stepsLabel}:`, steps.trim());
    }

    return lines.join('\n');
  }, [browser, description, product, requestType, steps, t.support.form, title, version]);

  const validate = (): boolean => {
    if (!browser) {
      setErrorMessage(t.support.form.validationBrowserRequired);
      return false;
    }
    if (!title.trim()) {
      setErrorMessage(t.support.form.validationTitleRequired);
      return false;
    }
    if (!description.trim()) {
      setErrorMessage(t.support.form.validationDescRequired);
      return false;
    }
    setErrorMessage('');
    return true;
  };

  const handleCopy = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(formattedReport);
      setCopied(true);
      setDownloaded(false);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = formattedReport;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleDownloadTxt = () => {
    if (!validate()) return;
    const blob = new Blob([formattedReport], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `enlabs-${product.toLowerCase()}-relato.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setCopied(false);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  const handleReset = () => {
    setProduct(productsConfig[0].name);
    setVersion(productsConfig[0].version);
    setBrowser('');
    setRequestType('bug');
    setTitle('');
    setDescription('');
    setSteps('');
    setErrorMessage('');
    setCopied(false);
    setDownloaded(false);
  };

  const scrollToFormWithType = (type: RequestType) => {
    setRequestType(type);
    const el = document.getElementById('relato');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const emailConfigured = hasSupportEmail();
  const externalFormConfigured = siteConfig.contact.externalFormUrl.trim().length > 0;
  const cwsSupportConfigured = hasChromeWebStoreSupportUrl(webMemoryProduct);

  const officialChannelHref = emailConfigured
    ? `mailto:${siteConfig.contact.supportEmail}?subject=${encodeURIComponent(
        `[${product} ${version}] ${title.trim() || t.support.form.types[requestType]}`
      )}&body=${encodeURIComponent(formattedReport)}`
    : externalFormConfigured
      ? siteConfig.contact.externalFormUrl
      : '';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          {label: t.nav.home, to: '/'},
          {label: t.support.breadcrumb},
        ]}
      />

      <header className="max-w-3xl">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-tight text-[var(--text-primary)]">
          {t.support.title}
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
          {t.support.subtitle}
        </p>
      </header>

      {/* Quick Support Options */}
      <section aria-labelledby="quick-options" className="mt-10">
        <h2 id="quick-options" className="text-[15px] font-semibold text-[var(--text-primary)]">
          {t.support.quickOptionsTitle}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <button
            type="button"
            onClick={() => scrollToFormWithType('bug')}
            className="surface-panel rounded-xl p-5 text-left transition-colors hover:border-[var(--accent)] dark:bg-[var(--bg-card)]"
          >
            <Bug className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="mt-3 text-[15.5px] font-semibold text-[var(--text-primary)]">
              {t.support.options.bugTitle}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {t.support.options.bugDesc}
            </p>
          </button>

          <button
            type="button"
            onClick={() => scrollToFormWithType('feature')}
            className="surface-panel rounded-xl p-5 text-left transition-colors hover:border-[var(--accent)] dark:bg-[var(--bg-card)]"
          >
            <Lightbulb className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="mt-3 text-[15.5px] font-semibold text-[var(--text-primary)]">
              {t.support.options.featureTitle}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {t.support.options.featureDesc}
            </p>
          </button>

          <AppLink
            to="/webmemory/ajuda/"
            className="surface-panel rounded-xl p-5 text-left transition-colors hover:border-[var(--accent)] dark:bg-[var(--bg-card)]"
          >
            <BookOpen className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="mt-3 text-[15.5px] font-semibold text-[var(--text-primary)]">
              {t.support.options.docsTitle}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {t.support.options.docsDesc}
            </p>
          </AppLink>

          <AppLink
            to="/webmemory/#faq"
            className="surface-panel rounded-xl p-5 text-left transition-colors hover:border-[var(--accent)] dark:bg-[var(--bg-card)]"
          >
            <HelpCircle className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="mt-3 text-[15.5px] font-semibold text-[var(--text-primary)]">
              {t.support.options.faqTitle}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {t.support.options.faqDesc}
            </p>
          </AppLink>

          {cwsSupportConfigured ? (
            <a
              href={webMemoryProduct.chromeWebStoreSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-panel rounded-xl p-5 text-left transition-colors hover:border-[var(--accent)] dark:bg-[var(--bg-card)]"
            >
              <ExternalLink className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="mt-3 text-[15.5px] font-semibold text-[var(--text-primary)]">
                {t.support.options.cwsTitle}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {t.support.options.cwsDescAvailable}
              </p>
            </a>
          ) : (
            <div
              aria-disabled="true"
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-5 text-left opacity-85"
            >
              <ExternalLink className="h-5 w-5 text-[var(--text-secondary)]" aria-hidden="true" />
              <h3 className="mt-3 text-[15.5px] font-semibold text-[var(--text-primary)]">
                {t.support.options.cwsTitle}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {t.support.options.cwsDescDraft}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Local Structured Report Preparation Form */}
      <section
        id="relato"
        aria-labelledby="report-form-heading"
        className="mt-14 scroll-mt-24 border-t border-[var(--border)] pt-12"
      >
        <div id="sugestao" className="scroll-mt-24" />
        <div className="max-w-2xl">
          <h2
            id="report-form-heading"
            className="text-[24px] font-bold text-[var(--text-primary)]"
          >
            {t.support.form.sectionTitle}
          </h2>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
            {t.support.form.sectionSubtitle}
          </p>
        </div>

        <Notice
          tone="warning"
          title={t.support.form.privacyWarningTitle}
          className="mt-6"
        >
          <p>{t.support.form.privacyWarningBody}</p>
          <p className="mt-1.5 text-[13px] opacity-90">{t.support.form.noAutoCollectNote}</p>
        </Notice>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Form Inputs */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCopy();
            }}
            className="surface-card space-y-5 rounded-xl p-6 sm:p-7 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="support-product"
                  className="block text-[13px] font-medium text-[var(--text-primary)]"
                >
                  {t.support.form.productLabel}
                </label>
                <select
                  id="support-product"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] px-3 text-[14px] text-[var(--text-primary)]"
                >
                  {productsConfig.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="support-version"
                  className="block text-[13px] font-medium text-[var(--text-primary)]"
                >
                  {t.support.form.versionLabel}
                </label>
                <input
                  id="support-version"
                  type="text"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] px-3 font-mono text-[14px] text-[var(--text-primary)]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="support-browser"
                  className="block text-[13px] font-medium text-[var(--text-primary)]"
                >
                  {t.support.form.browserLabel}
                </label>
                <select
                  id="support-browser"
                  value={browser}
                  onChange={(e) => {
                    setBrowser(e.target.value);
                    setErrorMessage('');
                  }}
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] px-3 text-[14px] text-[var(--text-primary)]"
                >
                  <option value="">{t.support.form.browserPlaceholder}</option>
                  {t.support.form.browsers.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="support-type"
                  className="block text-[13px] font-medium text-[var(--text-primary)]"
                >
                  {t.support.form.typeLabel}
                </label>
                <select
                  id="support-type"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value as RequestType)}
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] px-3 text-[14px] text-[var(--text-primary)]"
                >
                  <option value="bug">{t.support.form.types.bug}</option>
                  <option value="feature">{t.support.form.types.feature}</option>
                  <option value="question">{t.support.form.types.question}</option>
                  <option value="other">{t.support.form.types.other}</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="support-title"
                className="block text-[13px] font-medium text-[var(--text-primary)]"
              >
                {t.support.form.titleLabel}
              </label>
              <input
                id="support-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setErrorMessage('');
                }}
                placeholder={t.support.form.titlePlaceholder}
                className="mt-1.5 h-10 w-full rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
              />
            </div>

            <div>
              <label
                htmlFor="support-desc"
                className="block text-[13px] font-medium text-[var(--text-primary)]"
              >
                {t.support.form.descriptionLabel}
              </label>
              <textarea
                id="support-desc"
                rows={4}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setErrorMessage('');
                }}
                placeholder={t.support.form.descriptionPlaceholder}
                className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] p-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="support-steps"
                  className="block text-[13px] font-medium text-[var(--text-primary)]"
                >
                  {t.support.form.stepsLabel}
                </label>
                {requestType !== 'bug' && (
                  <span className="text-[12px] text-[var(--text-secondary)]">
                    {t.support.form.stepsOptional}
                  </span>
                )}
              </div>
              <textarea
                id="support-steps"
                rows={4}
                value={steps}
                onChange={(e) => setSteps(e.target.value)}
                placeholder={t.support.form.stepsPlaceholder}
                className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-[var(--bg-canvas)] p-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
              />
            </div>

            {errorMessage && (
              <Notice tone="danger">{errorMessage}</Notice>
            )}

            {copied && (
              <Notice tone="success">{t.support.form.copiedButton}.</Notice>
            )}

            {downloaded && (
              <Notice tone="success">{t.support.form.downloadedMessage}</Notice>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="button" variant="primary" size="md" onClick={handleCopy}>
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied ? t.support.form.copiedButton : t.support.form.copyButton}
              </Button>

              <Button type="button" variant="secondary" size="md" onClick={handleDownloadTxt}>
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.support.form.downloadButton}
              </Button>

              <Button type="button" variant="ghost" size="md" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {t.support.form.resetButton}
              </Button>
            </div>
          </form>

          {/* Live Preview & Official Channel Card */}
          <div className="space-y-5 lg:col-span-5">
            <div className="surface-panel rounded-xl p-6 dark:bg-[var(--bg-card)]">
              <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">
                {t.support.form.previewTitle}
              </h3>
              <pre className="mt-3 max-h-[340px] overflow-auto whitespace-pre-wrap break-words rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] p-4 font-mono text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {formattedReport}
              </pre>
            </div>

            <div className="surface-panel rounded-xl p-6 dark:bg-[var(--bg-card)]">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-primary)]">
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{t.support.form.officialChannelButton}</span>
              </div>
              {officialChannelHref ? (
                <div className="mt-4">
                  <a
                    href={officialChannelHref}
                    target={externalFormConfigured ? '_blank' : undefined}
                    rel={externalFormConfigured ? 'noopener noreferrer' : undefined}
                    className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 text-[14px] font-medium text-white hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    {t.support.form.officialChannelButton}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {t.support.form.officialChannelPending}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
