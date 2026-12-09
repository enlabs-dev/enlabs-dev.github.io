import type {Dictionary} from './types';

export const ptBR: Dictionary = {
  localeCode: 'pt-BR',
  localeLabel: 'Português (BR)',
  localeShort: 'PT',
  slogan: 'Tecnologia que simplifica sua rotina.',
  seo: {
    home: {
      title: 'EN Labs — Tecnologia que simplifica sua rotina',
      description:
        'Estúdio independente de desenvolvimento de extensões para navegadores, softwares e ferramentas digitais de produtividade. Conheça o WebMemory.',
    },
    webmemory: {
      title: 'WebMemory — Notas em Sites, Lembretes e Checklists | EN Labs',
      description:
        'Crie notas flutuantes, checklists e lembretes diretamente nos sites que você utiliza. Armazenamento local, sem cadastro obrigatório. Versão 0.3.5.',
    },
    docs: {
      title: 'Tutorial e Documentação do WebMemory | EN Labs',
      description:
        'Guia completo do WebMemory: instalação, autorização de sites, notas de página, site e globais, checklists, lembretes, histórico e backups JSON.',
    },
    changelog: {
      title: 'Changelog do WebMemory — Histórico de Atualizações | EN Labs',
      description:
        'Acompanhe a evolução do WebMemory da versão 0.1 até a v0.3.5 Early Access, com foco em confiabilidade, privacidade e refinamento visual.',
    },
    privacy: {
      title: 'Política de Privacidade — WebMemory | EN Labs',
      description:
        'Política de Privacidade oficial da extensão WebMemory (v0.3.5), desenvolvida pela EN Labs. Saiba como os dados locais e permissões são tratados.',
    },
    support: {
      title: 'Suporte — EN Labs',
      description:
        'Central de suporte da EN Labs. Consulte a documentação, prepare relatos de problemas ou sugestões de melhoria sem envio automático de dados.',
    },
    notFound: {
      title: 'Página não encontrada | EN Labs',
      description: 'O endereço solicitado não foi encontrado no site oficial da EN Labs.',
    },
  },
  common: {
    skipToContent: 'Pular para o conteúdo principal',
    themeLabel: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    themeSystem: 'Sistema',
    languageLabel: 'Idioma',
    menuOpen: 'Abrir menu de navegação',
    menuClose: 'Fechar menu de navegação',
    earlyAccess: 'Acesso antecipado',
    versionPrefix: 'Versão',
    interfaceDemoLabel: 'Demonstração interativa de interface',
    extensionLanguageNoticeTitle: 'Idioma da extensão nesta versão',
    extensionLanguageNoticeBody:
      'Este site institucional está disponível em português, inglês e espanhol. A interface da extensão WebMemory na versão 0.3.5 está disponível em português do Brasil.',
    comingSoonCws: 'Em breve na Chrome Web Store',
    installCws: 'Instalar gratuitamente',
    reviewCws: 'Avaliar na Chrome Web Store',
    backToHome: 'Voltar para o início',
    notFoundTitle: 'Página não encontrada',
    notFoundDescription:
      'O endereço informado não existe ou foi movido. Utilize a navegação abaixo para voltar às páginas oficiais da EN Labs.',
  },
  nav: {
    home: 'Início',
    products: 'Produtos',
    about: 'Sobre',
    support: 'Suporte',
    ctaWebMemory: 'Conheça o WebMemory',
  },
  footer: {
    tagline: 'Tecnologia que simplifica sua rotina.',
    colEnLabs: 'EN Labs',
    colWebMemory: 'WebMemory',
    colSupport: 'Suporte',
    colLegal: 'Legal',
    links: {
      about: 'Sobre',
      products: 'Produtos',
      overview: 'Visão geral',
      docs: 'Documentação',
      changelog: 'Changelog',
      helpCenter: 'Central de ajuda',
      reportIssue: 'Relatar problemas',
      suggestImprovement: 'Sugerir melhorias',
      webMemoryPrivacy: 'Política de privacidade do WebMemory',
    },
    copyright: 'EN Labs. Todos os direitos reservados.',
  },
  home: {
    hero: {
      kicker: 'ESTÚDIO INDEPENDENTE DE SOFTWARE',
      title: 'Pequenas ferramentas. Grandes melhorias no seu dia.',
      description:
        'Desenvolvemos produtos digitais que tornam sua rotina mais simples, organizada e produtiva. Ferramentas úteis, interfaces intuitivas e tecnologia pensada para pessoas.',
      primaryCta: 'Explorar produtos',
      secondaryCta: 'Conheça a EN Labs',
      demoCaption: 'Demonstração interativa · WebMemory v0.3.5',
      demoUrl: 'docs.exemplo.org/guia-referencia',
      demoPageTitle: 'Documentação de projeto — Revisão semanal',
      demoNoteTitle: 'Revisão desta página',
      demoNoteScope: 'Nota de página',
      demoChecklist: [
        'Validar links de referência na seção 2',
        'Anotar pendências de publicação',
        'Exportar backup JSON antes de limpar',
      ],
      demoReminderLabel: 'Lembrete local agendado',
      demoReminderTime: 'Hoje, 16:30',
    },
    products: {
      kicker: 'Produtos',
      title: 'Ferramentas feitas para o dia a dia.',
      subtitle:
        'Cada produto da EN Labs nasce para resolver uma necessidade concreta com foco em clareza, desempenho e controle do usuário.',
      categoryBrowserProductivity: 'Extensão para navegadores · Produtividade',
      webMemoryDescription:
        'Crie notas flutuantes, checklists e lembretes diretamente nos sites que você utiliza. Organize suas informações sem sair da navegação.',
      webMemoryCta: 'Conhecer WebMemory',
      webMemoryDocsLink: 'Ler documentação',
      demoFloatingNoteTitle: 'Checklist de pesquisa',
      demoFloatingNoteBody: 'Comparar requisitos técnicos e manter referências anexadas ao site.',
      demoScopes: ['Página', 'Site', 'Global'],
      demoSidePanelHeader: 'Painel lateral · 3 notas neste site',
    },
    principles: {
      kicker: 'Princípios',
      title: 'Como projetamos e construímos software.',
      items: [
        {
          number: '01',
          title: 'Privacidade por design',
          description: 'Respeitamos os dados e as escolhas dos usuários.',
        },
        {
          number: '02',
          title: 'Simplicidade',
          description: 'Ferramentas fáceis de entender e utilizar.',
        },
        {
          number: '03',
          title: 'Utilidade real',
          description: 'Desenvolvemos soluções para necessidades do cotidiano.',
        },
        {
          number: '04',
          title: 'Evolução contínua',
          description: 'Melhoramos nossos produtos com base no feedback dos usuários.',
        },
      ],
    },
    about: {
      kicker: 'Sobre a EN Labs',
      title: 'Um estúdio independente dedicado a ferramentas úteis para a web.',
      paragraphs: [
        'A EN Labs é um estúdio independente de desenvolvimento de produtos digitais, com foco em produtividade, experiência do usuário e ferramentas para navegadores.',
        'Nosso objetivo é criar softwares enxutos, confiáveis e acessíveis que se integrem naturalmente à rotina de trabalho e estudo — sem distrações desnecessárias, coleta abusiva de dados ou complexidade artificial.',
      ],
      focusAreasTitle: 'Áreas de foco',
      focusAreas: [
        {
          label: 'Extensões para navegadores',
          detail: 'Ferramentas contextuais que funcionam diretamente nas páginas que você já utiliza.',
        },
        {
          label: 'Produtividade pessoal',
          detail: 'Fluxos objetivos para capturar anotações, tarefas e lembretes com baixa fricção.',
        },
        {
          label: 'Experiência e acessibilidade',
          detail: 'Interfaces legíveis, contraste adequado, navegação previsível e respeito às preferências locais.',
        },
      ],
    },
    cta: {
      title: 'A tecnologia deve facilitar, não complicar.',
      description: 'Conheça nossas ferramentas e ajude a construir produtos cada vez melhores.',
      button: 'Explorar produtos',
    },
  },
  webmemory: {
    breadcrumb: 'WebMemory',
    commercialName: 'WebMemory – Notas em Sites, Lembretes e Checklists',
    slogan: 'Suas notas. Suas tarefas. Sua web.',
    hero: {
      title: 'Suas anotações, exatamente onde você precisa delas.',
      description:
        'Adicione notas flutuantes, organize tarefas e programe lembretes sem sair dos seus sites favoritos.',
      indicators: [
        'Acesso antecipado',
        'Gratuito nesta versão',
        'Sem cadastro obrigatório',
        'Armazenamento local',
      ],
      howToUseCta: 'Como utilizar',
      draftNote:
        'O WebMemory v0.3.5 encontra-se em preparação para publicação na Chrome Web Store. Assim que a publicação for concluída, o link oficial de instalação será ativado nesta página.',
    },
    interactiveDemo: {
      kicker: 'Demonstração interativa',
      title: 'Explore como o WebMemory funciona na prática.',
      subtitle:
        'As telas abaixo são demonstrações interativas de interface baseadas nas funcionalidades reais da versão 0.3.5.',
      badge: 'Demonstração de interface · v0.3.5',
      tabs: [
        {id: 'notes', label: 'Notas e escopos'},
        {id: 'panel', label: 'Painel lateral e filtros'},
        {id: 'reminders', label: 'Lembretes e painel geral'},
        {id: 'data', label: 'Histórico, lixeira e backup'},
      ],
      notesTab: {
        scopeLabel: 'Escopo da nota',
        scopes: [
          {
            id: 'page',
            label: 'Página',
            desc: 'Aparece apenas nesta URL específica.',
          },
          {
            id: 'site',
            label: 'Site',
            desc: 'Aparece em todas as páginas deste domínio autorizado.',
          },
          {
            id: 'global',
            label: 'Global',
            desc: 'Fica acessível em todos os sites que você autorizou.',
          },
        ],
        colorLabel: 'Cor da nota',
        noteTitle: 'Pauta de revisão técnica',
        checklistItems: [
          'Conferir requisitos da seção de privacidade',
          'Testar atalho do painel lateral',
          'Definir lembrete para revisão final',
        ],
        addHint: 'Clique nos itens para testar o checklist ou alterne o escopo acima.',
      },
      panelTab: {
        searchPlaceholder: 'Filtrar notas por título ou tag...',
        allFilter: 'Todas',
        categories: ['Trabalho', 'Estudos', 'Referências'],
        sampleNotes: [
          {
            id: 'n1',
            title: 'Resumo da documentação da API',
            excerpt: 'Endpoints principais e exemplos de resposta para consulta rápida.',
            category: 'Trabalho',
            tag: '#api',
            scope: 'Site',
          },
          {
            id: 'n2',
            title: 'Leitura complementar — Acessibilidade',
            excerpt: 'Checklist de contraste WCAG AA e navegação por teclado.',
            category: 'Estudos',
            tag: '#a11y',
            scope: 'Página',
          },
          {
            id: 'n3',
            title: 'Checklist diário de encerramento',
            excerpt: 'Revisar pendências abertas e exportar backup semanal.',
            category: 'Referências',
            tag: '#rotina',
            scope: 'Global',
          },
        ],
        emptyFilter: 'Nenhuma nota de demonstração corresponde ao filtro informado.',
      },
      remindersTab: {
        notificationApp: 'Notificação do navegador · WebMemory',
        notificationTitle: 'Lembrete: Conferir revisão da página',
        notificationBody: 'Agendado para hoje às 16:30 em docs.exemplo.org.',
        dashboardTitle: 'Painel geral de gerenciamento',
        upcomingTitle: 'Lembretes agendados localmente',
        items: [
          {title: 'Conferir revisão da página', site: 'docs.exemplo.org', when: 'Hoje, 16:30'},
          {title: 'Responder comentários do artigo', site: 'blog.exemplo.org', when: 'Amanhã, 09:00'},
          {title: 'Exportar backup mensal em JSON', site: 'Global', when: 'Sexta, 18:00'},
        ],
      },
      dataTab: {
        historyTitle: 'Histórico de versões',
        historyLimit: 'Até 20 versões por nota (limite compartilhado de 1,5 MB)',
        versions: [
          {
            id: 'v3',
            timestamp: 'Hoje, 14:22',
            summary: 'Versão atual',
            preview: 'Checklist atualizado com 3 tarefas e revisão de links.',
          },
          {
            id: 'v2',
            timestamp: 'Hoje, 11:05',
            summary: 'Alteração anterior',
            preview: 'Checklist com 2 tarefas iniciais para validação.',
          },
          {
            id: 'v1',
            timestamp: 'Ontem, 17:40',
            summary: 'Criação da nota',
            preview: 'Rascunho inicial de anotações da página.',
          },
        ],
        restoreButton: 'Restaurar versão',
        restoredMessage: 'Versão selecionada aplicada na demonstração.',
        trashTitle: 'Lixeira local',
        trashItemTitle: 'Anotações antigas de reunião',
        trashRecoverButton: 'Recuperar nota',
        trashRecoveredMessage: 'Nota recuperada para a lista ativa (demonstração).',
        backupTitle: 'Backup em JSON',
        backupDesc: 'Exporte ou importe suas notas localmente em formato JSON (arquivo não criptografado).',
      },
    },
    featuresList: {
      kicker: 'Funcionalidades da versão 0.3.5',
      title: 'Tudo o que está disponível hoje no WebMemory.',
      subtitle:
        'Apenas recursos realmente implementados na versão 0.3.5 — organizados para manter foco, clareza e controle local.',
      items: [
        {
          number: '01',
          title: 'Notas flutuantes personalizáveis',
          description: 'Posicione notas diretamente sobre a página e escolha cores e aparência.',
        },
        {
          number: '02',
          title: 'Notas específicas de página',
          description: 'Vincule uma anotação a uma URL exata para encontrá-la ao retornar.',
        },
        {
          number: '03',
          title: 'Notas por site',
          description: 'Mantenha informações disponíveis em todas as páginas do mesmo domínio.',
        },
        {
          number: '04',
          title: 'Notas globais em sites autorizados',
          description: 'Acesse anotações de uso geral em qualquer site autorizado por você.',
        },
        {
          number: '05',
          title: 'Checklists interativos',
          description: 'Acompanhe etapas e tarefas diretamente dentro de cada nota.',
        },
        {
          number: '06',
          title: 'Lembretes com notificações do navegador',
          description: 'Programe avisos locais exibidos pelo navegador enquanto ele estiver aberto.',
        },
        {
          number: '07',
          title: 'Painel lateral',
          description: 'Consulte e edite notas da página atual sem cobrir o conteúdo do site.',
        },
        {
          number: '08',
          title: 'Painel geral de gerenciamento',
          description: 'Visualize, organize e gerencie todas as suas anotações em um só lugar.',
        },
        {
          number: '09',
          title: 'Categorias e tags',
          description: 'Estruture suas notas por assunto, projeto ou contexto de uso.',
        },
        {
          number: '10',
          title: 'Pesquisa e filtros',
          description: 'Encontre anotações rapidamente por texto, escopo, categoria ou tag.',
        },
        {
          number: '11',
          title: 'Histórico de versões',
          description: 'Consulte e restaure alterações anteriores (até 20 versões por nota).',
        },
        {
          number: '12',
          title: 'Lixeira e recuperação de notas',
          description: 'Recupere anotações excluídas antes da remoção definitiva.',
        },
        {
          number: '13',
          title: 'Importação e exportação de backups JSON',
          description: 'Salve cópias locais das suas notas e restaure quando precisar.',
        },
        {
          number: '14',
          title: 'Tema claro e escuro',
          description: 'Alterne entre o tema claro padrão e o tema escuro com acabamento fosco.',
        },
        {
          number: '15',
          title: 'Tutorial e central de ajuda',
          description: 'Orientações integradas para começar a usar a extensão com segurança.',
        },
      ],
    },
    privacy: {
      kicker: 'Privacidade nesta versão',
      title: 'Seus dados permanecem no seu navegador.',
      subtitle:
        'Transparência direta sobre como a versão 0.3.5 armazena e trata suas anotações.',
      points: [
        {
          title: 'Armazenamento local no navegador',
          description: 'Todas as notas, checklists e preferências ficam salvas localmente no perfil do navegador.',
        },
        {
          title: 'Sem cadastro obrigatório',
          description: 'Você usa a extensão imediatamente, sem precisar criar conta ou informar e-mail.',
        },
        {
          title: 'Sem publicidade',
          description: 'Não há anúncios, banners promocionais ou rastreadores comerciais.',
        },
        {
          title: 'Sem telemetria automática',
          description: 'O WebMemory não envia dados de uso nem conteúdo das notas para servidores externos.',
        },
        {
          title: 'Acesso a sites mediante autorização',
          description: 'Você decide em quais sites a extensão pode exibir notas, podendo revogar quando quiser.',
        },
        {
          title: 'Backups sob seu controle',
          description: 'É possível exportar e importar backups em JSON localmente. Atenção: os arquivos exportados não são criptografados.',
        },
      ],
      policyLinkLabel: 'Ler Política de Privacidade completa',
    },
    earlyAccess: {
      kicker: 'Acesso antecipado',
      title: 'Construído passo a passo com feedback real.',
      paragraphs: [
        'O WebMemory está atualmente na fase Early Access (versão 0.3.5), com todas as funcionalidades atuais disponíveis gratuitamente.',
        'Os relatos de uso, sugestões e correções compartilhados pelos usuários ajudam diretamente a definir as próximas melhorias do produto.',
        'Na versão atual (0.3.5), a interface da extensão está disponível em português do Brasil.',
      ],
      supportCta: 'Enviar feedback ou relatar problema',
      changelogCta: 'Ver histórico de versões',
    },
    faq: {
      kicker: 'Perguntas frequentes',
      title: 'Dúvidas comuns sobre o WebMemory.',
      items: [
        {
          id: 'free',
          question: 'O WebMemory é gratuito?',
          answer:
            'Sim. Na versão atual de Acesso Antecipado (0.3.5), todas as funcionalidades disponíveis são gratuitas e podem ser usadas sem cadastro.',
        },
        {
          id: 'storage',
          question: 'Onde minhas notas ficam armazenadas?',
          answer:
            'Suas notas, checklists, lembretes, histórico e preferências ficam armazenados localmente no perfil do seu navegador, utilizando a API de armazenamento local da extensão. Não há servidor próprio nem sincronização em nuvem nesta versão.',
        },
        {
          id: 'persist',
          question: 'Minhas notas continuam salvas após fechar o navegador?',
          answer:
            'Sim. Os dados gravados no armazenamento local do navegador permanecem salvos mesmo depois de fechar as abas ou reiniciar o computador, desde que você não limpe os dados da extensão nem a desinstale.',
        },
        {
          id: 'scopes',
          question: 'Qual é a diferença entre notas de página, site e globais?',
          answer:
            'Notas de página aparecem apenas no endereço (URL) exato em que foram criadas. Notas de site aparecem em qualquer página dentro do mesmo domínio autorizado. Notas globais ficam visíveis em todos os sites que você autorizou para a extensão.',
        },
        {
          id: 'backup',
          question: 'Como faço backup das minhas anotações?',
          answer:
            'No painel geral do WebMemory, utilize a opção de exportação para gerar um arquivo JSON com suas anotações e configurações. Você pode guardar esse arquivo no local de sua preferência e importá-lo novamente quando precisar. Lembre-se de que o arquivo JSON exportado não é criptografado.',
        },
        {
          id: 'uninstall',
          question: 'O que acontece se eu desinstalar a extensão?',
          answer:
            'Ao desinstalar a extensão, o navegador remove os dados armazenados localmente pelo WebMemory. Para não perder suas informações, exporte um backup em JSON antes de desinstalar ou trocar de perfil.',
        },
        {
          id: 'reminders-closed',
          question: 'Os lembretes funcionam com o navegador fechado?',
          answer:
            'Não. Os lembretes dependem dos alarmes e notificações locais do navegador. Quando o navegador estiver fechado no horário programado, a notificação não será disparada até que o navegador seja aberto novamente.',
        },
        {
          id: 'report',
          question: 'Como reportar um problema?',
          answer:
            'Acesse a página de Suporte da EN Labs para montar um relato estruturado com versão, navegador e passos de reprodução. Você pode copiar o texto ou baixar um arquivo TXT para encaminhar pelo canal oficial disponível.',
        },
        {
          id: 'compatible-sites',
          question: 'Quais sites são compatíveis?',
          answer:
            'O WebMemory funciona na maioria dos sites HTTP e HTTPS autorizados pelo usuário. Por restrições de segurança dos próprios navegadores, extensões não podem exibir notas flutuantes em páginas internas do navegador (como chrome://, configurações ou a própria Chrome Web Store) nem em arquivos locais sem permissão específica.',
        },
      ],
    },
  },
  docs: {
    breadcrumb: 'Ajuda e Documentação',
    title: 'Documentação do WebMemory',
    subtitle:
      'Guias objetivos para instalar, configurar e aproveitar todos os recursos disponíveis na versão 0.3.5.',
    searchPlaceholder: 'Buscar tópico na documentação...',
    allCategories: 'Todos os tópicos',
    categories: [
      {id: 'start', label: 'Primeiros passos'},
      {id: 'notes', label: 'Notas, checklists e lembretes'},
      {id: 'organization', label: 'Painéis e organização'},
      {id: 'data', label: 'Histórico, lixeira e backups'},
      {id: 'troubleshooting', label: 'Aparência e solução de problemas'},
    ],
    emptyTitle: 'Nenhum tópico encontrado',
    emptyDescription: 'Tente buscar por outro termo ou limpe o filtro para ver todos os guias.',
    clearSearch: 'Limpar busca',
    needMoreHelpTitle: 'Não encontrou o que procurava?',
    needMoreHelpDesc:
      'Prepare um relato detalhado na central de suporte ou consulte o histórico de atualizações do produto.',
    needMoreHelpCta: 'Ir para a central de suporte',
    topics: [
      {
        id: 'instalacao',
        category: 'start',
        title: 'Instalação da extensão',
        summary: 'Como obter e ativar o WebMemory em navegadores compatíveis com a Chrome Web Store.',
        paragraphs: [
          'O WebMemory está disponível gratuitamente na Chrome Web Store para Google Chrome e navegadores compatíveis.',
        ],
        steps: [
          'Acesse a página oficial do WebMemory na Chrome Web Store.',
          'Clique em "Usar no Chrome" (ou botão equivalente do seu navegador).',
          'Revise as permissões solicitadas e confirme a instalação.',
          'Após instalar, siga o novo tutorial visual de cinco etapas. Você pode voltar, avançar ou pular e reabri-lo em Ajuda e feedback.',
        ],
        note: 'A versão 0.3.5 está publicada em acesso antecipado. A interface está em português do Brasil.',
      },
      {
        id: 'fixar-icone',
        category: 'start',
        title: 'Como fixar o ícone no navegador',
        summary: 'Mantenha o botão do WebMemory sempre visível na barra de ferramentas.',
        paragraphs: [
          'Fixar o ícone facilita abrir o menu da extensão, criar notas rapidamente e acessar o painel lateral com um único clique.',
        ],
        steps: [
          'Clique no ícone de extensões (peça de quebra-cabeça) no canto superior direito do navegador.',
          'Localize "WebMemory" na lista de extensões instaladas.',
          'Clique no ícone de alfinete ao lado do nome para fixá-lo na barra.',
        ],
      },
      {
        id: 'autorizar-site',
        category: 'start',
        title: 'Como autorizar um site',
        summary: 'Controle exatamente em quais domínios o WebMemory pode exibir notas flutuantes.',
        paragraphs: [
          'Por privacidade, o WebMemory utiliza permissões opcionais para sites HTTP e HTTPS. Isso significa que a extensão só interage com os domínios autorizados por você.',
        ],
        steps: [
          'Abra o site onde deseja utilizar notas flutuantes.',
          'Clique no ícone do WebMemory na barra do navegador.',
          'Selecione a opção para autorizar o site atual e confirme a solicitação do navegador.',
        ],
        note: 'Você pode revogar o acesso a qualquer site nas configurações de extensões do navegador quando desejar.',
      },
      {
        id: 'primeira-anotacao',
        category: 'notes',
        title: 'Criar a primeira anotação',
        summary: 'Adicione sua primeira nota diretamente sobre a página aberta.',
        paragraphs: [
          'Com o site autorizado, você pode criar notas pelo menu da extensão, pelo painel lateral ou selecionando um texto na página e usando o menu de contexto (botão direito).',
        ],
        steps: [
          'Clique no ícone do WebMemory ou abra o painel lateral.',
          'Clique em "Nova nota".',
          'Informe um título opcional, escreva seu texto e escolha a cor desejada.',
          'Arraste a nota pela barra superior para posicioná-la no ponto mais confortável da tela.',
        ],
      },
      {
        id: 'escopos',
        category: 'notes',
        title: 'Diferenças entre Página, Site e Global',
        summary: 'Entenda onde cada tipo de nota é exibido durante sua navegação.',
        paragraphs: [
          'Nota de Página: fica associada à URL específica em que foi criada. Ideal para anotações sobre um artigo, documento ou tarefa pontual.',
          'Nota de Site: aparece em todas as páginas pertencentes ao mesmo domínio autorizado. Útil para referências recorrentes de um sistema, portal ou ferramenta web.',
          'Nota Global: fica disponível em todos os sites que você autorizou para o WebMemory. Indicada para listas rápidas, lembretes do dia ou informações que acompanham sua rotina.',
        ],
      },
      {
        id: 'checklists',
        category: 'notes',
        title: 'Criar checklists',
        summary: 'Transforme anotações em listas de tarefas interativas diretamente na página.',
        paragraphs: [
          'Cada nota pode conter itens de checklist com marcação de conclusão. O estado de cada tarefa é salvo automaticamente no armazenamento local do navegador.',
        ],
        steps: [
          'Crie uma nova nota ou edite uma anotação existente.',
          'Adicione itens de checklist e pressione Enter para inserir a próxima tarefa.',
          'Marque ou desmarque as caixas de seleção conforme avançar nas etapas.',
        ],
      },
      {
        id: 'lembretes',
        category: 'notes',
        title: 'Configurar lembretes',
        summary: 'Receba notificações locais do navegador no horário definido.',
        paragraphs: [
          'Os lembretes do WebMemory utilizam as APIs locais de alarmes e notificações do navegador, sem depender de servidores externos.',
        ],
        steps: [
          'Abra a nota desejada e acesse a opção de lembrete.',
          'Defina a data e o horário do aviso.',
          'Salve o lembrete. No horário configurado, o navegador exibirá uma notificação local.',
        ],
        note: 'Lembretes dependem do navegador estar aberto e das notificações do sistema permitidas. Lembretes recorrentes não estão disponíveis na versão 0.3.5.',
      },
      {
        id: 'painel-lateral',
        category: 'organization',
        title: 'Utilizar o painel lateral',
        summary: 'Visualize e edite suas anotações ao lado da página sem sobrepor o conteúdo.',
        paragraphs: [
          'O painel lateral utiliza o recurso nativo Side Panel do navegador. Ele exibe as notas relacionadas à página e ao site atual em uma coluna lateral dedicada, facilitando a leitura paralela.',
        ],
        steps: [
          'Clique no ícone do WebMemory e selecione a opção para abrir o painel lateral.',
          'Alterne entre as notas da página, do site ou globais.',
          'Crie, filtre ou edite anotações enquanto continua navegando normalmente.',
        ],
      },
      {
        id: 'painel-geral',
        category: 'organization',
        title: 'Utilizar o painel geral',
        summary: 'Gerencie todas as suas notas, filtros, lixeira e backups em uma visão completa.',
        paragraphs: [
          'O painel geral centraliza todo o seu acervo local de anotações em uma aba dedicada. Nele você encontra pesquisa completa, gerenciamento de categorias, acesso à lixeira, histórico e ferramentas de backup.',
        ],
      },
      {
        id: 'categorias-tags',
        category: 'organization',
        title: 'Organizar categorias e tags',
        summary: 'Agrupe anotações por projeto, assunto ou prioridade para localizá-las rapidamente.',
        paragraphs: [
          'Categorias ajudam a separar grandes áreas da sua rotina (como Trabalho, Estudos ou Pessoal), enquanto tags permitem marcações transversais que facilitam buscas combinadas.',
        ],
        steps: [
          'Ao criar ou editar uma nota, atribua uma categoria e adicione tags relevantes.',
          'No painel lateral ou no painel geral, utilize a barra de pesquisa e os filtros para restringir a visualização.',
        ],
      },
      {
        id: 'historico-versoes',
        category: 'data',
        title: 'Restaurar versões anteriores',
        summary: 'Recupere conteúdos editados anteriormente a partir do histórico local da nota.',
        paragraphs: [
          'O WebMemory registra alterações relevantes das suas notas para proteger contra edições acidentais. O histórico mantém até 20 versões por anotação, respeitando o limite compartilhado de 1,5 MB no armazenamento local.',
        ],
        steps: [
          'Abra a nota no painel geral ou no editor.',
          'Acesse o histórico de versões da anotação.',
          'Compare as revisões registradas e escolha a versão que deseja restaurar.',
        ],
      },
      {
        id: 'recuperar-excluidas',
        category: 'data',
        title: 'Recuperar notas excluídas',
        summary: 'Notas removidas vão primeiro para a lixeira local antes da exclusão definitiva.',
        paragraphs: [
          'Quando você exclui uma anotação, ela é movida para a Lixeira, permitindo recuperação caso tenha sido removida por engano.',
        ],
        steps: [
          'Abra o painel geral do WebMemory e acesse a seção Lixeira.',
          'Localize a nota desejada.',
          'Clique em restaurar para devolvê-la à lista ativa ou em excluir permanentemente para removê-la de vez.',
        ],
      },
      {
        id: 'backups-json',
        category: 'data',
        title: 'Exportar e importar backups',
        summary: 'Mantenha cópias de segurança das suas anotações em formato JSON.',
        paragraphs: [
          'Como a versão 0.3.5 armazena dados apenas localmente no navegador, realizar backups periódicos é a melhor forma de proteger suas anotações antes de formatar o computador, trocar de perfil ou reinstalar a extensão.',
        ],
        steps: [
          'Abra o painel geral e acesse a área de Backup.',
          'Clique em Exportar para salvar o arquivo JSON no local de sua escolha.',
          'Para restaurar em outro momento, selecione Importar e indique um arquivo JSON válido gerado pelo WebMemory.',
        ],
        note: 'Os arquivos JSON exportados não são criptografados. Armazene-os em um local seguro, especialmente se suas notas contiverem informações sensíveis.',
      },
      {
        id: 'aparencia',
        category: 'troubleshooting',
        title: 'Alterar a aparência',
        summary: 'Personalize o tema da extensão e as cores das notas flutuantes.',
        paragraphs: [
          'A partir da versão 0.3.3, o tema claro é o padrão da extensão, com opção de alternar para o tema escuro com acabamento fosco. Você também pode escolher cores individuais para diferenciar visualmente suas notas na tela.',
        ],
      },
      {
        id: 'problemas-comuns',
        category: 'troubleshooting',
        title: 'Resolver problemas comuns',
        summary: 'Verificações rápidas quando notas ou lembretes não se comportam como esperado.',
        paragraphs: [
          'A nota não aparece em um site: verifique se o domínio foi autorizado nas permissões do WebMemory e recarregue a página. Lembre-se de que páginas internas do navegador (como chrome:// e a Chrome Web Store) bloqueiam extensões por padrão.',
          'Lembrete não disparou: confirme se o navegador estava aberto no horário agendado e se as notificações do navegador estão permitidas nas configurações do sistema operacional.',
          'Erro ao importar backup: certifique-se de selecionar um arquivo .json válido exportado anteriormente pelo WebMemory.',
        ],
      },
    ],
  },
  support: {
    breadcrumb: 'Suporte',
    title: 'Central de Suporte',
    subtitle:
      'Consulte a documentação ou prepare um relato organizado de problema ou sugestão de melhoria.',
    quickOptionsTitle: 'Como podemos ajudar?',
    options: {
      bugTitle: 'Relatar um problema',
      bugDesc: 'Descreva um comportamento inesperado com passos de reprodução.',
      featureTitle: 'Sugerir uma funcionalidade',
      featureDesc: 'Compartilhe ideias de melhoria para futuras versões.',
      docsTitle: 'Consultar documentação',
      docsDesc: 'Veja guias passo a passo sobre todos os recursos do WebMemory.',
      faqTitle: 'Perguntas frequentes',
      faqDesc: 'Respostas diretas sobre armazenamento, backups e compatibilidade.',
      cwsTitle: 'Suporte da Chrome Web Store',
      cwsDescAvailable: 'Acesse a aba oficial de suporte na Chrome Web Store.',
      cwsDescDraft: 'Disponível assim que a listagem do WebMemory for publicada na loja.',
    },
    form: {
      sectionTitle: 'Preparar relato de suporte',
      sectionSubtitle:
        'Preencha os campos abaixo para gerar um relato claro e estruturado localmente no seu navegador.',
      privacyWarningTitle: 'Proteja suas informações',
      privacyWarningBody:
        'Não insira senhas, dados pessoais sensíveis, tokens de acesso ou informações confidenciais no relato.',
      noAutoCollectNote:
        'Nenhum dado do seu navegador é coletado automaticamente e este formulário não envia informações para servidores de terceiros. Você escolhe copiar o texto, baixar um arquivo TXT ou abrir o canal oficial quando disponível.',
      productLabel: 'Produto',
      versionLabel: 'Versão do produto',
      browserLabel: 'Navegador',
      browserPlaceholder: 'Selecione o navegador utilizado',
      browsers: ['Google Chrome', 'Microsoft Edge', 'Brave', 'Opera', 'Vivaldi', 'Outro navegador Chromium'],
      typeLabel: 'Tipo de solicitação',
      types: {
        bug: 'Relatar um problema',
        feature: 'Sugerir uma funcionalidade',
        question: 'Dúvida sobre uso',
        other: 'Outro assunto',
      },
      titleLabel: 'Título do relato',
      titlePlaceholder: 'Ex.: Nota flutuante não reposiciona após redimensionar janela',
      descriptionLabel: 'Descrição detalhada',
      descriptionPlaceholder:
        'Explique o que aconteceu ou descreva sua sugestão com clareza.',
      stepsLabel: 'Passos para reproduzir o problema',
      stepsPlaceholder: '1. Abrir o site autorizado...\n2. Criar uma nota...\n3. Resultado observado...',
      stepsOptional: 'opcional para sugestões',
      previewTitle: 'Prévia do relato estruturado',
      copyButton: 'Copiar relato',
      copiedButton: 'Relato copiado',
      downloadButton: 'Baixar arquivo .txt',
      downloadedMessage: 'Arquivo .txt gerado e baixado localmente.',
      officialChannelButton: 'Abrir canal oficial de suporte',
      officialChannelPending:
        'Se o canal de suporte estiver indisponível, copie o relato ou salve o arquivo .txt.',
      validationTitleRequired: 'Informe um título para o relato antes de copiar ou baixar.',
      validationDescRequired: 'Preencha a descrição antes de copiar ou baixar.',
      validationBrowserRequired: 'Selecione o navegador utilizado.',
      resetButton: 'Limpar campos',
    },
  },
  changelog: {
    breadcrumb: 'Changelog',
    title: 'Histórico de Atualizações — WebMemory',
    subtitle:
      'Registro cronológico das versões já implementadas do WebMemory. Apenas entregas reais são listadas nesta linha do tempo.',
    scopeNote: 'Versão atual: 0.3.5 (Early Access). Interface da extensão disponível em português do Brasil.',
    entries: [
      {
        version: 'v0.3.5',
        title: 'First Experience',
        tag: "Versão mais recente",
        summary: "Tutorial visual de primeiro acesso, com cinco etapas e suporte separado.",
        highlights: ["Guia visual para fixar a extensão, autorizar um site e criar a primeira nota.", "Capturas reais com destaques, navegação entre etapas e opção de pular.", "Central de ajuda independente, com acesso ao tutorial e canais oficiais.", "Sem novas permissões ou mudanças no armazenamento das notas."],
      },
      {
        version: 'v0.3.4',
        title: 'Early Access',
        summary:
          'Central de ajuda, tutorial inicial, política de privacidade, feedback e preparação para publicação.',
        highlights: [
          'Central de ajuda integrada e tutorial inicial para primeiros passos.',
          'Política de privacidade revisada para os requisitos da Chrome Web Store.',
          'Fluxo de feedback preparado localmente e ajustes finais de publicação.',
        ],
      },
      {
        version: 'v0.3.3',
        title: 'Refinamento visual',
        summary: 'Tema claro como padrão e tema escuro com acabamento fosco.',
        highlights: [
          'Definição do tema claro como aparência padrão da extensão.',
          'Acabamento fosco no tema escuro com maior equilíbrio visual e legibilidade.',
        ],
      },
      {
        version: 'v0.3.2',
        title: 'Branding e SEO',
        summary: 'Identidade comercial, novo slogan e metadados em três idiomas.',
        highlights: [
          'Consolidação da identidade comercial WebMemory – Notas em Sites, Lembretes e Checklists.',
          'Novo slogan e preparação de metadados descritivos em três idiomas.',
        ],
      },
      {
        version: 'v0.3.1',
        title: 'Dark Premium',
        summary: 'Melhorias de contraste e refinamento visual.',
        highlights: [
          'Ajustes de contraste tipográfico e separação entre superfícies no modo escuro.',
          'Polimento visual em controles e estados interativos.',
        ],
      },
      {
        version: 'v0.3.0',
        title: 'Confiabilidade',
        summary: 'Lembretes, histórico de versões, lixeira e backups aprimorados.',
        highlights: [
          'Lembretes locais integrados às notificações do navegador.',
          'Histórico de até 20 versões por anotação e lixeira para recuperação de notas.',
          'Importação e exportação de backups em JSON aprimoradas.',
        ],
      },
      {
        version: 'v0.2.7',
        title: 'Premium UI',
        summary: 'Cards refinados, temas, ícones, microanimações e estados vazios.',
        highlights: [
          'Nova hierarquia visual nos cards e ícones mais consistentes.',
          'Microanimações sutis e estados vazios orientativos.',
        ],
      },
      {
        version: 'v0.2',
        title: 'Produtividade',
        summary: 'Painel lateral, painel geral, checklists, categorias e organização.',
        highlights: [
          'Introdução do painel lateral (Side Panel) e do painel geral de gerenciamento.',
          'Suporte a checklists interativos, categorias, tags, pesquisa e filtros.',
        ],
      },
      {
        version: 'v0.1',
        title: 'Fundação',
        summary: 'Notas flutuantes e armazenamento local.',
        highlights: [
          'Primeira implementação das notas flutuantes em páginas web.',
          'Persistência integral no armazenamento local do navegador.',
        ],
      },
    ],
  },
  privacy: {
    breadcrumb: 'Política de Privacidade',
    title: 'Política de Privacidade — WebMemory',
    tocTitle: 'Nesta página',
    metaLabels: {
      product: 'Produto',
      publisher: 'Editor',
      version: 'Versão aplicável',
      responsible: 'Responsável',
      contact: 'Contato',
      lastUpdated: 'Última atualização',
    },
    sections: [
      {
        id: 'introducao',
        number: '1',
        title: 'Introdução',
        paragraphs: [
          'O WebMemory é uma extensão de produtividade desenvolvida pela EN Labs, destinada à criação, organização, exibição e recuperação de notas, checklists e lembretes associados ao contexto de páginas e sites.',
        ],
      },
      {
        id: 'informacoes-tratadas',
        number: '2',
        title: 'Informações tratadas',
        paragraphs: [
          'A extensão armazena localmente:',
        ],
        bullets: [
          'Textos e títulos de anotações.',
          'Textos selecionados voluntariamente pelo usuário.',
          'Endereços e títulos das páginas utilizadas como referência.',
          'Checklists e estados das tarefas.',
          'Categorias e tags.',
          'Preferências de aparência.',
          'Cores e posições das anotações.',
          'Lembretes.',
          'Histórico de versões.',
          'Anotações mantidas na lixeira.',
        ],
      },
      {
        id: 'finalidade',
        number: '3',
        title: 'Finalidade do tratamento',
        paragraphs: [
          'Os textos inseridos voluntariamente pelo usuário podem conter informações pessoais. A extensão não mantém um registro geral do histórico de navegação nem monitora continuamente as atividades do usuário para fins analíticos ou publicitários.',
          'As informações são utilizadas exclusivamente para oferecer as funcionalidades de produtividade da extensão, incluindo criação, organização, exibição, edição, recuperação e agendamento de anotações e tarefas.',
        ],
      },
      {
        id: 'armazenamento',
        number: '4',
        title: 'Armazenamento',
        paragraphs: [
          'As informações permanecem no armazenamento local do perfil do navegador.',
          'As versões 0.3.4 e 0.3.5 não possuem servidor próprio de armazenamento de notas, sincronização em nuvem, cadastro obrigatório ou transmissão automática do conteúdo das anotações.',
          'A extensão não fornece criptografia própria dos dados armazenados.',
        ],
      },
      {
        id: 'permissoes',
        number: '5',
        title: 'Permissões',
        paragraphs: [
          'A extensão utiliza as seguintes permissões:',
        ],
        permissions: [
          {name: 'storage', description: 'Armazenamento local de dados e preferências.'},
          {name: 'activeTab', description: 'Identificação da página ativa durante a interação do usuário.'},
          {name: 'scripting', description: 'Inserção e atualização das notas flutuantes.'},
          {name: 'sidePanel', description: 'Disponibilização do painel lateral.'},
          {name: 'contextMenus', description: 'Criação voluntária de notas a partir de textos selecionados.'},
          {name: 'alarms', description: 'Verificação dos horários dos lembretes.'},
          {name: 'notifications', description: 'Exibição de notificações locais.'},
          {
            name: 'Permissões opcionais HTTP e HTTPS',
            description: 'Exibição de notas nos sites autorizados pelo usuário. O acesso aos sites pode ser revogado pelo usuário.',
          },
        ],
      },
      {
        id: 'compartilhamento',
        number: '6',
        title: 'Compartilhamento de informações',
        paragraphs: [
          'A EN Labs não vende dados dos usuários nem transmite automaticamente o conteúdo das anotações a terceiros.',
          'Quando o usuário exporta um backup, ele escolhe onde armazenar o arquivo.',
          'Ao utilizar o suporte ou avaliações da Chrome Web Store, o usuário passa a utilizar serviços externos do Google, sujeitos às respectivas políticas de privacidade.',
          'O feedback é preparado localmente e compartilhado apenas por iniciativa do usuário.',
        ],
      },
      {
        id: 'retencao-exclusao',
        number: '7',
        title: 'Retenção e exclusão',
        paragraphs: [
          'As informações permanecem armazenadas localmente até sua exclusão definitiva, remoção do armazenamento ou desinstalação da extensão.',
          'As notas excluídas podem permanecer na lixeira até serem restauradas ou removidas definitivamente.',
          'O histórico é limitado a até 20 versões por anotação, sujeito ao limite compartilhado de 1,5 MB.',
          'Os backups exportados em JSON não são criptografados. A exclusão de informações da extensão não remove arquivos exportados anteriormente.',
        ],
      },
      {
        id: 'direitos-controle',
        number: '8',
        title: 'Direitos e controle do usuário',
        paragraphs: [
          'Os usuários podem acessar, editar, excluir, recuperar, exportar e importar suas informações, respeitando as limitações técnicas do produto.',
          'Solicitações relacionadas à privacidade e aos direitos aplicáveis poderão ser encaminhadas ao responsável pelo tratamento através do endereço de contato informado nesta política.',
        ],
      },
      {
        id: 'uso-limitado',
        number: '9',
        title: 'Uso limitado',
        paragraphs: [
          'O uso de informações recebidas das APIs do Google pelo WebMemory adere à Política de Dados do Usuário da Chrome Web Store, incluindo os requisitos de uso limitado.',
        ],
      },
      {
        id: 'alteracoes',
        number: '10',
        title: 'Alterações nesta política',
        paragraphs: [
          'Esta política poderá ser atualizada conforme a evolução das funcionalidades do produto. Alterações relevantes serão comunicadas por meio dos canais oficiais e atualizações aplicáveis.',
        ],
      },
      {
        id: 'contato',
        number: '11',
        title: 'Contato',
        paragraphs: [
          'Em caso de dúvidas ou solicitações sobre esta Política de Privacidade, utilize os dados oficiais de contato indicados abaixo.',
        ],
      },
    ],
  },
};
