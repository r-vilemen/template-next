# Spec: Facilitar a exclusão do layout de exemplo (homepage)

**Data:** 2026-07-31
**Status:** Aprovada (design validado pelo usuário)
**Objetivo:** Permitir que o usuário final do template exclua o layout de exemplo (homepage completa) com facilidade, com instruções dentro do próprio pacote e a exclusão posicionada como **último passo** de uma sequência de personalização.

## Contexto

A homepage entregue pelo template (intro, features, como usar, comandos, métricas + header com scrollspy, footer, i18n pt/en e hooks) está espalhada em ~8 pastas com 3 pontos de fiação. O usuário que adota o template vai substituir esse layout pelo próprio, então a remoção deve ser trivial e documentada.

**Decisões do usuário:**
- **Escopo:** excluir tudo (5 seções + Header + Footer + Layout + i18n + hooks). O template volta a um estado minimalista.
- **Onde documentar:** no próprio layout, com a exclusão como último passo, para o usuário não pular os passos anteriores de personalização.
- **Abordagem:** consolidar em uma pasta única `src/homepage/` + guia interno (sem script de remoção).

## Arquitetura

### Estrutura consolidada `src/homepage/`

Move puramente mecânico (conteúdo quase intocado; apenas imports atualizados). Subpastas espelham a estrutura atual para minimizar churn:

```
src/homepage/
├── README.md                        ← guia de personalização + exclusão (último passo)
├── components/
│   ├── Layout/      index.tsx
│   ├── Header/      index.tsx
│   ├── Footer/      index.tsx
│   └── Home/
│       ├── CopyCommandButton.tsx
│       ├── HomeIntro/      index.tsx
│       ├── HomeFeatures/   index.tsx · icons.tsx
│       ├── HomeHowToUse/   index.tsx
│       ├── HomeCommands/   index.tsx
│       └── HomeMetrics/    index.tsx
├── hooks/
│   ├── useInView.ts
│   ├── useCountUp.ts
│   └── useCopyCommand.ts
├── i18n/
│   ├── LanguageContext.tsx · LanguageContext.test.tsx
│   └── translations.ts · translations.test.ts
└── styles/
    ├── Pages/home/
    │   ├── styles.ts
    │   ├── intro.ts · features.ts · howToUse.ts · commands.ts · metrics.ts
    └── Components/
        ├── Header/styles.ts
        ├── Footer/styles.ts
        └── Layout/styles.ts
```

### Moves (26 arquivos)

| De | Para |
|----|------|
| `src/components/Layout/index.tsx` | `src/homepage/components/Layout/index.tsx` |
| `src/components/Header/index.tsx` | `src/homepage/components/Header/index.tsx` |
| `src/components/Footer/index.tsx` | `src/homepage/components/Footer/index.tsx` |
| `src/components/Home/CopyCommandButton.tsx` | `src/homepage/components/Home/CopyCommandButton.tsx` |
| `src/components/Home/HomeIntro/index.tsx` | `src/homepage/components/Home/HomeIntro/index.tsx` |
| `src/components/Home/HomeFeatures/index.tsx` | `src/homepage/components/Home/HomeFeatures/index.tsx` |
| `src/components/Home/HomeFeatures/icons.tsx` | `src/homepage/components/Home/HomeFeatures/icons.tsx` |
| `src/components/Home/HomeHowToUse/index.tsx` | `src/homepage/components/Home/HomeHowToUse/index.tsx` |
| `src/components/Home/HomeCommands/index.tsx` | `src/homepage/components/Home/HomeCommands/index.tsx` |
| `src/components/Home/HomeMetrics/index.tsx` | `src/homepage/components/Home/HomeMetrics/index.tsx` |
| `src/hooks/useInView.ts` | `src/homepage/hooks/useInView.ts` |
| `src/hooks/useCountUp.ts` | `src/homepage/hooks/useCountUp.ts` |
| `src/hooks/useCopyCommand.ts` | `src/homepage/hooks/useCopyCommand.ts` |
| `src/i18n/LanguageContext.tsx` | `src/homepage/i18n/LanguageContext.tsx` |
| `src/i18n/LanguageContext.test.tsx` | `src/homepage/i18n/LanguageContext.test.tsx` |
| `src/i18n/translations.ts` | `src/homepage/i18n/translations.ts` |
| `src/i18n/translations.test.ts` | `src/homepage/i18n/translations.test.ts` |
| `src/ui/styles/Pages/home/styles.ts` | `src/homepage/styles/Pages/home/styles.ts` |
| `src/ui/styles/Pages/home/intro.ts` | `src/homepage/styles/Pages/home/intro.ts` |
| `src/ui/styles/Pages/home/features.ts` | `src/homepage/styles/Pages/home/features.ts` |
| `src/ui/styles/Pages/home/howToUse.ts` | `src/homepage/styles/Pages/home/howToUse.ts` |
| `src/ui/styles/Pages/home/commands.ts` | `src/homepage/styles/Pages/home/commands.ts` |
| `src/ui/styles/Pages/home/metrics.ts` | `src/homepage/styles/Pages/home/metrics.ts` |
| `src/ui/styles/Components/Header/styles.ts` | `src/homepage/styles/Components/Header/styles.ts` |
| `src/ui/styles/Components/Footer/styles.ts` | `src/homepage/styles/Components/Footer/styles.ts` |
| `src/ui/styles/Components/Layout/styles.ts` | `src/homepage/styles/Components/Layout/styles.ts` |

### Imports a atualizar

Nos arquivos movidos e nos 2 pontos de fiação, substituir prefixos:

| De | Para |
|----|------|
| `@/components/Home/…` | `@/homepage/components/Home/…` |
| `@/components/Layout` | `@/homepage/components/Layout` |
| `@/components/Header` / `@/components/Footer` | `@/homepage/components/Header` / `Footer` (se referenciados) |
| `@/hooks/…` | `@/homepage/hooks/…` |
| `@/i18n/…` | `@/homepage/i18n/…` |
| `@/ui/styles/Pages/home/…` | `@/homepage/styles/Pages/home/…` |
| `@/ui/styles/Components/{Header,Footer,Layout}/styles` | `@/homepage/styles/Components/{Header,Footer,Layout}/styles` |

**Permanecem no lugar** (compartilhados, não excluíveis):
- `src/config/site.ts` (`siteConfig` — usado também por `SEO` e `Links`)
- `src/components/SEO/` e `src/components/Links/`
- `src/utils/functions/getDate.ts` (util genérico pré-existente com teste próprio)
- Componentes base `src/components/ui/` e estilos correspondentes em `src/ui/styles/Components/{Button,Input,Modal,Spinner,Toast}/`

### Fiação externa

Dois arquivos referenciam o pacote e são **atualizados** nesta consolidação (para apontar para `src/homepage`), e **revertidos** na exclusão:

- `src/pages/_app.tsx` — importa `Layout` e `LanguageProvider` do novo caminho.
- `src/pages/index.tsx` — importa as 5 seções do novo caminho.

## Guia interno `src/homepage/README.md`

Documento em português (idioma do projeto). Estrutura em ordem, com a **exclusão como último passo**:

1. **O que é este pacote** — mapa de arquivos (tabela curta) e o que ele entrega (header com scrollspy, footer, 5 seções, i18n pt/en, hooks).
2. **Passos anteriores (faça antes de excluir)**:
   - Configurar `src/config/site.ts` (nome, descrição, autor, url, themeColor).
   - Revisar textos de SEO em `src/components/SEO/seoTexts.ts`.
   - Ajustar tema em `src/ui/styles/theme.ts` (cores, breaks, raios, espaçamentos).
   - Se quiser reaproveitar i18n ou hooks, extraí-los de `src/homepage/i18n` e `src/homepage/hooks` para o caminho desejado **antes** de excluir.
3. **Último passo: excluir o layout**:
   - Apagar a pasta: `rm -rf src/homepage` (ou deletar pelo editor).
   - Reverter `src/pages/_app.tsx`: remover imports e wrappers `Layout` + `LanguageProvider`, renderizando `<Component {...pageProps} />` direto no `ToastProvider` (antes/depois no guia).
   - Reverter `src/pages/index.tsx`: placeholder `<h1>home page</h1>` (antes/depois no guia).
   - Reverter `src/ui/styles/GlobalStyles.ts`: remover bloco `html { scroll-behavior: smooth; }` + `@media (prefers-reduced-motion: reduce)` (antes/depois no guia).
   - Verificar: `npm run check` · `npm run typecheck` · `npm test` · `npm run build`.
4. **Estado resultante** — `/login` e `/dashboard` renderizam sem Header/Footer/Layout (minimalista, pronto para o usuário construir o próprio layout). `siteConfig`, SEO, tema e componentes base permanecem.

## Estado pós-exclusão (conteúdo do guia, pré-escrito na implementação)

- `_app.tsx` (resultado): `SerwistProvider > SessionProvider > ThemeProvider > GlobalStyles > ToastProvider > <Component {...pageProps} />`.
- `index.tsx` (resultado): `SEO` + `<h1>home page</h1>`.
- `GlobalStyles.ts` (resultado): sem o bloco de scroll/reduced-motion adicionado na homepage.

## Fora de escopo (non-goals)

- **Sem** script de remoção (`scripts/remove-homepage.mjs`).
- **Sem** alterações em `siteConfig`, SEO, tema ou componentes base.
- **Sem** novas dependências.
- `getDate.ts` não é excluído (pré-existente e genérico).

## Verificação

- `npm run check` sem erros.
- `npm run typecheck` sem erros.
- `npm test`: 24 testes passando (9 de i18n movem de pasta e continuam executando).
- `npm run build` concluído; `/`, `/login`, `/dashboard` respondem 200.
- Inspeção: nenhum import externo aponta para o antigo caminho (`src/components/Home`, `src/i18n`, `src/hooks`, `src/ui/styles/Pages/home`, `src/ui/styles/Components/Header|Footer|Layout`) fora de `src/homepage` e dos 2 pontos de fiação.

## Nota de git

Por preferência explícita do usuário, nenhuma ação de git será executada sem solicitação (sem commit/push nesta etapa).
