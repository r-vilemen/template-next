export const pt = {
  common: {
    copy: "Copiar",
    copied: "Copiado!",
    copyFailed: "Falhou",
  },
  header: {
    login: "Entrar",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  intro: {
    badge: "v0.1.0 · Next.js 16 · Turbopack",
    title: "Next.js Template",
    dashboard: "Ver dashboard",
    login: "Entrar",
  },
  features: {
    title: "Features",
    subtitle: "Tudo que você precisa para começar.",
    items: [
      {
        title: "Next.js 16",
        description: "Pages e App Router com Turbopack para build e dev rápidos.",
      },
      {
        title: "React 19",
        description: "Server Components, Actions e as APIs mais recentes do React.",
      },
      {
        title: "TypeScript",
        description: "Tipagem estrita habilitada desde o primeiro dia.",
      },
      {
        title: "styled-components",
        description: "Tema centralizado com cores, fontes e breakpoints.",
      },
      {
        title: "PWA (Serwist)",
        description: "Service worker e manifest para uso offline e instalável.",
      },
      {
        title: "Auth.js v5",
        description: "Autenticação pronta com páginas de login e dashboard.",
      },
      {
        title: "Biome",
        description: "Lint, formatação e organização de imports em uma ferramenta.",
      },
      {
        title: "Vitest",
        description: "Testes unitários e de componentes com Testing Library.",
      },
    ],
  },
  howToUse: {
    title: "Como usar",
    subtitle: "Siga estes passos para colocar o template para rodar.",
    previous: "Passo anterior",
    next: "Próximo passo",
    steps: [
      {
        title: "Criar a partir do template",
        description:
          "Use o botão 'Use this template' no GitHub para criar um repositório e clone-o para a sua máquina.",
        command: "git clone https://github.com/r-vilemen/template-next.git meu-projeto",
      },
      {
        title: "Variáveis de ambiente",
        description: "Copie o arquivo de exemplo e gere um secret para o Auth.js.",
        command: "cp .env.example .env.local\nnpx auth secret",
      },
      {
        title: "Instalar dependências",
        description: "Instale todas as dependências do projeto com o npm.",
        command: "npm install",
      },
      {
        title: "Rodar em dev",
        description: "Inicie o servidor de desenvolvimento e acesse http://localhost:3000.",
        command: "npm run dev",
      },
      {
        title: "Remover o layout de exemplo",
        description:
          "O template inclui um layout de demonstração em src/homepage. Para começar do zero, apague a pasta e reverta _app.tsx, index.tsx e GlobalStyles.ts (ou use o botão de remoção no dev mode).",
        command: "rm -rf src/homepage",
      },
    ],
  },
  commands: {
    title: "Comandos rápidos",
    subtitle: "Os comandos essenciais do dia a dia.",
    items: [
      { label: "Instalar dependências", command: "npm install" },
      { label: "Copiar variáveis de ambiente", command: "cp .env.example .env.local" },
      { label: "Gerar secret do Auth.js", command: "npx auth secret" },
      { label: "Rodar em desenvolvimento", command: "npm run dev" },
      { label: "Build de produção", command: "npm run build" },
      { label: "Servidor de produção", command: "npm start" },
      { label: "Lint, formatação e imports", command: "npm run check" },
      { label: "Verificação de tipos", command: "npm run typecheck" },
      { label: "Executar testes", command: "npm test" },
    ],
  },
  metrics: {
    title: "Métricas",
    subtitle: "O que você ganha ao usar o template.",
    items: [
      { label: "Build", value: 2.5, decimals: 1, suffix: "s" },
      { label: "Testes", value: 15, decimals: 0, suffix: "" },
      { label: "Scripts", value: 10, decimals: 0, suffix: "" },
      { label: "Vulnerabilidades", value: 0, decimals: 0, suffix: "" },
    ],
    ctaHeading: "Pronto para começar?",
    login: "Entrar",
    dashboard: "Ver dashboard",
  },
  footer: {
    resources: "Recursos",
    technologies: "Tecnologias",
    login: "Entrar",
    dashboard: "Dashboard",
    github: "GitHub",
    madeWith: "Feito com Next.js",
  },
};

export type Translation = typeof pt;
export type Locale = "pt" | "en";

export const en: Translation = {
  common: {
    copy: "Copy",
    copied: "Copied!",
    copyFailed: "Failed",
  },
  header: {
    login: "Sign in",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  intro: {
    badge: "v0.1.0 · Next.js 16 · Turbopack",
    title: "Next.js Template",
    dashboard: "View dashboard",
    login: "Sign in",
  },
  features: {
    title: "Features",
    subtitle: "Everything you need to get started.",
    items: [
      {
        title: "Next.js 16",
        description: "Pages and App Router with Turbopack for fast dev and build.",
      },
      {
        title: "React 19",
        description: "Server Components, Actions and the latest React APIs.",
      },
      {
        title: "TypeScript",
        description: "Strict typing enabled from day one.",
      },
      {
        title: "styled-components",
        description: "Centralized theme with colors, fonts and breakpoints.",
      },
      {
        title: "PWA (Serwist)",
        description: "Service worker and manifest for offline and installable use.",
      },
      {
        title: "Auth.js v5",
        description: "Ready authentication with login and dashboard pages.",
      },
      {
        title: "Biome",
        description: "Lint, formatting and import organization in one tool.",
      },
      {
        title: "Vitest",
        description: "Unit and component tests with Testing Library.",
      },
    ],
  },
  howToUse: {
    title: "How to use",
    subtitle: "Follow these steps to get the template running.",
    previous: "Previous step",
    next: "Next step",
    steps: [
      {
        title: "Create from template",
        description:
          "Use the 'Use this template' button on GitHub to create a repository and clone it to your machine.",
        command: "git clone https://github.com/r-vilemen/template-next.git my-project",
      },
      {
        title: "Environment variables",
        description: "Copy the example file and generate a secret for Auth.js.",
        command: "cp .env.example .env.local\nnpx auth secret",
      },
      {
        title: "Install dependencies",
        description: "Install all project dependencies with npm.",
        command: "npm install",
      },
      {
        title: "Run in dev",
        description: "Start the dev server and open http://localhost:3000.",
        command: "npm run dev",
      },
      {
        title: "Remove the example layout",
        description:
          "The template ships with a demo layout in src/homepage. To start clean, delete the folder and revert _app.tsx, index.tsx and GlobalStyles.ts (or use the remove button in dev mode).",
        command: "rm -rf src/homepage",
      },
    ],
  },
  commands: {
    title: "Quick commands",
    subtitle: "The essential day-to-day commands.",
    items: [
      { label: "Install dependencies", command: "npm install" },
      { label: "Copy environment variables", command: "cp .env.example .env.local" },
      { label: "Generate Auth.js secret", command: "npx auth secret" },
      { label: "Run in development", command: "npm run dev" },
      { label: "Production build", command: "npm run build" },
      { label: "Production server", command: "npm start" },
      { label: "Lint, format and imports", command: "npm run check" },
      { label: "Type checking", command: "npm run typecheck" },
      { label: "Run tests", command: "npm test" },
    ],
  },
  metrics: {
    title: "Metrics",
    subtitle: "What you get when using the template.",
    items: [
      { label: "Build", value: 2.5, decimals: 1, suffix: "s" },
      { label: "Tests", value: 15, decimals: 0, suffix: "" },
      { label: "Scripts", value: 10, decimals: 0, suffix: "" },
      { label: "Vulnerabilities", value: 0, decimals: 0, suffix: "" },
    ],
    ctaHeading: "Ready to get started?",
    login: "Sign in",
    dashboard: "View dashboard",
  },
  footer: {
    resources: "Resources",
    technologies: "Technologies",
    login: "Sign in",
    dashboard: "Dashboard",
    github: "GitHub",
    madeWith: "Built with Next.js",
  },
};

export const translations: Record<Locale, Translation> = { pt, en };
