# Homepage do Template — Design

Data: 2026-07-31
Status: Aprovado

## Objetivo

Substituir o placeholder `<h1>home page</h1>` por uma homepage dinâmica e interativa que explica o projeto (o template Next.js) e mostra como usá-lo. Visual dark tech (fundo preto + verde-neon do tema), com animações de scroll, hovers e interatividade real, em pt-BR por padrão com toggle para inglês. Sem novas dependências.

## Contexto

- Next.js 16 (Pages Router), React 19, TypeScript estrito, styled-components 6 com tema em `src/ui/styles/theme.ts` (cores: preto `#000`, `#232323`, verde-neon `#2AFAA8`, `#12b072`; fontes Lexend/Montserrat via `next/font`).
- Componentes base disponíveis: `Button`, `Input`, `Modal`, `Spinner`, `Toast`.
- Auth.js v5 com páginas `/login` e `/dashboard`; `siteConfig` em `src/config/site.ts`.
- Utilitário `currentYear()` em `src/utils/functions/getDate.ts` (para o footer).
- Homepage atual: `src/pages/index.tsx` com SEO + placeholder. Header/Footer são placeholders ("Header"/"Footer").

## Não-objetivos

- Não adicionar bibliotecas de animação (framer-motion) nem de i18n (next-intl).
- Não criar roteamento por locale (`/en`, `/pt-br`) — o toggle troca o idioma em memória + `localStorage`.
- Não incluir hero grande nem tabela de scripts (decisão do usuário).
- Não mexer em auth, PWA, API ou componentes base existentes.

## Arquitetura

### i18n leve

- `src/i18n/translations.ts` — dicionários `pt` e `en` com as mesmas chaves (objeto tipado; um tipo derivado de `pt`).
- `src/i18n/LanguageContext.tsx` — `LanguageProvider` + hook `useLanguage()` expondo:
  - `t(key)` — retorna o texto do locale atual.
  - `locale` — `"pt" | "en"`.
  - `setLocale(locale)` — atualiza estado, persiste em `localStorage` (`next-template:locale`) e define `document.documentElement.lang`.
  - Padrão `pt`; `localStorage` lido/gravado apenas no cliente (em `useEffect`) para evitar mismatch de hidratação.

### Hooks

- `src/hooks/useInView.ts` — retorna `{ ref, inView }`; usa `IntersectionObserver`, dispara uma vez (`{ once: true }`).
- `src/hooks/useCountUp.ts` — `useCountUp(target: number, { duration, start })`; anima de 0 a `target` quando `start` vira `true`, via `requestAnimationFrame`; suporta decimais (1 casa).

### Componentes

Em `src/components/Home/`, um por seção:
- `HomeIntro` — badge de versão, título com gradiente animado, subtítulo (`siteConfig.description`), CTAs.
- `HomeFeatures` — grade de cards tech (ícones SVG inline, título, descrição).
- `HomeHowToUse` — abas com 4 passos; passo ativo exibe comando + botão copiar.
- `HomeCommands` — lista de comandos com botão copiar em cada linha.
- `HomeMetrics` — contadores animados + CTA final.

Header/Footer reescritos em `src/components/Header/index.tsx` e `src/components/Footer/index.tsx`.

Dados (features, passos, comandos, métricas) como arrays de objetos com chaves de tradução, definidos junto aos componentes.

### Estilos

`src/ui/styles/Pages/home/styles.ts` para estilos compartilhados + um arquivo por seção:
`src/ui/styles/Pages/home/{intro,features,howToUse,commands,metrics}.ts`.
Header/Footer com estilos em `src/ui/styles/Components/Header/styles.ts` e `src/ui/styles/Components/Footer/styles.ts` (padrões já existentes).

### Página

`src/pages/index.tsx` monta: `HomeIntro` → `HomeFeatures` → `HomeHowToUse` → `HomeCommands` → `HomeMetrics`, mantendo o `SEO` existente.

## Visual

Dark tech: fundos alternando `#000` e `#232323`; acentos `#2AFAA8`/`#12b072`; gradientes animados (deslocamento em loop) no título e em bordas de destaque; texto branco + cinzas do tema. Blocos de comando em `ui-monospace, SFMono-Regular, Menlo, monospace` (sem nova fonte). Respeita `prefers-reduced-motion` (animações desligadas).

## Seções (topo → rodapé)

1. **HomeIntro** — badge "v0.1.0 · Next.js 16 · Turbopack"; título "Next.js Template" com gradiente animado; subtítulo (`siteConfig.description`); botão `primary` "Ver dashboard" (`/dashboard`) + botão `ghost` "Entrar" (`/login`).
2. **HomeFeatures** — grade responsiva (1→2→3 colunas). Cards: Next.js 16, React 19, TypeScript, styled-components, PWA (Serwist), Auth.js v5, Biome, Vitest. Hover: borda verde + elevação. Reveal em cascade.
3. **HomeHowToUse** — abas numeradas (role `tablist/tab/tabpanel`, `aria-selected`):
   1. Criar a partir do template
   2. Variáveis de ambiente + secret (`cp .env.example .env.local`, `npx auth secret`)
   3. Instalar dependências (`npm install`)
   4. Rodar em dev (`npm run dev`)
   Aba ativa exibe descrição do passo + comando com botão copiar. Setas ‹ › para navegar no mobile.
4. **HomeCommands** — lista de comandos, cada linha com botão copiar: `npm install`, `cp .env.example .env.local`, `npx auth secret`, `npm run dev`, `npm run build`, `npm start`, `npm run check`, `npm run typecheck`, `npm test`.
5. **HomeMetrics** — contadores animados (build ~2,5s, 15 testes, 10 scripts, 0 vulnerabilidades) + CTA final duplo (Entrar / Ver dashboard).

## Header e Footer

**Header (fixo):**
- Logo `siteConfig.name` (volta ao topo).
- Âncoras: Features, Como usar, Comandos, Métricas — com scrollspy (link ativo verde, via `IntersectionObserver`).
- Toggle de idioma PT/EN (pill, ativo destacado).
- Botão `ghost` "Entrar" → `/login`.
- Mobile: hambúrguer (SVG inline) abre painel full-width com âncoras + toggle + Entrar; fecha ao clicar em link.
- Fundo preto translúcido com `backdrop-blur`.

**Footer:**
- Fundo `#232323`; colunas: (1) nome + descrição curta, (2) Recursos (Entrar, Dashboard, GitHub), (3) Tecnologias (Next.js, React, styled-components, Serwist, Auth.js).
- Linha final: "© {ano} {autor} · Feito com Next.js" usando `currentYear()`.
- Links internos via `<Link>` do Next.

## Interatividade

- Reveal ao scroll: fade + translate-up via `useInView` (uma vez); cascade nos cards de features.
- Contadores: `useCountUp` inicia quando Métricas entra em view.
- Abas do "Como usar": estado de aba ativa; teclado (`Tab`/setas); `aria-selected`.
- Copiar comando: `navigator.clipboard.writeText` com fallback (`textarea` + `execCommand`); feedback "Copiado!" no botão por 2s; se falhar, estado "Falhou" breve.
- Scrollspy no header; hovers em cards/botões.
- `prefers-reduced-motion` desativa animações.

## Edge cases

- `localStorage` apenas no cliente (guard em `useEffect`) — SSR renderiza `pt`, sem mismatch.
- Clipboard sem API → fallback `execCommand`; falha → estado "Falhou" no botão.
- `useInView`/`useCountUp` seguros em ambiente sem `IntersectionObserver`/`requestAnimationFrame` (fallback: revelar imediatamente / pulo para o valor final).

## Testes

- `src/i18n/translations.test.ts` — paridade de chaves entre `pt` e `en`; tipagem derivada de `pt`.
- `src/i18n/LanguageContext.test.tsx` — default `pt`; `setLocale("en")` muda `t(...)` e persiste em `localStorage` (mockado); `document.documentElement.lang` atualizado.
- Componentes/home — sem testes dedicados (cobertos por build + verificação manual).

## Verificação

- `npm run check`, `npm run typecheck`, `npm test`, `npm run build`.
- Smoke test manual: `/` 200; seções renderizando; toggle PT/EN; copiar comando; header scrollspy; mobile (hambúrguer).
