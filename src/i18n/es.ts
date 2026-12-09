import type {Dictionary} from './types';

export const es: Dictionary = {
  localeCode: 'es',
  localeLabel: 'Español',
  localeShort: 'ES',
  slogan: 'Tecnología que simplifica tu rutina.',
  seo: {
    home: {
      title: 'EN Labs — Tecnología que simplifica tu rutina',
      description:
        'Estudio independiente de desarrollo de extensiones para navegadores, software y herramientas digitales de productividad. Conoce WebMemory.',
    },
    webmemory: {
      title: 'WebMemory — Notas en Sitios, Recordatorios y Checklists | EN Labs',
      description:
        'Crea notas flotantes, checklists y recordatorios directamente en los sitios web que utilizas. Almacenamiento local, sin registro obligatorio. Versión 0.3.5.',
    },
    docs: {
      title: 'Documentación y Tutorial de WebMemory | EN Labs',
      description:
        'Guía completa de WebMemory: instalación, autorización de sitios, notas de página, sitio y globales, checklists, recordatorios, historial y copias JSON.',
    },
    changelog: {
      title: 'Changelog de WebMemory — Historial de Versiones | EN Labs',
      description:
        'Consulta la evolución de WebMemory desde la versión 0.1 hasta la v0.3.5 Early Access, enfocada en confiabilidad, privacidad local y refinamiento visual.',
    },
    privacy: {
      title: 'Política de Privacidad — WebMemory | EN Labs',
      description:
        'Política de Privacidad oficial de la extensión WebMemory (v0.3.5), desarrollada por EN Labs. Conoce el tratamiento local de datos y permisos.',
    },
    support: {
      title: 'Soporte — EN Labs',
      description:
        'Centro de soporte de EN Labs. Consulta la documentación o prepara reportes de problemas y sugerencias localmente sin envío automático de datos.',
    },
    notFound: {
      title: 'Página no encontrada | EN Labs',
      description: 'La dirección solicitada no se encontró en el sitio oficial de EN Labs.',
    },
  },
  common: {
    skipToContent: 'Saltar al contenido principal',
    themeLabel: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    themeSystem: 'Sistema',
    languageLabel: 'Idioma',
    menuOpen: 'Abrir menú de navegación',
    menuClose: 'Cerrar menú de navegación',
    earlyAccess: 'Acceso anticipado',
    versionPrefix: 'Versión',
    interfaceDemoLabel: 'Demostración interactiva de interfaz',
    extensionLanguageNoticeTitle: 'Idioma de la extensión en esta versión',
    extensionLanguageNoticeBody:
      'Este sitio institucional está disponible en portugués, inglés y español. La interfaz de la extensión WebMemory en la versión 0.3.5 está disponible actualmente en portugués de Brasil.',
    comingSoonCws: 'Próximamente en Chrome Web Store',
    installCws: 'Instalar gratis',
    reviewCws: 'Valorar en Chrome Web Store',
    backToHome: 'Volver al inicio',
    notFoundTitle: 'Página no encontrada',
    notFoundDescription:
      'La dirección que buscas no existe o fue movida. Utiliza la navegación para volver a las páginas oficiales de EN Labs.',
  },
  nav: {
    home: 'Inicio',
    products: 'Productos',
    about: 'Acerca de',
    support: 'Soporte',
    ctaWebMemory: 'Conocer WebMemory',
  },
  footer: {
    tagline: 'Tecnología que simplifica tu rutina.',
    colEnLabs: 'EN Labs',
    colWebMemory: 'WebMemory',
    colSupport: 'Soporte',
    colLegal: 'Legal',
    links: {
      about: 'Acerca de',
      products: 'Productos',
      overview: 'Descripción general',
      docs: 'Documentación',
      changelog: 'Changelog',
      helpCenter: 'Centro de ayuda',
      reportIssue: 'Reportar problemas',
      suggestImprovement: 'Sugerir mejoras',
      webMemoryPrivacy: 'Política de privacidad de WebMemory',
    },
    copyright: 'EN Labs. Todos los derechos reservados.',
  },
  home: {
    hero: {
      kicker: 'ESTUDIO INDEPENDIENTE DE SOFTWARE',
      title: 'Pequeñas herramientas. Grandes mejoras en tu día.',
      description:
        'Desarrollamos productos digitales que hacen tu rutina más simple, organizada y productiva. Herramientas útiles, interfaces intuitivas y tecnología pensada para las personas.',
      primaryCta: 'Explorar productos',
      secondaryCta: 'Conocer EN Labs',
      demoCaption: 'Demostración interactiva · WebMemory v0.3.5',
      demoUrl: 'docs.ejemplo.org/guia-referencia',
      demoPageTitle: 'Documentación del proyecto — Revisión semanal',
      demoNoteTitle: 'Revisión de esta página',
      demoNoteScope: 'Nota de página',
      demoChecklist: [
        'Validar enlaces de referencia en la sección 2',
        'Anotar pendientes de publicación',
        'Exportar copia de seguridad JSON antes de limpiar',
      ],
      demoReminderLabel: 'Recordatorio local programado',
      demoReminderTime: 'Hoy, 16:30',
    },
    products: {
      kicker: 'Productos',
      title: 'Herramientas hechas para el día a día.',
      subtitle:
        'Cada producto de EN Labs nace para resolver una necesidad concreta con enfoque en claridad, confiabilidad y control del usuario.',
      categoryBrowserProductivity: 'Extensión para navegadores · Productividad',
      webMemoryDescription:
        'Crea notas flotantes, checklists y recordatorios directamente en los sitios web que utilizas. Organiza tu información sin salir de la navegación.',
      webMemoryCta: 'Conocer WebMemory',
      webMemoryDocsLink: 'Leer documentación',
      demoFloatingNoteTitle: 'Checklist de investigación',
      demoFloatingNoteBody: 'Comparar requisitos técnicos y mantener referencias adjuntas al sitio.',
      demoScopes: ['Página', 'Sitio', 'Global'],
      demoSidePanelHeader: 'Panel lateral · 3 notas en este sitio',
    },
    principles: {
      kicker: 'Principios',
      title: 'Cómo diseñamos y construimos software.',
      items: [
        {
          number: '01',
          title: 'Privacidad por diseño',
          description: 'Respetamos los datos y las decisiones de los usuarios.',
        },
        {
          number: '02',
          title: 'Simplicidad',
          description: 'Herramientas fáciles de entender y utilizar.',
        },
        {
          number: '03',
          title: 'Utilidad real',
          description: 'Desarrollamos soluciones para necesidades cotidianas reales.',
        },
        {
          number: '04',
          title: 'Evolución continua',
          description: 'Mejoramos nuestros productos a partir del feedback de los usuarios.',
        },
      ],
    },
    about: {
      kicker: 'Acerca de EN Labs',
      title: 'Un estudio independiente dedicado a herramientas útiles para la web.',
      paragraphs: [
        'EN Labs es un estudio independiente de desarrollo de productos digitales, enfocado en productividad, experiencia de usuario y herramientas para navegadores.',
        'Nuestro propósito es crear software ligero, confiable y accesible que se integre de forma natural en la rutina diaria de trabajo y estudio, sin distracciones innecesarias ni recolección abusiva de datos.',
      ],
      focusAreasTitle: 'Áreas de enfoque',
      focusAreas: [
        {
          label: 'Extensiones para navegadores',
          detail: 'Utilidades contextuales que funcionan directamente sobre las páginas que ya utilizas.',
        },
        {
          label: 'Productividad personal',
          detail: 'Flujos claros para capturar notas, tareas y recordatorios con baja fricción.',
        },
        {
          label: 'Experiencia y accesibilidad',
          detail: 'Interfaces legibles, buen contraste, navegación predecible por teclado y respeto a las preferencias locales.',
        },
      ],
    },
    cta: {
      title: 'La tecnología debe facilitar, no complicar.',
      description: 'Conoce nuestras herramientas y ayúdanos a construir productos cada vez mejores.',
      button: 'Explorar productos',
    },
  },
  webmemory: {
    breadcrumb: 'WebMemory',
    commercialName: 'WebMemory – Notas en Sitios, Recordatorios y Checklists',
    slogan: 'Tus notas. Tus tareas. Tu web.',
    hero: {
      title: 'Tus anotaciones, exactamente donde las necesitas.',
      description:
        'Agrega notas flotantes, organiza tareas y programa recordatorios sin salir de tus sitios favoritos.',
      indicators: [
        'Acceso anticipado',
        'Gratuito en esta versión',
        'Sin registro obligatorio',
        'Almacenamiento local',
      ],
      howToUseCta: 'Cómo utilizar',
      draftNote:
        'WebMemory v0.3.5 se encuentra en preparación como borrador en Chrome Web Store. El enlace oficial de instalación se activará aquí en cuanto se confirme la publicación.',
    },
    interactiveDemo: {
      kicker: 'Demostración interactiva',
      title: 'Explora cómo funciona WebMemory en la práctica.',
      subtitle:
        'Las vistas a continuación son demostraciones interactivas de interfaz basadas exclusivamente en las funcionalidades reales de la versión 0.3.5.',
      badge: 'Demostración de interfaz · v0.3.5',
      tabs: [
        {id: 'notes', label: 'Notas y alcances'},
        {id: 'panel', label: 'Panel lateral y filtros'},
        {id: 'reminders', label: 'Recordatorios y panel general'},
        {id: 'data', label: 'Historial, papelera y respaldo'},
      ],
      notesTab: {
        scopeLabel: 'Alcance de la nota',
        scopes: [
          {
            id: 'page',
            label: 'Página',
            desc: 'Aparece únicamente en esta URL exacta.',
          },
          {
            id: 'site',
            label: 'Sitio',
            desc: 'Aparece en todas las páginas de este dominio autorizado.',
          },
          {
            id: 'global',
            label: 'Global',
            desc: 'Disponible en todos los sitios web que hayas autorizado.',
          },
        ],
        colorLabel: 'Color de la nota',
        noteTitle: 'Agenda de revisión técnica',
        checklistItems: [
          'Verificar requisitos de la sección de privacidad',
          'Probar el acceso al panel lateral',
          'Programar recordatorio para la revisión final',
        ],
        addHint: 'Haz clic en las tareas para probar el checklist o cambia el alcance arriba.',
      },
      panelTab: {
        searchPlaceholder: 'Filtrar notas por título o etiqueta...',
        allFilter: 'Todas',
        categories: ['Trabajo', 'Estudio', 'Referencias'],
        sampleNotes: [
          {
            id: 'n1',
            title: 'Resumen de documentación API',
            excerpt: 'Endpoints principales y ejemplos de respuesta para consulta rápida.',
            category: 'Trabajo',
            tag: '#api',
            scope: 'Sitio',
          },
          {
            id: 'n2',
            title: 'Notas de lectura — Accesibilidad',
            excerpt: 'Checklist de contraste WCAG AA y navegación por teclado.',
            category: 'Estudio',
            tag: '#a11y',
            scope: 'Página',
          },
          {
            id: 'n3',
            title: 'Checklist diario de cierre',
            excerpt: 'Revisar pendientes y exportar respaldo semanal en JSON.',
            category: 'Referencias',
            tag: '#rutina',
            scope: 'Global',
          },
        ],
        emptyFilter: 'Ninguna nota de demostración coincide con el filtro.',
      },
      remindersTab: {
        notificationApp: 'Notificación del navegador · WebMemory',
        notificationTitle: 'Recordatorio: Revisar cambios de la página',
        notificationBody: 'Programado para hoy a las 16:30 en docs.ejemplo.org.',
        dashboardTitle: 'Panel general de gestión',
        upcomingTitle: 'Recordatorios programados localmente',
        items: [
          {title: 'Revisar cambios de la página', site: 'docs.ejemplo.org', when: 'Hoy, 16:30'},
          {title: 'Responder comentarios del artículo', site: 'blog.ejemplo.org', when: 'Mañana, 09:00'},
          {title: 'Exportar respaldo mensual JSON', site: 'Global', when: 'Viernes, 18:00'},
        ],
      },
      dataTab: {
        historyTitle: 'Historial de versiones',
        historyLimit: 'Hasta 20 versiones por nota (límite compartido de 1,5 MB)',
        versions: [
          {
            id: 'v3',
            timestamp: 'Hoy, 14:22',
            summary: 'Versión actual',
            preview: 'Checklist actualizado con 3 tareas y revisión de enlaces.',
          },
          {
            id: 'v2',
            timestamp: 'Hoy, 11:05',
            summary: 'Edición anterior',
            preview: 'Checklist con 2 tareas iniciales para validación.',
          },
          {
            id: 'v1',
            timestamp: 'Ayer, 17:40',
            summary: 'Creación de la nota',
            preview: 'Borrador inicial de notas para la página.',
          },
        ],
        restoreButton: 'Restaurar versión',
        restoredMessage: 'Versión seleccionada aplicada en la demostración.',
        trashTitle: 'Papelera local',
        trashItemTitle: 'Borrador antiguo de reunión',
        trashRecoverButton: 'Recuperar nota',
        trashRecoveredMessage: 'Nota recuperada a la lista activa (demostración).',
        backupTitle: 'Respaldo en JSON',
        backupDesc: 'Exporta o importa tus notas localmente en formato JSON (archivo sin cifrado).',
      },
    },
    featuresList: {
      kicker: 'Funcionalidades de la versión 0.3.5',
      title: 'Todo lo disponible hoy en WebMemory.',
      subtitle:
        'Solo funcionalidades realmente implementadas en la versión 0.3.5, diseñadas para claridad y control local.',
      items: [
        {
          number: '01',
          title: 'Notas flotantes personalizables',
          description: 'Ubica notas directamente sobre la página y personaliza colores y aspecto.',
        },
        {
          number: '02',
          title: 'Notas específicas de página',
          description: 'Vincula una nota a una URL exacta para volver a verla cuando regreses.',
        },
        {
          number: '03',
          title: 'Notas por sitio',
          description: 'Mantén información disponible en todas las páginas del mismo dominio autorizado.',
        },
        {
          number: '04',
          title: 'Notas globales en sitios autorizados',
          description: 'Accede a anotaciones generales en cualquier sitio que hayas autorizado.',
        },
        {
          number: '05',
          title: 'Checklists interactivos',
          description: 'Lleva el control de pasos y tareas directamente dentro de cada nota.',
        },
        {
          number: '06',
          title: 'Recordatorios con notificaciones del navegador',
          description: 'Programa avisos locales mostrados por el navegador mientras esté abierto.',
        },
        {
          number: '07',
          title: 'Panel lateral',
          description: 'Consulta y edita notas junto a la página sin cubrir su contenido.',
        },
        {
          number: '08',
          title: 'Panel general de gestión',
          description: 'Visualiza, organiza y administra todas tus notas desde un solo lugar.',
        },
        {
          number: '09',
          title: 'Categorías y etiquetas',
          description: 'Ordena tus notas por tema, proyecto o contexto de trabajo.',
        },
        {
          number: '10',
          title: 'Búsqueda y filtros',
          description: 'Encuentra anotaciones rápidamente por texto, alcance, categoría o etiqueta.',
        },
        {
          number: '11',
          title: 'Historial de versiones',
          description: 'Consulta y restaura ediciones anteriores (hasta 20 versiones por nota).',
        },
        {
          number: '12',
          title: 'Papelera y recuperación de notas',
          description: 'Recupera notas eliminadas antes de borrarlas de forma definitiva.',
        },
        {
          number: '13',
          title: 'Importación y exportación de respaldos JSON',
          description: 'Guarda copias locales de tus notas y restáuralas cuando lo necesites.',
        },
        {
          number: '14',
          title: 'Tema claro y oscuro',
          description: 'Alterna entre el tema claro predeterminado y el tema oscuro de acabado mate.',
        },
        {
          number: '15',
          title: 'Tutorial y centro de ayuda',
          description: 'Guías integradas para comenzar a usar la extensión con confianza.',
        },
      ],
    },
    privacy: {
      kicker: 'Privacidad en esta versión',
      title: 'Tus datos permanecen en tu navegador.',
      subtitle:
        'Transparencia directa sobre cómo la versión 0.3.5 almacena y gestiona tus anotaciones.',
      points: [
        {
          title: 'Almacenamiento local en el navegador',
          description: 'Notas, checklists y preferencias se guardan localmente en el perfil de tu navegador.',
        },
        {
          title: 'Sin registro obligatorio',
          description: 'Puedes usar la extensión de inmediato, sin crear cuenta ni compartir tu correo.',
        },
        {
          title: 'Sin publicidad',
          description: 'Sin anuncios, banners promocionales ni rastreadores comerciales.',
        },
        {
          title: 'Sin telemetría automática',
          description: 'WebMemory no envía datos de uso ni contenido de tus notas a servidores externos.',
        },
        {
          title: 'Acceso a sitios mediante autorización',
          description: 'Tú decides en qué sitios se muestran notas y puedes revocar el permiso cuando quieras.',
        },
        {
          title: 'Respaldos bajo tu control',
          description: 'Exporta e importa respaldos locales en JSON. Ten en cuenta que los archivos exportados no están cifrados.',
        },
      ],
      policyLinkLabel: 'Leer Política de Privacidad completa',
    },
    earlyAccess: {
      kicker: 'Acceso anticipado',
      title: 'Construido paso a paso con feedback real.',
      paragraphs: [
        'WebMemory se encuentra actualmente en fase Early Access (versión 0.3.5), con todas las funcionalidades actuales disponibles de forma gratuita.',
        'Los reportes y sugerencias de los usuarios orientan directamente las próximas mejoras del producto.',
        'Nota: en la versión actual (0.3.5), la interfaz de la extensión está disponible en portugués de Brasil.',
      ],
      supportCta: 'Enviar feedback o reportar problema',
      changelogCta: 'Ver historial de versiones',
    },
    faq: {
      kicker: 'Preguntas frecuentes',
      title: 'Dudas comunes sobre WebMemory.',
      items: [
        {
          id: 'free',
          question: '¿WebMemory es gratuito?',
          answer:
            'Sí. En la versión actual de Acceso Anticipado (0.3.5), todas las funcionalidades disponibles son gratuitas y no requieren registro.',
        },
        {
          id: 'storage',
          question: '¿Dónde se almacenan mis notas?',
          answer:
            'Tus notas, checklists, recordatorios, historial y preferencias se almacenan localmente en el perfil de tu navegador mediante la API de almacenamiento local de la extensión. No existe servidor propio ni sincronización en la nube en esta versión.',
        },
        {
          id: 'persist',
          question: '¿Mis notas siguen guardadas después de cerrar el navegador?',
          answer:
            'Sí. Los datos guardados en el almacenamiento local permanecen intactos incluso después de cerrar pestañas o reiniciar el equipo, siempre que no borres los datos de la extensión ni la desinstales.',
        },
        {
          id: 'scopes',
          question: '¿Cuál es la diferencia entre notas de página, sitio y globales?',
          answer:
            'Las notas de página aparecen solo en la URL exacta donde fueron creadas. Las notas de sitio aparecen en cualquier página del mismo dominio autorizado. Las notas globales son accesibles en todos los sitios autorizados por ti.',
        },
        {
          id: 'backup',
          question: '¿Cómo hago una copia de seguridad de mis anotaciones?',
          answer:
            'Desde el panel general de WebMemory, utiliza la opción Exportar para descargar un archivo JSON con tus notas y ajustes. Puedes guardarlo donde prefieras e importarlo cuando lo necesites. Los archivos JSON exportados no están cifrados.',
        },
        {
          id: 'uninstall',
          question: '¿Qué ocurre si desinstalo la extensión?',
          answer:
            'Al desinstalar la extensión, el navegador elimina los datos almacenados localmente por WebMemory. Exporta siempre un respaldo en JSON antes de desinstalar o cambiar de perfil.',
        },
        {
          id: 'reminders-closed',
          question: '¿Los recordatorios funcionan con el navegador cerrado?',
          answer:
            'No. Los recordatorios dependen de las APIs locales de alarmas y notificaciones del navegador. Si el navegador está cerrado a la hora programada, el aviso no se mostrará hasta que vuelva a abrirse.',
        },
        {
          id: 'report',
          question: '¿Cómo reporto un problema?',
          answer:
            'Visita la página de Soporte de EN Labs para preparar un reporte estructurado con versión, navegador y pasos de reproducción. Puedes copiar el texto o descargar un archivo TXT para compartirlo por el canal oficial disponible.',
        },
        {
          id: 'compatible-sites',
          question: '¿Qué sitios son compatibles?',
          answer:
            'WebMemory funciona en la mayoría de los sitios HTTP y HTTPS autorizados por el usuario. Por restricciones de seguridad del navegador, las extensiones no pueden mostrar notas flotantes en páginas internas (como chrome://, configuración o la propia Chrome Web Store).',
        },
      ],
    },
  },
  docs: {
    breadcrumb: 'Ayuda y Documentación',
    title: 'Documentación de WebMemory',
    subtitle:
      'Guías claras para instalar, configurar y aprovechar cada funcionalidad disponible en la versión 0.3.5.',
    searchPlaceholder: 'Buscar tema en la documentación...',
    allCategories: 'Todos los temas',
    categories: [
      {id: 'start', label: 'Primeros pasos'},
      {id: 'notes', label: 'Notas, checklists y recordatorios'},
      {id: 'organization', label: 'Paneles y organización'},
      {id: 'data', label: 'Historial, papelera y respaldos'},
      {id: 'troubleshooting', label: 'Apariencia y solución de problemas'},
    ],
    emptyTitle: 'No se encontraron temas',
    emptyDescription: 'Prueba con otro término o limpia el filtro para ver todas las guías.',
    clearSearch: 'Limpiar búsqueda',
    needMoreHelpTitle: '¿Necesitas más ayuda?',
    needMoreHelpDesc:
      'Prepara un reporte estructurado en nuestro Centro de Soporte o revisa el historial de cambios.',
    needMoreHelpCta: 'Ir al Centro de Soporte',
    topics: [
      {
        id: 'instalacao',
        category: 'start',
        title: 'Instalación de la extensión',
        summary: 'Cómo instalar WebMemory en navegadores compatibles con Chrome Web Store.',
        paragraphs: [
          'WebMemory está disponible gratis en Chrome Web Store para Google Chrome y navegadores compatibles.',
        ],
        steps: [
          'Abre la ficha oficial de WebMemory en Chrome Web Store.',
          'Haz clic en "Añadir a Chrome" (o el botón equivalente en tu navegador).',
          'Revisa los permisos solicitados y confirma la instalación.',
          'Sigue el tutorial visual de cinco pasos. Puedes avanzar, retroceder, omitirlo o volver a abrirlo desde Ajuda e feedback.',
        ],
        note: 'La versión 0.3.5 está publicada en acceso anticipado. La interfaz de la extensión está en portugués de Brasil.',
      },
      {
        id: 'fixar-icone',
        category: 'start',
        title: 'Cómo fijar el ícono en el navegador',
        summary: 'Mantén el botón de WebMemory siempre visible en la barra de herramientas.',
        paragraphs: [
          'Fijar el ícono facilita autorizar sitios, crear notas rápidamente y abrir el panel lateral con un clic.',
        ],
        steps: [
          'Haz clic en el ícono de extensiones (pieza de rompecabezas) en la esquina superior derecha.',
          'Busca "WebMemory" en la lista de extensiones instaladas.',
          'Haz clic en el ícono de chincheta para fijarlo en la barra.',
        ],
      },
      {
        id: 'autorizar-site',
        category: 'start',
        title: 'Cómo autorizar un sitio',
        summary: 'Controla exactamente en qué dominios puede mostrar notas WebMemory.',
        paragraphs: [
          'Por privacidad, WebMemory usa permisos opcionales para sitios HTTP y HTTPS. Solo interactúa con los dominios que autorices expresamente.',
        ],
        steps: [
          'Abre el sitio web donde quieras usar notas flotantes.',
          'Haz clic en el ícono de WebMemory en la barra del navegador.',
          'Selecciona la opción para autorizar el sitio actual y confirma el aviso del navegador.',
        ],
        note: 'Puedes revocar el acceso a cualquier sitio desde la configuración de extensiones del navegador.',
      },
      {
        id: 'primeira-anotacao',
        category: 'notes',
        title: 'Crear la primera anotación',
        summary: 'Agrega tu primera nota flotante sobre la página abierta.',
        paragraphs: [
          'Con el sitio autorizado, crea notas desde el menú de la extensión, desde el panel lateral o seleccionando texto y usando el menú contextual (clic derecho).',
        ],
        steps: [
          'Haz clic en el ícono de WebMemory o abre el panel lateral.',
          'Haz clic en "Nueva nota" (Nova nota en la interfaz pt-BR de la extensión).',
          'Escribe un título opcional, redacta tu contenido y elige el color.',
          'Arrastra la barra superior de la nota para colocarla donde prefieras.',
        ],
      },
      {
        id: 'escopos',
        category: 'notes',
        title: 'Diferencias entre Página, Sitio y Global',
        summary: 'Comprende dónde se muestra cada tipo de nota al navegar.',
        paragraphs: [
          'Nota de Página: queda vinculada a la URL exacta donde se creó. Ideal para artículos o documentos puntuales.',
          'Nota de Sitio: se muestra en todas las páginas del mismo dominio autorizado. Útil para referencias frecuentes dentro de una plataforma.',
          'Nota Global: queda disponible en todos los sitios autorizados para WebMemory. Práctica para listas rápidas o recordatorios del día.',
        ],
      },
      {
        id: 'checklists',
        category: 'notes',
        title: 'Crear checklists',
        summary: 'Convierte tus notas en listas de tareas interactivas en la página.',
        paragraphs: [
          'Cada nota admite elementos de checklist cuyo estado se guarda automáticamente en el almacenamiento local del navegador.',
        ],
        steps: [
          'Crea una nota nueva o edita una existente.',
          'Agrega elementos de lista y presiona Enter para añadir la siguiente tarea.',
          'Marca o desmarca las casillas a medida que avances.',
        ],
      },
      {
        id: 'lembretes',
        category: 'notes',
        title: 'Configurar recordatorios',
        summary: 'Recibe notificaciones locales del navegador en la fecha y hora elegidas.',
        paragraphs: [
          'Los recordatorios utilizan las APIs locales de alarmas y notificaciones del navegador sin depender de servidores externos.',
        ],
        steps: [
          'Abre la nota deseada y selecciona la opción de recordatorio.',
          'Indica la fecha y hora del aviso.',
          'Guarda el recordatorio para recibir una notificación local cuando llegue el momento.',
        ],
        note: 'Los recordatorios requieren el navegador abierto y notificaciones habilitadas. Los recordatorios recurrentes no están disponibles en la v0.3.5.',
      },
      {
        id: 'painel-lateral',
        category: 'organization',
        title: 'Utilizar el panel lateral',
        summary: 'Consulta y edita notas junto a la página sin tapar el contenido.',
        paragraphs: [
          'El panel lateral utiliza el Side Panel nativo del navegador para mostrar las notas relacionadas con la página y el sitio actual en una columna dedicada.',
        ],
        steps: [
          'Haz clic en el ícono de WebMemory y abre el panel lateral.',
          'Alterna entre notas de página, de sitio o globales.',
          'Crea, filtra o edita anotaciones sin interrumpir tu navegación.',
        ],
      },
      {
        id: 'painel-geral',
        category: 'organization',
        title: 'Utilizar el panel general',
        summary: 'Gestiona todas tus notas, filtros, papelera y respaldos desde una vista central.',
        paragraphs: [
          'El panel general reúne toda tu colección local de notas en una pestaña dedicada con búsqueda completa, filtros por categoría, historial de versiones, papelera y respaldo JSON.',
        ],
      },
      {
        id: 'categorias-tags',
        category: 'organization',
        title: 'Organizar categorías y etiquetas',
        summary: 'Agrupa notas por proyecto o contexto para encontrarlas más rápido.',
        paragraphs: [
          'Las categorías permiten separar áreas amplias (Trabajo, Estudio, Personal), mientras que las etiquetas ayudan a filtrar notas relacionadas entre distintas categorías.',
        ],
        steps: [
          'Asigna una categoría y etiquetas al crear o editar una nota.',
          'Utiliza la barra de búsqueda y los filtros en el panel lateral o general.',
        ],
      },
      {
        id: 'historico-versoes',
        category: 'data',
        title: 'Restaurar versiones anteriores',
        summary: 'Recupera ediciones previas desde el historial local de cada nota.',
        paragraphs: [
          'WebMemory guarda cambios relevantes para protegerte frente a ediciones accidentales. El historial conserva hasta 20 versiones por nota, sujeto al límite compartido de 1,5 MB.',
        ],
        steps: [
          'Abre la nota desde el panel general o el editor.',
          'Accede al historial de versiones de la nota.',
          'Revisa las versiones anteriores y selecciona la que deseas restaurar.',
        ],
      },
      {
        id: 'recuperar-excluidas',
        category: 'data',
        title: 'Recuperar notas eliminadas',
        summary: 'Las notas eliminadas pasan primero a la papelera local.',
        paragraphs: [
          'Cuando eliminas una nota, se mueve a la Papelera para que puedas recuperarla antes de borrarla permanentemente.',
        ],
        steps: [
          'Abre el panel general y entra en la sección Papelera.',
          'Localiza la nota eliminada.',
          'Elige Restaurar para devolverla a la lista activa o eliminarla de forma definitiva.',
        ],
      },
      {
        id: 'backups-json',
        category: 'data',
        title: 'Exportar e importar respaldos',
        summary: 'Guarda copias locales de tus notas en formato JSON.',
        paragraphs: [
          'Como la versión 0.3.5 almacena los datos localmente en el navegador, se recomienda exportar respaldos JSON periódicos antes de cambiar de equipo, perfil o reinstalar la extensión.',
        ],
        steps: [
          'Abre el panel general y accede a la sección de Respaldo.',
          'Haz clic en Exportar para guardar el archivo JSON donde prefieras.',
          'Para restaurar, elige Importar y selecciona un archivo JSON válido generado por WebMemory.',
        ],
        note: 'Los archivos JSON exportados no están cifrados. Guárdalos en un lugar seguro.',
      },
      {
        id: 'aparencia',
        category: 'troubleshooting',
        title: 'Cambiar la apariencia',
        summary: 'Alterna entre tema claro y oscuro mate y personaliza colores.',
        paragraphs: [
          'Desde la versión 0.3.3, el tema claro es el predeterminado y el tema oscuro ofrece un acabado mate. También puedes asignar colores individuales a cada nota.',
        ],
      },
      {
        id: 'problemas-comuns',
        category: 'troubleshooting',
        title: 'Resolver problemas comunes',
        summary: 'Comprobaciones rápidas si notas o recordatorios no funcionan como esperas.',
        paragraphs: [
          'La nota no aparece en un sitio: verifica que el dominio esté autorizado en WebMemory y recarga la página. Las páginas internas del navegador (como chrome:// y Chrome Web Store) bloquean extensiones por seguridad.',
          'El recordatorio no sonó: comprueba que el navegador estuviera abierto a la hora programada y que las notificaciones del sistema estén habilitadas.',
          'Error al importar respaldo: asegúrate de elegir un archivo .json válido exportado previamente por WebMemory.',
        ],
      },
    ],
  },
  support: {
    breadcrumb: 'Soporte',
    title: 'Centro de Soporte',
    subtitle:
      'Consulta la documentación o prepara localmente un reporte organizado de problema o sugerencia.',
    quickOptionsTitle: '¿Cómo podemos ayudarte?',
    options: {
      bugTitle: 'Reportar un problema',
      bugDesc: 'Describe un comportamiento inesperado con pasos de reproducción.',
      featureTitle: 'Sugerir una funcionalidad',
      featureDesc: 'Comparte ideas útiles para futuras actualizaciones de WebMemory.',
      docsTitle: 'Consultar documentación',
      docsDesc: 'Guías paso a paso sobre cada recurso de WebMemory v0.3.5.',
      faqTitle: 'Preguntas frecuentes',
      faqDesc: 'Respuestas claras sobre almacenamiento local, respaldos y compatibilidad.',
      cwsTitle: 'Soporte de Chrome Web Store',
      cwsDescAvailable: 'Abre la pestaña oficial de soporte en Chrome Web Store.',
      cwsDescDraft: 'Disponible en cuanto se publique la ficha de WebMemory en la tienda.',
    },
    form: {
      sectionTitle: 'Preparar reporte de soporte',
      sectionSubtitle:
        'Completa los campos a continuación para generar un reporte estructurado localmente en tu navegador.',
      privacyWarningTitle: 'Protege tu información personal',
      privacyWarningBody:
        'No incluyas contraseñas, datos personales sensibles, tokens de acceso ni información confidencial en el reporte.',
      noAutoCollectNote:
        'No se recopila ningún dato del navegador automáticamente ni se envía información a servidores externos. Tú eliges copiar el texto, descargar un archivo TXT o abrir el canal oficial cuando esté disponible.',
      productLabel: 'Producto',
      versionLabel: 'Versión del producto',
      browserLabel: 'Navegador',
      browserPlaceholder: 'Selecciona tu navegador',
      browsers: ['Google Chrome', 'Microsoft Edge', 'Brave', 'Opera', 'Vivaldi', 'Otro navegador Chromium'],
      typeLabel: 'Tipo de solicitud',
      types: {
        bug: 'Reportar un problema',
        feature: 'Sugerir una funcionalidad',
        question: 'Consulta de uso',
        other: 'Otro asunto',
      },
      titleLabel: 'Título del reporte',
      titlePlaceholder: 'Ej.: La nota flotante no mantiene su posición al redimensionar la ventana',
      descriptionLabel: 'Descripción detallada',
      descriptionPlaceholder: 'Explica qué ocurrió o describe tu sugerencia con claridad.',
      stepsLabel: 'Pasos para reproducir el problema',
      stepsPlaceholder: '1. Abrir el sitio autorizado...\n2. Crear una nota...\n3. Resultado observado...',
      stepsOptional: 'opcional para sugerencias',
      previewTitle: 'Vista previa del reporte estructurado',
      copyButton: 'Copiar reporte',
      copiedButton: 'Reporte copiado',
      downloadButton: 'Descargar archivo .txt',
      downloadedMessage: 'Archivo .txt generado y descargado localmente.',
      officialChannelButton: 'Abrir canal oficial de soporte',
      officialChannelPending:
        'Si el canal de soporte no está disponible, copia el reporte o guarda el archivo .txt.',
      validationTitleRequired: 'Indica un título antes de copiar o descargar.',
      validationDescRequired: 'Completa la descripción antes de copiar o descargar.',
      validationBrowserRequired: 'Selecciona el navegador utilizado.',
      resetButton: 'Limpiar campos',
    },
  },
  changelog: {
    breadcrumb: 'Changelog',
    title: 'Historial de Actualizaciones — WebMemory',
    subtitle:
      'Registro cronológico de las versiones ya implementadas de WebMemory. Solo se listan entregas reales.',
    scopeNote: 'Versión actual: 0.3.5 (Early Access). La interfaz de la extensión está disponible en portugués de Brasil.',
    entries: [
      {
        version: 'v0.3.5',
        title: 'First Experience',
        tag: "Última versión",
        summary: "Tutorial visual de bienvenida de cinco pasos y centro de ayuda separado.",
        highlights: ["Guía visual para fijar la extensión, autorizar un sitio y crear la primera nota.", "Capturas reales con destacados, navegación por pasos y opción de omitir.", "Centro de ayuda independiente con tutorial y canales oficiales.", "Sin permisos nuevos ni cambios en el almacenamiento de notas."],
      },
      {
        version: 'v0.3.4',
        title: 'Early Access',
        summary:
          'Centro de ayuda, tutorial inicial, política de privacidad, feedback local y preparación para publicación.',
        highlights: [
          'Centro de ayuda integrado y tutorial inicial de bienvenida.',
          'Política de privacidad revisada para los requisitos de Chrome Web Store.',
          'Flujo local de feedback y ajustes finales de publicación.',
        ],
      },
      {
        version: 'v0.3.3',
        title: 'Refinamiento visual',
        summary: 'Tema claro como predeterminado y tema oscuro con acabado mate.',
        highlights: [
          'Tema claro establecido como apariencia predeterminada de la extensión.',
          'Acabado mate en tema oscuro con mayor equilibrio visual.',
        ],
      },
      {
        version: 'v0.3.2',
        title: 'Branding y SEO',
        summary: 'Identidad comercial, nuevo eslogan y metadatos en tres idiomas.',
        highlights: [
          'Consolidación del nombre comercial WebMemory – Notas en Sitios, Recordatorios y Checklists.',
          'Nuevo eslogan y preparación de metadatos en tres idiomas.',
        ],
      },
      {
        version: 'v0.3.1',
        title: 'Dark Premium',
        summary: 'Mejoras de contraste y refinamiento visual.',
        highlights: [
          'Ajustes de contraste tipográfico y separación entre superficies en modo oscuro.',
          'Pulido visual en controles y estados interactivos.',
        ],
      },
      {
        version: 'v0.3.0',
        title: 'Confiabilidad',
        summary: 'Recordatorios, historial de versiones, papelera y respaldos mejorados.',
        highlights: [
          'Recordatorios locales integrados con las notificaciones del navegador.',
          'Historial de hasta 20 versiones por nota y papelera para recuperación.',
          'Exportación e importación de respaldos JSON mejoradas.',
        ],
      },
      {
        version: 'v0.2.7',
        title: 'Premium UI',
        summary: 'Tarjetas refinadas, temas, íconos, microanimaciones y estados vacíos.',
        highlights: [
          'Nueva jerarquía visual en tarjetas e iconografía consistente.',
          'Microanimaciones sutiles y estados vacíos orientativos.',
        ],
      },
      {
        version: 'v0.2',
        title: 'Productividad',
        summary: 'Panel lateral, panel general, checklists, categorías y organización.',
        highlights: [
          'Incorporación del panel lateral (Side Panel) y del panel general de gestión.',
          'Soporte para checklists interactivos, categorías, etiquetas, búsqueda y filtros.',
        ],
      },
      {
        version: 'v0.1',
        title: 'Fundación',
        summary: 'Notas flotantes y almacenamiento local.',
        highlights: [
          'Primera implementación de notas flotantes en páginas web.',
          'Persistencia completa en el almacenamiento local del navegador.',
        ],
      },
    ],
  },
  privacy: {
    breadcrumb: 'Política de Privacidad',
    title: 'Política de Privacidad — WebMemory',
    tocTitle: 'En esta página',
    metaLabels: {
      product: 'Producto',
      publisher: 'Editor',
      version: 'Versión aplicable',
      responsible: 'Responsable',
      contact: 'Contacto',
      lastUpdated: 'Última actualización',
    },
    sections: [
      {
        id: 'introducao',
        number: '1',
        title: 'Introducción',
        paragraphs: [
          'WebMemory es una extensión de productividad desarrollada por EN Labs, destinada a la creación, organización, visualización y recuperación de notas, checklists y recordatorios asociados al contexto de páginas y sitios web.',
        ],
      },
      {
        id: 'informacoes-tratadas',
        number: '2',
        title: 'Información tratada',
        paragraphs: ['La extensión almacena localmente:'],
        bullets: [
          'Textos y títulos de anotaciones.',
          'Textos seleccionados voluntariamente por el usuario.',
          'Direcciones y títulos de las páginas utilizadas como referencia.',
          'Checklists y estados de las tareas.',
          'Categorías y etiquetas.',
          'Preferencias de apariencia.',
          'Colores y posiciones de las anotaciones.',
          'Recordatorios.',
          'Historial de versiones.',
          'Anotaciones mantenidas en la papelera.',
        ],
      },
      {
        id: 'finalidade',
        number: '3',
        title: 'Finalidad del tratamiento',
        paragraphs: [
          'Los textos ingresados voluntariamente por el usuario pueden contener información personal. La extensión no mantiene un registro general del historial de navegación ni monitorea continuamente la actividad del usuario con fines analíticos o publicitarios.',
          'La información se utiliza exclusivamente para ofrecer las funcionalidades de productividad de la extensión, incluyendo creación, organización, visualización, edición, recuperación y programación de notas y tareas.',
        ],
      },
      {
        id: 'armazenamento',
        number: '4',
        title: 'Almacenamiento',
        paragraphs: [
          'La información permanece en el almacenamiento local del perfil del navegador.',
          'Las versiones 0.3.4 y 0.3.5 no poseen servidor propio para almacenar notas, sincronización en la nube, registro obligatorio ni transmisión automática del contenido de las anotaciones.',
          'La extensión no proporciona cifrado propio de los datos almacenados.',
        ],
      },
      {
        id: 'permissoes',
        number: '5',
        title: 'Permisos',
        paragraphs: ['La extensión utiliza los siguientes permisos:'],
        permissions: [
          {name: 'storage', description: 'Almacenamiento local de datos y preferencias.'},
          {name: 'activeTab', description: 'Identificación de la página activa durante la interacción del usuario.'},
          {name: 'scripting', description: 'Inserción y actualización de las notas flotantes.'},
          {name: 'sidePanel', description: 'Disponibilidad del panel lateral.'},
          {name: 'contextMenus', description: 'Creación voluntaria de notas a partir de textos seleccionados.'},
          {name: 'alarms', description: 'Verificación de los horarios de los recordatorios.'},
          {name: 'notifications', description: 'Visualización de notificaciones locales.'},
          {
            name: 'Permisos opcionales HTTP y HTTPS',
            description: 'Visualización de notas en los sitios autorizados por el usuario. El acceso a los sitios puede ser revocado por el usuario.',
          },
        ],
      },
      {
        id: 'compartilhamento',
        number: '6',
        title: 'Compartición de información',
        paragraphs: [
          'EN Labs no vende datos de los usuarios ni transmite automáticamente el contenido de las anotaciones a terceros.',
          'Cuando el usuario exporta un respaldo, elige dónde almacenar el archivo.',
          'Al utilizar el soporte o las reseñas de Chrome Web Store, el usuario pasa a utilizar servicios externos de Google, sujetos a sus respectivas políticas de privacidad.',
          'El feedback se prepara localmente y se comparte únicamente por iniciativa del usuario.',
        ],
      },
      {
        id: 'retencao-exclusao',
        number: '7',
        title: 'Retención y eliminación',
        paragraphs: [
          'La información permanece almacenada localmente hasta su eliminación definitiva, limpieza del almacenamiento o desinstalación de la extensión.',
          'Las notas eliminadas pueden permanecer en la papelera hasta ser restauradas o eliminadas definitivamente.',
          'El historial está limitado a hasta 20 versiones por anotación, sujeto al límite compartido de 1,5 MB.',
          'Los respaldos exportados en JSON no están cifrados. La eliminación de información de la extensión no elimina archivos exportados previamente.',
        ],
      },
      {
        id: 'direitos-controle',
        number: '8',
        title: 'Derechos y control del usuario',
        paragraphs: [
          'Los usuarios pueden acceder, editar, eliminar, recuperar, exportar e importar su información, respetando las limitaciones técnicas del producto.',
          'Las solicitudes relacionadas con la privacidad y los derechos aplicables podrán dirigirse al responsable del tratamiento a través de la dirección de contacto indicada en esta política.',
        ],
      },
      {
        id: 'uso-limitado',
        number: '9',
        title: 'Uso limitado',
        paragraphs: [
          'El uso de la información recibida de las APIs de Google por parte de WebMemory cumple con la Política de Datos de Usuario de Chrome Web Store, incluidos los requisitos de uso limitado.',
        ],
      },
      {
        id: 'alteracoes',
        number: '10',
        title: 'Cambios en esta política',
        paragraphs: [
          'Esta política podrá actualizarse conforme evolucionen las funcionalidades del producto. Los cambios relevantes se comunicarán mediante los canales oficiales y las actualizaciones aplicables.',
        ],
      },
      {
        id: 'contato',
        number: '11',
        title: 'Contacto',
        paragraphs: [
          'En caso de consultas o solicitudes sobre esta Política de Privacidad, utiliza los datos oficiales de contacto indicados a continuación.',
        ],
      },
    ],
  },
};
