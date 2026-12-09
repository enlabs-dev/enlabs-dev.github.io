# EN Labs — Site Institucional

Site institucional estático da **EN Labs**, estúdio independente de desenvolvimento de extensões para navegadores, softwares e ferramentas digitais de produtividade, incluindo a landing page, documentação, changelog e política de privacidade oficial do **WebMemory (v0.3.5)**.

## Características técnicas

- **100% estático** — sem banco de dados, sem backend, sem Firebase, sem APIs pagas, sem telemetria e sem cookies de rastreamento.
- **Exportação multi-página real (MPA + navegação fluida)** — cada rota importante possui seu próprio arquivo HTML estático gerado no build (`dist/`), garantindo acesso direto sem erro 404 ao recarregar no GitHub Pages:
  - `/` (`index.html`)
  - `/webmemory/` (`webmemory/index.html`)
  - `/webmemory/ajuda/` (`webmemory/ajuda/index.html`)
  - `/webmemory/changelog/` (`webmemory/changelog/index.html`)
  - `/webmemory/privacidade/` (`webmemory/privacidade/index.html`, com conteúdo completo em `<noscript>`)
  - `/suporte/` (`suporte/index.html`)
- **Internacionalização completa** — Português do Brasil (padrão), Inglês e Espanhol.
- **Temas Claro (padrão), Escuro (acabamento fosco) e Sistema** com preferência salva localmente em `localStorage`.
- **SEO técnico** — títulos e descrições por página, Open Graph, Twitter Cards, `canonical`, `hreflang`, `robots.txt`, `sitemap.xml`, favicon SVG e dados estruturados `Organization` e `SoftwareApplication`.

---

## Estrutura do projeto

```text
├── index.html                        # Entrada estática: Página inicial
├── webmemory/
│   ├── index.html                    # Entrada estática: WebMemory
│   ├── ajuda/index.html              # Entrada estática: Tutorial e documentação
│   ├── changelog/index.html          # Entrada estática: Histórico de atualizações
│   └── privacidade/index.html        # Entrada estática: Política de privacidade (com noscript)
├── suporte/index.html                # Entrada estática: Central de suporte
├── public/
│   ├── favicon.svg                   # Símbolo geométrico EN Labs
│   ├── robots.txt                    # Diretivas de indexação
│   ├── sitemap.xml                   # Mapa do site com hreflang
│   └── 404.html                      # Página 404 estática para GitHub Pages
├── src/
│   ├── config/site.ts                # Configuração centralizada (marca, produtos, contatos e pendências)
│   ├── i18n/                         # Traduções completas (pt-BR, en, es) e controle de SEO dinâmico
│   ├── lib/                          # Roteador compatível com subdiretórios e gerenciador de tema
│   ├── components/                   # Cabeçalho, rodapé, logotipo SVG, primitives e demos interativas
│   └── pages/                        # Páginas institucionais e do produto WebMemory
└── .github/workflows/deploy.yml      # Publicação automática gratuita no GitHub Pages
```

---

## Instalação local

Pré-requisito: **Node.js 24+** instalado.

```bash
npm install
npm run dev
```

O servidor local será iniciado em `http://localhost:3000/`.

---

## Como gerar o build estático

### 1. Para domínio próprio ou repositório `<usuario>.github.io` (raiz `/`)

```bash
npm run build
```

### 2. Para hospedagem em subdiretório do GitHub Pages (ex.: `https://<usuario>.github.io/en-labs/`)

```bash
VITE_BASE_PATH="/en-labs/" npm run build
```

Os arquivos estáticos finais serão gerados em `dist/`, incluindo os arquivos HTML independentes de cada rota (como `dist/webmemory/privacidade/index.html`).

Para testar o build localmente:

```bash
npm run preview
```

---

## Publicação gratuita no GitHub Pages

1. Crie um repositório no GitHub e envie o projeto para a branch `main`.
2. Acesse **Settings → Pages** no repositório e selecione **Source: GitHub Actions**.
3. Verifique o arquivo `.github/workflows/deploy.yml`:
   - Se for publicar em `https://<usuario>.github.io/<nome-do-repositorio>/`, mantenha `VITE_BASE_PATH: /${{ github.event.repository.name }}/`.
   - Se for usar domínio próprio (CNAME) ou o repositório raiz `<usuario>.github.io`, altere `VITE_BASE_PATH` para `/`.
4. Faça push na branch `main` (ou execute o workflow manualmente na aba **Actions**).
5. Após a publicação, verifique diretamente a URL pública da política de privacidade (ex.: `https://SEU-DOMINIO/webmemory/privacidade/`) e recarregue a página para confirmar que abre sem erro 404 antes de cadastrá-la na Chrome Web Store.

---

## Configuração de produção

O WebMemory v0.3.5 está publicado em acesso antecipado; a configuração atual está descrita abaixo.

1. **Arquivo `src/config/site.ts`**:
   - `siteConfig.domain`: já configurado para `https://enlabs-dev.github.io`.
   - `siteConfig.contact.externalFormUrl` *(opcional)*: informar caso deseje vincular um serviço externo de formulário no futuro.
   - `productsConfig[0].chromeWebStoreUrl`: link oficial já configurado.
   - `productsConfig[0].chromeWebStoreSupportUrl`: link de suporte configurado; confirme o funcionamento na loja.

2. **Domínio nos arquivos estáticos de SEO**:
   - Domínio já atualizado nos arquivos:
     - `index.html`
     - `webmemory/index.html`
     - `webmemory/ajuda/index.html`
     - `webmemory/changelog/index.html`
     - `webmemory/privacidade/index.html`
     - `suporte/index.html`
     - `public/sitemap.xml`
     - `public/robots.txt`

## Publicação inicial — enlabs-dev.github.io

Envie o conteúdo deste ZIP para a raiz do repositório público `enlabs-dev/enlabs-dev.github.io`, incluindo `.github/workflows/deploy.yml`. Em Settings > Pages, escolha GitHub Actions. Depois execute Deploy EN Labs to GitHub Pages na aba Actions, se necessário. O workflow usa Node 24, npm install (o projeto não contém lockfile) e VITE_BASE_PATH=/ . Os links de instalação, suporte e avaliações da loja estão configurados. A compilação não foi validada localmente por indisponibilidade do registro npm. Confira o nome legal já presente no projeto antes de publicar, pois o repositório é público.


## Atualização 0.3.5 — First Experience

Inclui galeria visual de cinco passos na documentação, changelog nos três idiomas e escopo da política de privacidade 0.3.4–0.3.5 (revisão de 09/12/2026). As artes anteriores permanecem identificadas como capturas da v0.3.4. Publicar esta atualização do site quando a v0.3.5 estiver disponível na Chrome Web Store. Nenhuma alteração no workflow, domínio ou permissões da extensão.
