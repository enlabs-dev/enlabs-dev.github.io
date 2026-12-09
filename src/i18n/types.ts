export interface DocTopic {
  id: string;
  category: 'start' | 'notes' | 'organization' | 'data' | 'troubleshooting';
  title: string;
  summary: string;
  steps?: string[];
  paragraphs: string[];
  note?: string;
}

export interface ChangelogEntry {
  version: string;
  title: string;
  summary: string;
  highlights: string[];
  tag?: string;
}

export interface PrivacySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  permissions?: {name: string; description: string}[];
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface Dictionary {
  localeCode: 'pt-BR' | 'en' | 'es';
  localeLabel: string;
  localeShort: string;
  slogan: string;
  seo: {
    home: PageMeta;
    webmemory: PageMeta;
    docs: PageMeta;
    changelog: PageMeta;
    privacy: PageMeta;
    support: PageMeta;
    notFound: PageMeta;
  };
  common: {
    skipToContent: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
    earlyAccess: string;
    versionPrefix: string;
    interfaceDemoLabel: string;
    extensionLanguageNoticeTitle: string;
    extensionLanguageNoticeBody: string;
    comingSoonCws: string;
    installCws: string;
    reviewCws: string;
    backToHome: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  nav: {
    home: string;
    products: string;
    about: string;
    support: string;
    ctaWebMemory: string;
  };
  footer: {
    tagline: string;
    colEnLabs: string;
    colWebMemory: string;
    colSupport: string;
    colLegal: string;
    links: {
      about: string;
      products: string;
      overview: string;
      docs: string;
      changelog: string;
      helpCenter: string;
      reportIssue: string;
      suggestImprovement: string;
      webMemoryPrivacy: string;
    };
    copyright: string;
  };
  home: {
    hero: {
      kicker: string;
      title: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      demoCaption: string;
      demoUrl: string;
      demoPageTitle: string;
      demoNoteTitle: string;
      demoNoteScope: string;
      demoChecklist: string[];
      demoReminderLabel: string;
      demoReminderTime: string;
    };
    products: {
      kicker: string;
      title: string;
      subtitle: string;
      categoryBrowserProductivity: string;
      webMemoryDescription: string;
      webMemoryCta: string;
      webMemoryDocsLink: string;
      demoFloatingNoteTitle: string;
      demoFloatingNoteBody: string;
      demoScopes: [string, string, string];
      demoSidePanelHeader: string;
    };
    principles: {
      kicker: string;
      title: string;
      items: {
        number: string;
        title: string;
        description: string;
      }[];
    };
    about: {
      kicker: string;
      title: string;
      paragraphs: string[];
      focusAreasTitle: string;
      focusAreas: {
        label: string;
        detail: string;
      }[];
    };
    cta: {
      title: string;
      description: string;
      button: string;
    };
  };
  webmemory: {
    breadcrumb: string;
    commercialName: string;
    slogan: string;
    hero: {
      title: string;
      description: string;
      indicators: string[];
      howToUseCta: string;
      draftNote: string;
    };
    interactiveDemo: {
      kicker: string;
      title: string;
      subtitle: string;
      badge: string;
      tabs: {
        id: 'notes' | 'panel' | 'reminders' | 'data';
        label: string;
      }[];
      notesTab: {
        scopeLabel: string;
        scopes: {id: 'page' | 'site' | 'global'; label: string; desc: string}[];
        colorLabel: string;
        noteTitle: string;
        checklistItems: string[];
        addHint: string;
      };
      panelTab: {
        searchPlaceholder: string;
        allFilter: string;
        categories: string[];
        sampleNotes: {
          id: string;
          title: string;
          excerpt: string;
          category: string;
          tag: string;
          scope: string;
        }[];
        emptyFilter: string;
      };
      remindersTab: {
        notificationApp: string;
        notificationTitle: string;
        notificationBody: string;
        dashboardTitle: string;
        upcomingTitle: string;
        items: {title: string; site: string; when: string}[];
      };
      dataTab: {
        historyTitle: string;
        historyLimit: string;
        versions: {id: string; timestamp: string; summary: string; preview: string}[];
        restoreButton: string;
        restoredMessage: string;
        trashTitle: string;
        trashItemTitle: string;
        trashRecoverButton: string;
        trashRecoveredMessage: string;
        backupTitle: string;
        backupDesc: string;
      };
    };
    featuresList: {
      kicker: string;
      title: string;
      subtitle: string;
      items: {
        number: string;
        title: string;
        description: string;
      }[];
    };
    privacy: {
      kicker: string;
      title: string;
      subtitle: string;
      points: {
        title: string;
        description: string;
      }[];
      policyLinkLabel: string;
    };
    earlyAccess: {
      kicker: string;
      title: string;
      paragraphs: string[];
      supportCta: string;
      changelogCta: string;
    };
    faq: {
      kicker: string;
      title: string;
      items: {
        id: string;
        question: string;
        answer: string;
      }[];
    };
  };
  docs: {
    breadcrumb: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    categories: {
      id: DocTopic['category'];
      label: string;
    }[];
    emptyTitle: string;
    emptyDescription: string;
    clearSearch: string;
    topics: DocTopic[];
    needMoreHelpTitle: string;
    needMoreHelpDesc: string;
    needMoreHelpCta: string;
  };
  support: {
    breadcrumb: string;
    title: string;
    subtitle: string;
    quickOptionsTitle: string;
    options: {
      bugTitle: string;
      bugDesc: string;
      featureTitle: string;
      featureDesc: string;
      docsTitle: string;
      docsDesc: string;
      faqTitle: string;
      faqDesc: string;
      cwsTitle: string;
      cwsDescAvailable: string;
      cwsDescDraft: string;
    };
    form: {
      sectionTitle: string;
      sectionSubtitle: string;
      privacyWarningTitle: string;
      privacyWarningBody: string;
      noAutoCollectNote: string;
      productLabel: string;
      versionLabel: string;
      browserLabel: string;
      browserPlaceholder: string;
      browsers: string[];
      typeLabel: string;
      types: {
        bug: string;
        feature: string;
        question: string;
        other: string;
      };
      titleLabel: string;
      titlePlaceholder: string;
      descriptionLabel: string;
      descriptionPlaceholder: string;
      stepsLabel: string;
      stepsPlaceholder: string;
      stepsOptional: string;
      previewTitle: string;
      copyButton: string;
      copiedButton: string;
      downloadButton: string;
      downloadedMessage: string;
      officialChannelButton: string;
      officialChannelPending: string;
      validationTitleRequired: string;
      validationDescRequired: string;
      validationBrowserRequired: string;
      resetButton: string;
    };
  };
  changelog: {
    breadcrumb: string;
    title: string;
    subtitle: string;
    scopeNote: string;
    entries: ChangelogEntry[];
  };
  privacy: {
    breadcrumb: string;
    title: string;
    tocTitle: string;
    metaLabels: {
      product: string;
      publisher: string;
      version: string;
      responsible: string;
      contact: string;
      lastUpdated: string;
    };
    sections: PrivacySection[];
  };
}
