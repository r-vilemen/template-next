# Homepage Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir o placeholder `<h1>home page</h1>` por uma homepage dark tech interativa (seções Intro, Features, Como usar, Comandos, Métricas), com i18n leve pt/en, header fixo com scrollspy e footer reescritos, sem adicionar dependências.

**Architecture:** i18n custom (`src/i18n/translations.ts` + `LanguageProvider`), hooks próprios (`useInView`, `useCountUp`, `useCopyCommand`), cinco componentes de seção em `src/components/Home/`, estilos em `src/ui/styles/Pages/home/` (compartilhado + um arquivo por seção), Header/Footer reescritos nos padrões existentes. Todas as strings vêm das traduções; dados (features, passos, comandos, métricas) são arrays de objetos com chaves de tradução.

**Tech Stack:** Next.js 16 (Pages Router, Turbopack), React 19, TypeScript estrito, styled-components 6 (tema em `src/ui/styles/theme.ts`), Vitest 4 + Testing Library, Biome 2.5.

---

## Decisões de implementação (desvios/interpretações da spec)

1. **CTAs são links, não o `Button` base.** O componente base `Button` renderiza `<button>` e o variant `primary` tem fundo preto (invisível no fundo dark). Para navegação (`/dashboard`, `/login`) usamos `styled(Link)` do Next (`Cta`/`CtaGhost` verdes/ghost em `styles.ts`), deixando os componentes base intactos (non-goal da spec).
2. **`useCopyCommand` + `CopyCommandButton` adicionados.** A spec não lista o hook, mas copiar com fallback aparece em duas seções (Como usar e Comandos); um hook + componente único evita duplicação e permite estado de cópia por botão (loops de hooks em `.map` violariam as regras de hooks).
3. **Âncoras do header só aparecem na home.** Header é global (Layout); em `/login`, `/dashboard` e 404 as âncoras `#features` etc. não existiriam. `router.pathname === "/"` controla a exibição e o scrollspy.
4. **"Dispara uma vez" do `useInView`** é implementado com `observer.disconnect()` no primeiro `isIntersecting` (`IntersectionObserver` não tem opção `once` nativa).
5. **Setas ‹ › do "Como usar"** visíveis apenas em telas `< 768px` (spec: "para navegar no mobile").
6. **`prefers-reduced-motion`** tratado globalmente (regra CSS no `GlobalStyles` desligando animações/transitions) e no `useCountUp` (pula direto para o valor final).
7. **Padding-top no `main`** (Layout) para o header fixo não cobrir conteúdo das demais páginas.

## File Structure

**Criar:**
- `src/i18n/translations.ts` — dicionários `pt`/`en`, `type Translation = typeof pt`, `type Locale`, `translations: Record<Locale, Translation>`.
- `src/i18n/LanguageContext.tsx` — `LanguageProvider` + `useLanguage()` (`locale`, `setLocale`, `t`).
- `src/i18n/translations.test.ts` — paridade de chaves pt/en.
- `src/i18n/LanguageContext.test.tsx` — default pt, troca para en, persistência, `html[lang]`.
- `src/hooks/useInView.ts` — reveal único ao entrar em view.
- `src/hooks/useCountUp.ts` — contador animado via rAF (decimais, reduced motion).
- `src/hooks/useCopyCommand.ts` — copiar com clipboard API + fallback `execCommand`, feedback por 2s.
- `src/components/Home/CopyCommandButton.tsx` — botão copiar reutilizável (label Copiar/Copiado!/Falhou).
- `src/components/Home/HomeIntro/index.tsx` — badge + título gradiente + subtítulo + CTAs.
- `src/components/Home/HomeFeatures/index.tsx` + `icons.tsx` — grade 1→2→3 colunas, 8 cards com ícones SVG.
- `src/components/Home/HomeHowToUse/index.tsx` — abas (tablist/tab/tabpanel), 4 passos, teclado, setas mobile.
- `src/components/Home/HomeCommands/index.tsx` — lista de 9 comandos com copiar.
- `src/components/Home/HomeMetrics/index.tsx` — contadores animados + CTA final.
- `src/ui/styles/Pages/home/styles.ts` — estilos compartilhados (Container, Section, SectionTitle, SectionSubtitle, gradientShift, CommandBlock, CommandCode, CopyButton, Cta, CtaGhost).
- `src/ui/styles/Pages/home/intro.ts`, `features.ts`, `howToUse.ts`, `commands.ts`, `metrics.ts` — estilos por seção.
- `src/ui/styles/Components/Layout/styles.ts` — `LayoutMain` com `padding-top: 64px`.
- `src/ui/styles/Components/Header/styles.ts`, `src/ui/styles/Components/Footer/styles.ts` — reescritos.

**Modificar:**
- `src/components/Layout/index.tsx` — usar `LayoutMain`.
- `src/pages/_app.tsx` — adicionar `LanguageProvider`.
- `src/ui/styles/GlobalStyles.ts` — `scroll-behavior: smooth` + regra global de `prefers-reduced-motion`.
- `src/components/Header/index.tsx`, `src/components/Footer/index.tsx` — reescritos.
- `src/pages/index.tsx` — montar as 5 seções mantendo o `SEO`.

**Nota:** nenhum componente base (`src/components/ui/*`) é modificado.

---

## Task 1: Dicionários de tradução (pt/en)

**Files:**
- Create: `src/i18n/translations.ts`
- Test: `src/i18n/translations.test.ts`

- [ ] **Step 1: Write the failing test**

Create `src/i18n/translations.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { en, pt } from "./translations";

const keysOf = (value: object) => Object.keys(value).sort();

describe("translations", () => {
  it("has the same top-level keys in pt and en", () => {
    expect(keysOf(pt)).toEqual(keysOf(en));
  });

  it("has the same nested keys in each section", () => {
    const keys = Object.keys(pt) as Array<keyof typeof pt>;
    for (const key of keys) {
      const ptValue = pt[key];
      const enValue = en[key];
      if (typeof ptValue === "object" && ptValue !== null && !Array.isArray(ptValue)) {
        expect(keysOf(ptValue)).toEqual(keysOf(enValue));
      }
    }
  });

  it("has arrays of the same length", () => {
    expect(pt.features.items.length).toBe(en.features.items.length);
    expect(pt.howToUse.steps.length).toBe(en.howToUse.steps.length);
    expect(pt.commands.items.length).toBe(en.commands.items.length);
    expect(pt.metrics.items.length).toBe(en.metrics.items.length);
  });

  it("has the same keys for each item in the arrays", () => {
    pt.features.items.forEach((item, index) => {
      expect(keysOf(item)).toEqual(keysOf(en.features.items[index]));
    });
    pt.howToUse.steps.forEach((step, index) => {
      expect(keysOf(step)).toEqual(keysOf(en.howToUse.steps[index]));
    });
    pt.commands.items.forEach((item, index) => {
      expect(keysOf(item)).toEqual(keysOf(en.commands.items[index]));
    });
    pt.metrics.items.forEach((item, index) => {
      expect(keysOf(item)).toEqual(keysOf(en.metrics.items[index]));
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot find module `./translations` (arquivo ainda não existe).

- [ ] **Step 3: Create the translations**

Create `src/i18n/translations.ts`:

```ts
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
        command: "git clone https://github.com/seu-usuario/template-next.git meu-projeto",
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
        command: "git clone https://github.com/seu-usuario/template-next.git my-project",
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS — 4 novos testes em `translations.test.ts` verdes (total 19).

- [ ] **Step 5: Commit**

```bash
git add src/i18n/translations.ts src/i18n/translations.test.ts
git commit -m "feat: add pt/en translation dictionaries"
```

---

## Task 2: LanguageProvider e hook useLanguage

**Files:**
- Create: `src/i18n/LanguageContext.tsx`
- Test: `src/i18n/LanguageContext.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/i18n/LanguageContext.test.tsx`:

```tsx
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "./LanguageContext";

const STORAGE_KEY = "next-template:locale";

function Consumer() {
  const { locale, setLocale, t } = useLanguage();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="title">{t("metrics").title}</span>
      <button type="button" onClick={() => setLocale("en")}>
        EN
      </button>
      <button type="button" onClick={() => setLocale("pt")}>
        PT
      </button>
    </div>
  );
}

const renderConsumer = () =>
  render(
    <LanguageProvider>
      <Consumer />
    </LanguageProvider>,
  );

describe("LanguageContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "pt-BR";
  });

  it("defaults to pt and renders pt translations", () => {
    renderConsumer();
    expect(screen.getByTestId("locale")).toHaveTextContent("pt");
    expect(screen.getByTestId("title")).toHaveTextContent("Métricas");
  });

  it("switches to en, persists the locale and updates html lang", () => {
    renderConsumer();
    fireEvent.click(screen.getByText("EN"));
    expect(screen.getByTestId("locale")).toHaveTextContent("en");
    expect(screen.getByTestId("title")).toHaveTextContent("Metrics");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("en");
    expect(document.documentElement.lang).toBe("en");
  });

  it("switches back to pt and restores html lang", () => {
    window.localStorage.setItem(STORAGE_KEY, "en");
    renderConsumer();
    fireEvent.click(screen.getByText("PT"));
    expect(screen.getByTestId("locale")).toHaveTextContent("pt");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("pt");
    expect(document.documentElement.lang).toBe("pt-BR");
  });

  it("reads a stored locale on mount", () => {
    window.localStorage.setItem(STORAGE_KEY, "en");
    renderConsumer();
    expect(screen.getByTestId("locale")).toHaveTextContent("en");
    expect(screen.getByTestId("title")).toHaveTextContent("Metrics");
    expect(document.documentElement.lang).toBe("en");
  });

  it("ignores an invalid stored locale and falls back to pt", () => {
    window.localStorage.setItem(STORAGE_KEY, "fr");
    renderConsumer();
    expect(screen.getByTestId("locale")).toHaveTextContent("pt");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot find module `./LanguageContext`.

- [ ] **Step 3: Create the provider**

Create `src/i18n/LanguageContext.tsx`:

```tsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { translations } from "./translations";
import type { Locale, Translation } from "./translations";

const STORAGE_KEY = "next-template:locale";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: <K extends keyof Translation>(key: K) => Translation[K];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "pt" || stored === "en") {
      setLocaleState(stored);
      document.documentElement.lang = stored === "pt" ? "pt-BR" : "en";
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
  }, []);

  const t = useCallback(
    <K extends keyof Translation>(key: K): Translation[K] => translations[locale][key],
    [locale],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS — 5 novos testes em `LanguageContext.test.tsx` verdes (total 24).

- [ ] **Step 5: Commit**

```bash
git add src/i18n/LanguageContext.tsx src/i18n/LanguageContext.test.tsx
git commit -m "feat: add language provider with locale persistence"
```

---

## Task 3: Hooks compartilhados

**Files:**
- Create: `src/hooks/useInView.ts`
- Create: `src/hooks/useCountUp.ts`
- Create: `src/hooks/useCopyCommand.ts`

(Componentes/home sem testes dedicados por spec; verificação via check + typecheck.)

- [ ] **Step 1: Create `src/hooks/useInView.ts`**

```ts
import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useInView<T extends HTMLElement>(
  { threshold = 0.15, rootMargin = "0px" }: UseInViewOptions = {},
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, inView };
}
```

- [ ] **Step 2: Create `src/hooks/useCountUp.ts`**

```ts
import { useEffect, useState } from "react";

interface UseCountUpOptions {
  duration?: number;
  decimals?: number;
  start?: boolean;
}

export function useCountUp(
  target: number,
  { duration = 1500, decimals = 0, start = true }: UseCountUpOptions = {},
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) {
      return;
    }

    if (
      typeof window === "undefined" ||
      typeof requestAnimationFrame === "undefined" ||
      (typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      setValue(target);
      return;
    }

    let frame = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = target * eased;
      setValue(decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, decimals, start]);

  return value;
}
```

- [ ] **Step 3: Create `src/hooks/useCopyCommand.ts`**

```ts
import { useCallback, useEffect, useRef, useState } from "react";

type CopyStatus = "idle" | "copied" | "failed";

const fallbackCopy = (text: string): boolean => {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  return ok;
};

export function useCopyCommand() {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback((text: string) => {
    const report = (ok: boolean) => {
      setStatus(ok ? "copied" : "failed");
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => setStatus("idle"), 2000);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => report(true))
        .catch(() => report(fallbackCopy(text)));
    } else {
      report(fallbackCopy(text));
    }
  }, []);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  return { status, copy };
}
```

- [ ] **Step 4: Create `src/components/Home/CopyCommandButton.tsx`**

```tsx
import { useCopyCommand } from "@/hooks/useCopyCommand";
import { useLanguage } from "@/i18n/LanguageContext";
import { CommandCopy } from "@/ui/styles/Pages/home/styles";

interface CopyCommandButtonProps {
  command: string;
  label: string;
}

export function CopyCommandButton({ command, label }: CopyCommandButtonProps) {
  const { t } = useLanguage();
  const { status, copy } = useCopyCommand();
  const common = t("common");

  const labelText =
    status === "copied" ? common.copied : status === "failed" ? common.copyFailed : common.copy;

  return (
    <CommandCopy onClick={() => copy(command)} data-status={status} aria-label={`${label}: ${command}`}>
      {labelText}
    </CommandCopy>
  );
}
```

> Nota: `CopyCommandButton` importa `CommandCopy` de `src/ui/styles/Pages/home/styles.ts`, criado na Task 5. Para o typecheck passar nesta task, crie o `CommandCopy` mínimo agora e complete o arquivo de estilos compartilhados na Task 5.

- [ ] **Step 5: Create minimal `src/ui/styles/Pages/home/styles.ts`**

```ts
import styled from "styled-components";

export const CommandCopy = styled.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 0.8125rem;
`;
```

- [ ] **Step 6: Verify**

Run: `npx biome check --write src/hooks/useInView.ts src/hooks/useCountUp.ts src/hooks/useCopyCommand.ts src/components/Home/CopyCommandButton.tsx src/ui/styles/Pages/home/styles.ts`
Run: `npm run check`
Run: `npm run typecheck`
Expected: ambos sem erros (exit 0, sem output).

- [ ] **Step 7: Commit**

```bash
git add src/hooks/useInView.ts src/hooks/useCountUp.ts src/hooks/useCopyCommand.ts src/components/Home/CopyCommandButton.tsx src/ui/styles/Pages/home/styles.ts
git commit -m "feat: add useInView, useCountUp and useCopyCommand hooks"
```

---

## Task 4: Wiring global (Layout, _app, GlobalStyles)

**Files:**
- Create: `src/ui/styles/Components/Layout/styles.ts`
- Modify: `src/components/Layout/index.tsx`
- Modify: `src/pages/_app.tsx`
- Modify: `src/ui/styles/GlobalStyles.ts`

- [ ] **Step 1: Create `src/ui/styles/Components/Layout/styles.ts`**

```ts
import styled from "styled-components";

export const LayoutMain = styled.main`
  padding-top: 64px;
`;
```

- [ ] **Step 2: Rewrite `src/components/Layout/index.tsx`**

```tsx
import type React from "react";
import { LayoutMain } from "@/ui/styles/Components/Layout/styles";
import { Footer } from "../Footer";
import { Header } from "../Header";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Header />
    <LayoutMain>{children}</LayoutMain>
    <Footer />
  </>
);

export default Layout;
```

- [ ] **Step 3: Modify `src/pages/_app.tsx`** — adicionar o `LanguageProvider` ao redor do `Layout` (import + JSX):

```tsx
import { SerwistProvider } from "@serwist/turbopack/react";
import type { AppProps } from "next/app";
import { Lexend_Deca, Montserrat } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "styled-components";
import Layout from "@/components/Layout";
import { ToastProvider } from "@/components/ui/Toast";
import { LanguageProvider } from "@/i18n/LanguageContext";
import GlobalStyles from "@/ui/styles/GlobalStyles";
import theme from "@/ui/styles/theme";

const lexend = Lexend_Deca({ subsets: ["latin"], variable: "--font-lexend" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SerwistProvider swUrl="/serwist/sw.js" disable={process.env.NODE_ENV !== "production"}>
      <SessionProvider session={pageProps.session}>
        <div className={`${lexend.className} ${lexend.variable} ${montserrat.variable}`}>
          <ThemeProvider theme={theme}>
            <GlobalStyles />
            <LanguageProvider>
              <ToastProvider>
                <Layout>
                  <Component {...pageProps} />
                </Layout>
              </ToastProvider>
            </LanguageProvider>
          </ThemeProvider>
        </div>
      </SessionProvider>
    </SerwistProvider>
  );
}
```

- [ ] **Step 4: Modify `src/ui/styles/GlobalStyles.ts`** — adicionar smooth scroll e regra global de reduced motion antes do `::-webkit-scrollbar`:

```ts
  html {
    scroll-behavior: smooth;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
```

- [ ] **Step 5: Verify**

Run: `npx biome check --write src/ui/styles/Components/Layout/styles.ts src/components/Layout/index.tsx src/pages/_app.tsx src/ui/styles/GlobalStyles.ts`
Run: `npm run check`
Run: `npm run typecheck`
Run: `npm test`
Expected: check/typecheck sem erros; 24 testes passando.

- [ ] **Step 6: Commit**

```bash
git add src/ui/styles/Components/Layout/styles.ts src/components/Layout/index.tsx src/pages/_app.tsx src/ui/styles/GlobalStyles.ts
git commit -m "feat: wire language provider, layout offset and reduced motion"
```

---

## Task 5: Estilos compartilhados da home

**Files:**
- Modify: `src/ui/styles/Pages/home/styles.ts`

- [ ] **Step 1: Rewrite `src/ui/styles/Pages/home/styles.ts`** — conteúdo completo (substitui o arquivo mínimo da Task 3):

```ts
import Link from "next/link";
import styled, { css, keyframes } from "styled-components";

export const Container = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
`;

export const Section = styled.section`
  padding: 96px 0;
  scroll-margin-top: 64px;
`;

export const SectionTitle = styled.h2`
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const SectionSubtitle = styled.p`
  margin-top: 12px;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.quaternary};
`;

export const gradientShift = keyframes`
  0% {
    background-position: 0% center;
  }
  100% {
    background-position: 200% center;
  }
`;

export const CommandBlock = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
`;

export const CommandCode = styled.code`
  flex: 1;
  min-width: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.875rem;
  white-space: pre-wrap;
  word-break: break-word;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const CommandCopy = styled.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 0.8125rem;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  &[data-status="copied"] {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  &[data-status="failed"] {
    border-color: #e05252;
    color: #e05252;
  }
`;

export const Cta = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme }) => theme.colors.backgrounds.secondary};
  color: ${({ theme }) => theme.colors.text.tertiary};
  font-weight: 600;
  text-decoration: none;
  transition:
    filter 0.2s ease,
    transform 0.2s ease;

  &:hover {
    filter: brightness(0.92);
    transform: translateY(-2px);
  }
`;

export const CtaGhost = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
    transform: translateY(-2px);
  }
`;

export const cardHover = css`
  border-color: ${({ theme }) => theme.colors.border.colors.secondary};
  box-shadow: 0 12px 32px rgba(42, 250, 168, 0.12);
`;
```

> Nota: `cardHover` é usado pelas seções Features/Metrics; se em alguma seção não for usado, remova-o ao final da Task 12 (após a revisão da Task 13) para não deixar export sem uso (Biome/tsc não reclamam de export não usado, então é seguro mantê-lo).

- [ ] **Step 2: Verify**

Run: `npx biome check --write src/ui/styles/Pages/home/styles.ts`
Run: `npm run check`
Run: `npm run typecheck`
Expected: sem erros.

- [ ] **Step 3: Commit**

```bash
git add src/ui/styles/Pages/home/styles.ts
git commit -m "feat: add shared home section styles"
```

---

## Task 6: Header (scrollspy, toggle PT/EN, menu mobile)

**Files:**
- Modify: `src/ui/styles/Components/Header/styles.ts`
- Modify: `src/components/Header/index.tsx`

- [ ] **Step 1: Rewrite `src/ui/styles/Components/Header/styles.ts`**

```ts
import Link from "next/link";
import styled, { css } from "styled-components";

export const HeaderWrap = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 0 24px;
  background-color: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  @media ${({ theme }) => theme.breaks.lg} {
    padding: 0 48px;
  }
`;

export const LogoLink = styled(Link)`
  font-weight: 700;
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const HeaderNav = styled.nav`
  display: none;
  align-items: center;
  gap: 4px;

  @media ${({ theme }) => theme.breaks.md} {
    display: flex;
  }
`;

export const HeaderNavLink = styled.a`
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.text.quinary};
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text.primary};
  }

  &[aria-current="true"] {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const TogglePill = styled.div`
  display: inline-flex;
  padding: 3px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: 999px;
`;

export const ToggleButton = styled.button<{ $active: boolean }>`
  padding: 5px 12px;
  border: none;
  border-radius: 999px;
  background-color: transparent;
  font-size: 0.8125rem;
  font-weight: 700;
  color: ${({ theme, $active }) => ($active ? theme.colors.text.tertiary : theme.colors.text.quinary)};

  ${({ theme, $active }) =>
    $active &&
    css`
      background-color: ${theme.colors.backgrounds.secondary};
    `}

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export const HeaderLoginLink = styled(Link)`
  display: inline-flex;
  padding: 8px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${({ theme }) => theme.breaks.mobile} {
    ${TogglePill} {
      display: none;
    }

    ${HeaderLoginLink} {
      display: none;
    }
  }
`;

export const BurgerButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: transparent;
  color: ${({ theme }) => theme.colors.text.primary};

  @media ${({ theme }) => theme.breaks.md} {
    display: none;
  }
`;

export const MobileMenu = styled.div<{ $open: boolean }>`
  position: absolute;
  top: 64px;
  left: 0;
  right: 0;
  display: ${({ $open }) => ($open ? "flex" : "none")};
  flex-direction: column;
  gap: 8px;
  padding: 16px 24px 24px;
  background-color: rgba(0, 0, 0, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  @media ${({ theme }) => theme.breaks.md} {
    display: none;
  }
`;

export const MobileMenuLink = styled.a`
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;
```

- [ ] **Step 2: Rewrite `src/components/Header/index.tsx`**

```tsx
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  BurgerButton,
  HeaderActions,
  HeaderLoginLink,
  HeaderNav,
  HeaderNavLink,
  HeaderWrap,
  LogoLink,
  MobileMenu,
  MobileMenuLink,
  ToggleButton,
  TogglePill,
} from "@/ui/styles/Components/Header/styles";

const ANCHOR_IDS = ["features", "how-to-use", "commands", "metrics"];

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Header() {
  const { locale, setLocale, t } = useLanguage();
  const router = useRouter();
  const isHome = router.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  const features = t("features");
  const howToUse = t("howToUse");
  const commands = t("commands");
  const metrics = t("metrics");

  const anchors = [
    { id: "features", label: features.title },
    { id: "how-to-use", label: howToUse.title },
    { id: "commands", label: commands.title },
    { id: "metrics", label: metrics.title },
  ];

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") {
      setActiveId("");
      return;
    }

    const sections = ANCHOR_IDS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
          setActiveId(top.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.1 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const closeMenu = () => setMenuOpen(false);

  const toggle = (
    <TogglePill>
      <ToggleButton $active={locale === "pt"} onClick={() => setLocale("pt")} aria-pressed={locale === "pt"}>
        PT
      </ToggleButton>
      <ToggleButton $active={locale === "en"} onClick={() => setLocale("en")} aria-pressed={locale === "en"}>
        EN
      </ToggleButton>
    </TogglePill>
  );

  return (
    <HeaderWrap>
      <LogoLink href="/">{siteConfig.name}</LogoLink>

      {isHome && (
        <HeaderNav>
          {anchors.map((anchor) => (
            <HeaderNavLink
              key={anchor.id}
              href={`#${anchor.id}`}
              aria-current={activeId === anchor.id ? "true" : undefined}
              onClick={closeMenu}
            >
              {anchor.label}
            </HeaderNavLink>
          ))}
        </HeaderNav>
      )}

      <HeaderActions>
        {toggle}
        <HeaderLoginLink href="/login">{t("header.login")}</HeaderLoginLink>
        <BurgerButton
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t("header.closeMenu") : t("header.openMenu")}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </BurgerButton>
      </HeaderActions>

      <MobileMenu $open={menuOpen}>
        {isHome &&
          anchors.map((anchor) => (
            <MobileMenuLink key={anchor.id} href={`#${anchor.id}`} onClick={closeMenu}>
              {anchor.label}
            </MobileMenuLink>
          ))}
        {toggle}
        <HeaderLoginLink href="/login" onClick={closeMenu}>
          {t("header.login")}
        </HeaderLoginLink>
      </MobileMenu>
    </HeaderWrap>
  );
}
```

> Nota: quando `menuOpen` muda com `isHome === false` (ex.: página 404), o menu mobile abre vazio — o clique no burger alterna entre os ícones; para páginas não-home o painel mostra apenas o toggle e o botão Entrar. Aceitável; o burger também serve para abrir o toggle em telas pequenas fora da home.

- [ ] **Step 3: Verify**

Run: `npx biome check --write src/ui/styles/Components/Header/styles.ts src/components/Header/index.tsx`
Run: `npm run check`
Run: `npm run typecheck`
Expected: sem erros. (A home ainda é placeholder — o header renderiza âncoras vazias pois `#features` não existe ainda; será corrigido ao montar as seções na Task 13.)

- [ ] **Step 4: Commit**

```bash
git add src/ui/styles/Components/Header/styles.ts src/components/Header/index.tsx
git commit -m "feat: build fixed header with scrollspy and locale toggle"
```

---

## Task 7: Footer

**Files:**
- Modify: `src/ui/styles/Components/Footer/styles.ts`
- Modify: `src/components/Footer/index.tsx`

- [ ] **Step 1: Rewrite `src/ui/styles/Components/Footer/styles.ts`**

```ts
import Link from "next/link";
import styled from "styled-components";

export const FooterSection = styled.footer`
  padding: 64px 24px 0;
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
`;

export const FooterContainer = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;

  @media ${({ theme }) => theme.breaks.md} {
    grid-template-columns: 2fr 1fr 1fr;
  }
`;

export const FooterCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FooterTitle = styled.h3`
  margin-bottom: 4px;
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const FooterText = styled.p`
  font-size: 0.875rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text.quinary};
`;

export const FooterLink = styled(Link)`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text.quinary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const FooterBottom = styled.div`
  max-width: 1120px;
  margin: 48px auto 0;
  padding: 20px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.text.quaternary};
  text-align: center;
`;
```

- [ ] **Step 2: Rewrite `src/components/Footer/index.tsx`**

```tsx
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import { currentYear } from "@/utils/functions/getDate";
import {
  FooterBottom,
  FooterCol,
  FooterContainer,
  FooterLink,
  FooterSection,
  FooterText,
  FooterTitle,
} from "@/ui/styles/Components/Footer/styles";

const TECHNOLOGIES = ["Next.js", "React", "styled-components", "Serwist", "Auth.js"];

export function Footer() {
  const { t } = useLanguage();
  const footer = t("footer");

  return (
    <FooterSection>
      <FooterContainer>
        <FooterCol>
          <FooterTitle>{siteConfig.name}</FooterTitle>
          <FooterText>{siteConfig.description}</FooterText>
        </FooterCol>

        <FooterCol>
          <FooterTitle>{footer.resources}</FooterTitle>
          <FooterLink href="/login">{footer.login}</FooterLink>
          <FooterLink href="/dashboard">{footer.dashboard}</FooterLink>
          <FooterLink href="https://github.com" target="_blank" rel="noreferrer">
            {footer.github}
          </FooterLink>
        </FooterCol>

        <FooterCol>
          <FooterTitle>{footer.technologies}</FooterTitle>
          {TECHNOLOGIES.map((technology) => (
            <FooterText key={technology}>{technology}</FooterText>
          ))}
        </FooterCol>
      </FooterContainer>

      <FooterBottom>
        © {currentYear()} {siteConfig.author} · {footer.madeWith}
      </FooterBottom>
    </FooterSection>
  );
}
```

- [ ] **Step 3: Verify**

Run: `npx biome check --write src/ui/styles/Components/Footer/styles.ts src/components/Footer/index.tsx`
Run: `npm run check`
Run: `npm run typecheck`
Expected: sem erros.

- [ ] **Step 4: Commit**

```bash
git add src/ui/styles/Components/Footer/styles.ts src/components/Footer/index.tsx
git commit -m "feat: build footer with columns and dynamic year"
```

---

## Task 8: HomeIntro

**Files:**
- Create: `src/ui/styles/Pages/home/intro.ts`
- Create: `src/components/Home/HomeIntro/index.tsx`

- [ ] **Step 1: Create `src/ui/styles/Pages/home/intro.ts`**

```ts
import styled from "styled-components";
import { gradientShift, Section } from "./styles";

export const IntroSection = styled(Section)`
  text-align: center;
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};
`;

export const IntroBadge = styled.span`
  display: inline-flex;
  padding: 6px 14px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: 999px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.text.quinary};
`;

export const IntroTitle = styled.h1`
  margin-top: 24px;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.text.primary} 0%,
    ${({ theme }) => theme.colors.backgrounds.secondary} 25%,
    ${({ theme }) => theme.colors.backgrounds.quaternary} 50%,
    ${({ theme }) => theme.colors.backgrounds.secondary} 75%,
    ${({ theme }) => theme.colors.text.primary} 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${gradientShift} 8s linear infinite;
`;

export const IntroSubtitle = styled.p`
  max-width: 560px;
  margin: 16px auto 0;
  font-size: 1.125rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text.quinary};
`;

export const IntroCtas = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
`;
```

- [ ] **Step 2: Create `src/components/Home/HomeIntro/index.tsx`**

```tsx
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import { Cta, CtaGhost, Container } from "@/ui/styles/Pages/home/styles";
import { IntroBadge, IntroCtas, IntroSection, IntroSubtitle, IntroTitle } from "@/ui/styles/Pages/home/intro";

export function HomeIntro() {
  const { t } = useLanguage();
  const intro = t("intro");

  return (
    <IntroSection>
      <Container>
        <IntroBadge>{intro.badge}</IntroBadge>
        <IntroTitle>{intro.title}</IntroTitle>
        <IntroSubtitle>{siteConfig.description}</IntroSubtitle>
        <IntroCtas>
          <Cta href="/dashboard">{intro.dashboard}</Cta>
          <CtaGhost href="/login">{intro.login}</CtaGhost>
        </IntroCtas>
      </Container>
    </IntroSection>
  );
}
```

- [ ] **Step 3: Verify**

Run: `npx biome check --write src/ui/styles/Pages/home/intro.ts src/components/Home/HomeIntro/index.tsx`
Run: `npm run check`
Run: `npm run typecheck`
Expected: sem erros.

- [ ] **Step 4: Commit**

```bash
git add src/ui/styles/Pages/home/intro.ts src/components/Home/HomeIntro/index.tsx
git commit -m "feat: add home intro section with gradient title and CTAs"
```

---

## Task 9: HomeFeatures

**Files:**
- Create: `src/ui/styles/Pages/home/features.ts`
- Create: `src/components/Home/HomeFeatures/icons.tsx`
- Create: `src/components/Home/HomeFeatures/index.tsx`

- [ ] **Step 1: Create `src/ui/styles/Pages/home/features.ts`**

```ts
import styled, { css } from "styled-components";
import { cardHover, Section } from "./styles";

export const FeaturesSection = styled(Section)`
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-top: 48px;

  @media ${({ theme }) => theme.breaks.md} {
    grid-template-columns: repeat(2, 1fr);
  }

  @media ${({ theme }) => theme.breaks.lg} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const FeatureCard = styled.article<{ $inView: boolean; $delay: number }>`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.tertiary};
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.5s ease,
    transform 0.5s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
  transition-delay: ${({ $delay }) => `${$delay * 60}ms`};

  ${({ $inView }) =>
    $inView &&
    css`
      opacity: 1;
      transform: translateY(0);
    `}

  &:hover {
    ${cardHover}
  }
`;

export const FeatureIcon = styled.div`
  margin-bottom: 16px;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

export const FeatureTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const FeatureDescription = styled.p`
  margin-top: 8px;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text.quinary};
`;
```

- [ ] **Step 2: Create `src/components/Home/HomeFeatures/icons.tsx`**

```tsx
export const featureIcons = [
  <svg key="next" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 5v14M8 5l8 14V5" />
  </svg>,
  <svg key="react" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="2.2" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
  </svg>,
  <svg key="typescript" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l7 3v5.5c0 4.3-2.8 7.4-7 9.5-4.2-2.1-7-5.2-7-9.5V6z" />
    <path d="M9.6 10.6h4.8M12 10.6v4.6" />
  </svg>,
  <svg key="styled-components" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.8-.6 1.8-1.7 0-.6-.2-.9-.4-1.2-.3-.4-.5-.7-.5-1.1a1.6 1.6 0 0 1 1.6-1.5h2.3a5 5 0 0 0 5-5A8.8 8.8 0 0 0 12 3z" />
    <circle cx="7.5" cy="10" r="1" />
    <circle cx="10.5" cy="6.5" r="1" />
    <circle cx="15" cy="6" r="1" />
  </svg>,
  <svg key="pwa" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
    <path d="M10.5 18.5h3" />
  </svg>,
  <svg key="auth" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
  </svg>,
  <svg key="biome" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
    <path d="M14.5 6h5v5" />
  </svg>,
  <svg key="vitest" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 2.5v5L5.2 16.6a2.8 2.8 0 0 0 2.4 3.9h8.8a2.8 2.8 0 0 0 2.4-3.9L14 7.5v-5" />
    <path d="M9 2.5h6M12 2.5v3.5" />
  </svg>,
];
```

- [ ] **Step 3: Create `src/components/Home/HomeFeatures/index.tsx`**

```tsx
import { useInView } from "@/hooks/useInView";
import { useLanguage } from "@/i18n/LanguageContext";
import { Container, SectionSubtitle, SectionTitle } from "@/ui/styles/Pages/home/styles";
import {
  FeatureCard,
  FeatureDescription,
  FeatureIcon,
  FeaturesGrid,
  FeaturesSection,
  FeatureTitle,
} from "@/ui/styles/Pages/home/features";
import { featureIcons } from "./icons";

export function HomeFeatures() {
  const { t } = useLanguage();
  const features = t("features");
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <FeaturesSection id="features">
      <Container>
        <SectionTitle>{features.title}</SectionTitle>
        <SectionSubtitle>{features.subtitle}</SectionSubtitle>
        <FeaturesGrid ref={ref}>
          {features.items.map((item, index) => (
            <FeatureCard key={item.title} $inView={inView} $delay={index}>
              <FeatureIcon>{featureIcons[index]}</FeatureIcon>
              <FeatureTitle>{item.title}</FeatureTitle>
              <FeatureDescription>{item.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </Container>
    </FeaturesSection>
  );
}
```

- [ ] **Step 4: Verify**

Run: `npx biome check --write src/ui/styles/Pages/home/features.ts src/components/Home/HomeFeatures/icons.tsx src/components/Home/HomeFeatures/index.tsx`
Run: `npm run check`
Run: `npm run typecheck`
Expected: sem erros.

- [ ] **Step 5: Commit**

```bash
git add src/ui/styles/Pages/home/features.ts src/components/Home/HomeFeatures/icons.tsx src/components/Home/HomeFeatures/index.tsx
git commit -m "feat: add features section with cascading reveal"
```

---

## Task 10: HomeHowToUse (abas)

**Files:**
- Create: `src/ui/styles/Pages/home/howToUse.ts`
- Create: `src/components/Home/HomeHowToUse/index.tsx`

- [ ] **Step 1: Create `src/ui/styles/Pages/home/howToUse.ts`**

```ts
import styled from "styled-components";
import { Section } from "./styles";

export const HowToUseSection = styled(Section)`
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};
`;

export const HowToUseTabs = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 40px;
  overflow-x: auto;
  padding-bottom: 4px;

  @media ${({ theme }) => theme.breaks.md} {
    justify-content: center;
  }
`;

export const HowToUseTab = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  padding: 10px 16px;
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.border.colors.secondary : theme.colors.border.colors.tertiary)};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
  color: ${({ theme, $active }) => ($active ? theme.colors.text.secondary : theme.colors.text.primary)};
  font-weight: 600;
  font-size: 0.9375rem;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background-color: ${({ theme, $active }) =>
      $active ? theme.colors.backgrounds.secondary : theme.colors.backgrounds.quaternary};
    color: ${({ theme }) => theme.colors.text.tertiary};
    font-size: 0.75rem;
    font-weight: 700;
  }

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
  }
`;

export const HowToUsePanel = styled.div`
  margin-top: 24px;
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.tertiary};
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};

  p {
    margin-bottom: 16px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.text.quinary};
  }

  &[hidden] {
    display: none;
  }
`;

export const HowToUseArrows = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;

  @media ${({ theme }) => theme.breaks.md} {
    display: none;
  }
`;

const ArrowButton = styled.button`
  width: 40px;
  height: 40px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: 50%;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 1.25rem;
  line-height: 1;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const HowToUsePrev = styled(ArrowButton)``;
export const HowToUseNext = styled(ArrowButton)``;
```

- [ ] **Step 2: Create `src/components/Home/HomeHowToUse/index.tsx`**

```tsx
import { useState } from "react";
import type { KeyboardEvent } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { CopyCommandButton } from "../CopyCommandButton";
import { CommandBlock, CommandCode, Container, SectionSubtitle, SectionTitle } from "@/ui/styles/Pages/home/styles";
import {
  HowToUseArrows,
  HowToUseNext,
  HowToUsePanel,
  HowToUsePrev,
  HowToUseSection,
  HowToUseTab,
  HowToUseTabs,
} from "@/ui/styles/Pages/home/howToUse";

export function HomeHowToUse() {
  const { t } = useLanguage();
  const howToUse = t("howToUse");
  const [activeIndex, setActiveIndex] = useState(0);

  const stepCount = howToUse.steps.length;
  const goTo = (index: number) => setActiveIndex((index + stepCount) % stepCount);
  const tabId = (index: number) => `how-to-use-tab-${index}`;
  const panelId = (index: number) => `how-to-use-panel-${index}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = stepCount - 1;
    const nextIndex: Record<string, number> = {
      ArrowRight: (activeIndex + 1) % stepCount,
      ArrowDown: (activeIndex + 1) % stepCount,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      ArrowUp: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    const next = nextIndex[event.key];
    if (next !== undefined) {
      event.preventDefault();
      goTo(next);
      document.getElementById(tabId(next))?.focus();
    }
  };

  return (
    <HowToUseSection id="how-to-use">
      <Container>
        <SectionTitle>{howToUse.title}</SectionTitle>
        <SectionSubtitle>{howToUse.subtitle}</SectionSubtitle>

        <HowToUseArrows>
          <HowToUsePrev onClick={() => goTo(activeIndex - 1)} aria-label={howToUse.previous}>
            ‹
          </HowToUsePrev>
          <HowToUseNext onClick={() => goTo(activeIndex + 1)} aria-label={howToUse.next}>
            ›
          </HowToUseNext>
        </HowToUseArrows>

        <HowToUseTabs role="tablist" onKeyDown={handleKeyDown}>
          {howToUse.steps.map((step, index) => (
            <HowToUseTab
              key={step.title}
              id={tabId(index)}
              role="tab"
              aria-selected={index === activeIndex}
              aria-controls={panelId(index)}
              tabIndex={index === activeIndex ? 0 : -1}
              $active={index === activeIndex}
              onClick={() => goTo(index)}
            >
              <span>{index + 1}</span>
              {step.title}
            </HowToUseTab>
          ))}
        </HowToUseTabs>

        {howToUse.steps.map((step, index) => (
          <HowToUsePanel
            key={step.title}
            id={panelId(index)}
            role="tabpanel"
            aria-labelledby={tabId(index)}
            hidden={index !== activeIndex}
          >
            <p>{step.description}</p>
            <CommandBlock>
              <CommandCode>{step.command}</CommandCode>
              <CopyCommandButton command={step.command} label={step.title} />
            </CommandBlock>
          </HowToUsePanel>
        ))}
      </Container>
    </HowToUseSection>
  );
}
```

- [ ] **Step 3: Verify**

Run: `npx biome check --write src/ui/styles/Pages/home/howToUse.ts src/components/Home/HomeHowToUse/index.tsx`
Run: `npm run check`
Run: `npm run typecheck`
Expected: sem erros.

- [ ] **Step 4: Commit**

```bash
git add src/ui/styles/Pages/home/howToUse.ts src/components/Home/HomeHowToUse/index.tsx
git commit -m "feat: add how-to-use section with accessible tabs"
```

---

## Task 11: HomeCommands

**Files:**
- Create: `src/ui/styles/Pages/home/commands.ts`
- Create: `src/components/Home/HomeCommands/index.tsx`

- [ ] **Step 1: Create `src/ui/styles/Pages/home/commands.ts`**

```ts
import styled from "styled-components";
import { Section } from "./styles";

export const CommandsSection = styled(Section)`
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
`;

export const CommandList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 48px;
`;

export const CommandRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 20px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};

  @media ${({ theme }) => theme.breaks.md} {
    flex-direction: row;
    align-items: center;
    gap: 16px;
  }
`;

export const CommandLabel = styled.span`
  min-width: 200px;
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
`;
```

- [ ] **Step 2: Create `src/components/Home/HomeCommands/index.tsx`**

```tsx
import { useLanguage } from "@/i18n/LanguageContext";
import { CommandBlock, CommandCode, Container, SectionSubtitle, SectionTitle } from "@/ui/styles/Pages/home/styles";
import { CommandLabel, CommandList, CommandRow, CommandsSection } from "@/ui/styles/Pages/home/commands";
import { CopyCommandButton } from "../CopyCommandButton";

export function HomeCommands() {
  const { t } = useLanguage();
  const commands = t("commands");

  return (
    <CommandsSection id="commands">
      <Container>
        <SectionTitle>{commands.title}</SectionTitle>
        <SectionSubtitle>{commands.subtitle}</SectionSubtitle>
        <CommandList>
          {commands.items.map((item) => (
            <CommandRow key={item.command}>
              <CommandLabel>{item.label}</CommandLabel>
              <CommandBlock>
                <CommandCode>{item.command}</CommandCode>
                <CopyCommandButton command={item.command} label={item.label} />
              </CommandBlock>
            </CommandRow>
          ))}
        </CommandList>
      </Container>
    </CommandsSection>
  );
}
```

- [ ] **Step 3: Verify**

Run: `npx biome check --write src/ui/styles/Pages/home/commands.ts src/components/Home/HomeCommands/index.tsx`
Run: `npm run check`
Run: `npm run typecheck`
Expected: sem erros.

- [ ] **Step 4: Commit**

```bash
git add src/ui/styles/Pages/home/commands.ts src/components/Home/HomeCommands/index.tsx
git commit -m "feat: add quick commands section"
```

---

## Task 12: HomeMetrics (contadores + CTA)

**Files:**
- Create: `src/ui/styles/Pages/home/metrics.ts`
- Create: `src/components/Home/HomeMetrics/index.tsx`

- [ ] **Step 1: Create `src/ui/styles/Pages/home/metrics.ts`**

```ts
import styled from "styled-components";
import { cardHover, Section } from "./styles";

export const MetricsSection = styled(Section)`
  text-align: center;
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 48px;

  @media ${({ theme }) => theme.breaks.lg} {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const MetricsCard = styled.div`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    ${cardHover}
  }

  & > span {
    display: block;
    margin-top: 8px;
    font-size: 0.9375rem;
    color: ${({ theme }) => theme.colors.text.quinary};
  }
`;

export const MetricsValue = styled.div`
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text.secondary};

  small {
    margin-left: 2px;
    font-size: 1.25rem;
    font-weight: 600;
  }
`;

export const MetricsHeading = styled.h3`
  margin-top: 48px;
  font-size: clamp(1.5rem, 3.5vw, 2rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const MetricsCtas = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
`;
```

- [ ] **Step 2: Create `src/components/Home/HomeMetrics/index.tsx`**

```tsx
import { useCountUp } from "@/hooks/useCountUp";
import { useInView } from "@/hooks/useInView";
import { useLanguage } from "@/i18n/LanguageContext";
import { Cta, CtaGhost, Container, SectionSubtitle, SectionTitle } from "@/ui/styles/Pages/home/styles";
import {
  MetricsCard,
  MetricsCtas,
  MetricsGrid,
  MetricsHeading,
  MetricsSection,
  MetricsValue,
} from "@/ui/styles/Pages/home/metrics";

function MetricCounter({ value, decimals, start }: { value: number; decimals: number; start: boolean }) {
  const count = useCountUp(value, { duration: 1600, decimals, start });
  return (
    <>
      {count.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </>
  );
}

export function HomeMetrics() {
  const { t } = useLanguage();
  const metrics = t("metrics");
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <MetricsSection id="metrics">
      <Container>
        <SectionTitle>{metrics.title}</SectionTitle>
        <SectionSubtitle>{metrics.subtitle}</SectionSubtitle>
        <MetricsGrid ref={ref}>
          {metrics.items.map((item) => (
            <MetricsCard key={item.label}>
              <MetricsValue>
                <MetricCounter value={item.value} decimals={item.decimals} start={inView} />
                {item.suffix !== "" && <small>{item.suffix}</small>}
              </MetricsValue>
              <span>{item.label}</span>
            </MetricsCard>
          ))}
        </MetricsGrid>
        <MetricsHeading>{metrics.ctaHeading}</MetricsHeading>
        <MetricsCtas>
          <CtaGhost href="/login">{metrics.login}</CtaGhost>
          <Cta href="/dashboard">{metrics.dashboard}</Cta>
        </MetricsCtas>
      </Container>
    </MetricsSection>
  );
}
```

- [ ] **Step 3: Verify**

Run: `npx biome check --write src/ui/styles/Pages/home/metrics.ts src/components/Home/HomeMetrics/index.tsx`
Run: `npm run check`
Run: `npm run typecheck`
Expected: sem erros.

- [ ] **Step 4: Commit**

```bash
git add src/ui/styles/Pages/home/metrics.ts src/components/Home/HomeMetrics/index.tsx
git commit -m "feat: add metrics section with animated counters"
```

---

## Task 13: Montar a página inicial

**Files:**
- Modify: `src/pages/index.tsx`

- [ ] **Step 1: Rewrite `src/pages/index.tsx`**

```tsx
import SEO from "@/components/SEO";
import { HomePageTextsSEO } from "@/components/SEO/seoTexts";
import { HomeCommands } from "@/components/Home/HomeCommands";
import { HomeFeatures } from "@/components/Home/HomeFeatures";
import { HomeHowToUse } from "@/components/Home/HomeHowToUse";
import { HomeIntro } from "@/components/Home/HomeIntro";
import { HomeMetrics } from "@/components/Home/HomeMetrics";

export default function Home() {
  const seoText = HomePageTextsSEO;

  return (
    <div>
      <SEO
        title={seoText.title}
        description={seoText.description}
        keywords={seoText.keywords}
        author={seoText.author}
        url={seoText.url}
      />

      <HomeIntro />
      <HomeFeatures />
      <HomeHowToUse />
      <HomeCommands />
      <HomeMetrics />
    </div>
  );
}
```

- [ ] **Step 2: Run full verification**

Run: `npx biome check --write src/pages/index.tsx`
Run: `npm run check`
Run: `npm run typecheck`
Run: `npm test`
Expected: check/typecheck sem erros; 24 testes passando.

- [ ] **Step 3: Build**

Run: `npm run build`
Expected: build concluído com sucesso (estático `/` gerado).

- [ ] **Step 4: Smoke test manual**

Run: `npm run dev` (ou `npm run start` após o build) e verificar em `http://localhost:3000`:
- `/` retorna 200; as 5 seções renderizam na ordem Intro → Features → Como usar → Comandos → Métricas.
- Header fixo com scrollspy: links ficam verdes conforme a rolagem; âncoras levam à seção.
- Toggle PT/EN: muda os textos, persiste após reload (`localStorage` `next-template:locale`), `document.documentElement.lang` atualiza.
- Copiar comando (Como usar e Comandos): mostra "Copiado!" por 2s.
- Abas do Como usar: clicar troca o passo; setas ‹ › visíveis em viewport < 768px; teclado (setas/Home/End) navega as abas.
- Contadores das Métricas animam ao entrar em view.
- Mobile (< 768px): hambúrguer abre o painel com âncoras + toggle + Entrar; fechar ao clicar em link.
- Footer: "© {ano} {autor} · Feito com Next.js"; colunas e links funcionando.
- `/login` e `/dashboard` ainda renderizam sem sobreposição do header fixo (padding-top do Layout).

- [ ] **Step 5: Commit**

```bash
git add src/pages/index.tsx
git commit -m "feat: assemble dynamic homepage sections"
```

---

## Self-Review (concluído na escrita do plano)

- **Cobertura da spec:** todas as seções (intro, features, como usar, comandos, métricas), header fixo com scrollspy, toggle pt/en, footer com `currentYear()`, copy com fallback, abas acessíveis, reveal em cascade, contadores animados, `prefers-reduced-motion`, testes de translations + LanguageContext e verificação final estão cobertos nas Tasks 1–13. Non-goals respeitados: sem novas dependências, sem hero, sem tabela de scripts, componentes base intocados.
- **Placeholders:** todo código dos passos é concreto; nenhum "TBD"/"implement later".
- **Consistência de tipos:** `t` tipado por `Translation`; `useInView`/`useCountUp`/`useCopyCommand` com assinaturas idênticas em todas as tasks; seções com ids `features`, `how-to-use`, `commands`, `metrics` casando com `ANCHOR_IDS`; `CommandCopy` mínimo criado na Task 3 e expandido na Task 5 (sem conflito de nomes).
