import React, {useMemo, useState} from 'react';
import {CheckCircle2, Clock3, Database, LayoutPanelTop, Monitor, StickyNote} from 'lucide-react';
import {useI18n} from '../i18n/context';

const demoBase = `${import.meta.env.BASE_URL}demo/`;
const demoImages = {
  panel: `${demoBase}kit-painel.png`,
  notes: `${demoBase}kit-notas.png`,
  checklists: `${demoBase}kit-checklists.png`,
  recovery: `${demoBase}kit-recuperacao.png`,
  help: `${demoBase}kit-ajuda.png`,
};

type ScreenshotCardProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
};

function ScreenshotCard({src, alt, className = '', imgClassName = ''}: ScreenshotCardProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-[0_12px_40px_rgba(15,23,42,0.08)] dark:shadow-none ${className}`}
    >
      <img src={src} alt={alt} className={`h-full w-full object-cover object-top ${imgClassName}`} loading="lazy" />
    </div>
  );
}

function SmallBadge({children}: {children: React.ReactNode}) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] shadow-sm dark:bg-[var(--bg-card)] dark:shadow-none">
      {children}
    </span>
  );
}

export function HomeHeroComposition() {
  const {t} = useI18n();

  return (
    <div className="relative">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SmallBadge>WebMemory</SmallBadge>
        <SmallBadge>{t.webmemory.slogan}</SmallBadge>
      </div>

      <div className="relative">
        <ScreenshotCard
          src={demoImages.panel}
          alt="WebMemory dashboard presentation"
          className="relative z-10"
          imgClassName="aspect-[16/10]"
        />

        <div className="relative z-20 -mt-10 ml-auto w-[46%] min-w-[220px] max-w-[320px] pr-3 sm:absolute sm:-bottom-6 sm:right-[-18px] sm:mt-0 sm:pr-0">
          <ScreenshotCard
            src={demoImages.notes}
            alt="WebMemory notes presentation"
            className="rotate-[1.5deg]"
            imgClassName="aspect-[4/3]"
          />
        </div>
      </div>

      <p className="mt-8 text-right text-[12px] text-[var(--text-secondary)]">
        {t.home.hero.demoCaption}
      </p>
    </div>
  );
}

export function WebMemoryProductCardVisual() {
  const {t} = useI18n();

  return (
    <div className="relative">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SmallBadge>{t.home.products.demoSidePanelHeader}</SmallBadge>
        <SmallBadge>Early Access visuals</SmallBadge>
      </div>

      <div className="relative">
        <ScreenshotCard
          src={demoImages.checklists}
          alt="WebMemory checklist presentation"
          imgClassName="aspect-[16/10]"
        />

        <div className="relative z-10 -mt-8 ml-auto w-[48%] min-w-[220px] max-w-[360px] pr-3 sm:absolute sm:-bottom-8 sm:right-[-18px] sm:mt-0 sm:pr-0">
          <ScreenshotCard
            src={demoImages.recovery}
            alt="WebMemory reminders, history and recovery presentation"
            className="rotate-[-1.5deg]"
            imgClassName="aspect-[4/3]"
          />
        </div>
      </div>
    </div>
  );
}

type ExplorerTab = 'notes' | 'panel' | 'reminders' | 'data';

export function WebMemoryFeatureExplorer() {
  const {locale, t} = useI18n();
  const demo = t.webmemory.interactiveDemo;
  const [activeTab, setActiveTab] = useState<ExplorerTab>('notes');

  const tabs = useMemo(
    () => ({
      notes: {
        id: 'notes' as const,
        label: demo.tabs[0]?.label ?? 'Notes',
        icon: StickyNote,
        image: demoImages.notes,
        alt: 'WebMemory notes presentation image',
        title: demo.notesTab.noteTitle,
        description: demo.notesTab.addHint,
        bullets: demo.notesTab.scopes.map((scope) => `${scope.label}: ${scope.desc}`),
      },
      panel: {
        id: 'panel' as const,
        label: demo.tabs[1]?.label ?? 'Panel',
        icon: LayoutPanelTop,
        image: demoImages.panel,
        alt: 'WebMemory dashboard presentation image',
        title: demo.panelTab.searchPlaceholder,
        description: demo.panelTab.emptyFilter,
        bullets: demo.panelTab.sampleNotes.map(
          (note) => `${note.title} · ${note.scope} · ${note.tag}`,
        ),
      },
      reminders: {
        id: 'reminders' as const,
        label: demo.tabs[2]?.label ?? 'Overview',
        icon: Clock3,
        image: demoImages.recovery,
        alt: 'WebMemory reminders and recovery presentation image',
        title: demo.remindersTab.dashboardTitle,
        description: demo.remindersTab.upcomingTitle,
        bullets: demo.remindersTab.items.map((item) => `${item.title} — ${item.when}`),
      },
      data: {
        id: 'data' as const,
        label: demo.tabs[3]?.label ?? 'Data',
        icon: Database,
        image: demoImages.recovery,
        alt: 'WebMemory reminders, history and recovery presentation image',
        title: demo.dataTab.historyTitle,
        description: demo.dataTab.backupDesc,
        bullets: demo.dataTab.versions.map(
          (version) => `${version.timestamp} · ${version.summary}`,
        ),
      },
    }),
    [demo],
  );

  const active = tabs[activeTab];
  const ActiveIcon = active.icon;

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      <div className="border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3.5 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
              {demo.badge}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(Object.values(tabs) as Array<(typeof tabs)[ExplorerTab]>).map((tab) => {
              const TabIcon = tab.icon;
              const isActive = tab.id === activeTab;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:bg-[var(--bg-card)]'
                  }`}
                >
                  <TabIcon className="h-4 w-4" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <ScreenshotCard src={active.image} alt={active.alt} imgClassName="aspect-[16/10]" />
        </div>

        <div className="lg:col-span-4">
          <div className="surface-panel h-full rounded-2xl p-5 dark:bg-[var(--bg-card)]">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
              <ActiveIcon className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3 className="mt-4 text-[18px] font-semibold leading-tight text-[var(--text-primary)]">
              {active.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {active.description}
            </p>

            <ul className="mt-5 space-y-3">
              {active.bullets.map((item, idx) => (
                <li key={`${active.id}-${idx}`} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-3 dark:bg-[var(--bg-surface)]/60">
                <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  Asset
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[var(--text-primary)]">
                  {activeTab === 'notes'
                    ? 'Notes'
                    : activeTab === 'panel'
                      ? 'Dashboard'
                      : activeTab === 'reminders'
                        ? 'Recovery'
                        : 'Recovery'}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-3 dark:bg-[var(--bg-surface)]/60">
                <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  Build
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[var(--text-primary)]">
                  v0.3.4
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-[12px] text-[var(--text-secondary)] sm:px-6">
        <span className="inline-flex items-center gap-1.5">
          <Monitor className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          {({ 'pt-BR': 'Capturas do kit original v0.3.4; recursos principais preservados na v0.3.5.', en: 'Original v0.3.4 screenshots; core features remain in v0.3.5.', es: 'Capturas originales v0.3.4; funciones principales conservadas en v0.3.5.' })[locale]}
        </span>
      </div>
    </div>
  );
}
