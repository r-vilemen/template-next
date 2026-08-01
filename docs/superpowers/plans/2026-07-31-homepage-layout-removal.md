# Consolidação do Layout de Exemplo em `src/homepage` — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Consolidar todo o layout de exemplo (Header, Footer, Layout, 5 seções da homepage, i18n, hooks e estilos) em uma pasta única `src/homepage/` com um guia interno (`README.md`) que posiciona a exclusão como **último passo** de personalização, permitindo ao usuário final remover o layout com facilidade.

**Architecture:** Move puramente mecânico (26 arquivos) para `src/homepage/` espelhando a estrutura atual (`components/`, `hooks/`, `i18n/`, `styles/`), com atualização apenas dos prefixos de import `@/… → @/homepage/…`. Imports relativos (`../Footer`, `../CopyCommandButton`, `./styles`) sobrevivem ao move. Três pontos de fiação: `src/pages/_app.tsx` e `src/pages/index.tsx` são atualizados para apontar para o pacote; `src/ui/styles/GlobalStyles.ts` é revertido **somente na exclusão** (documentado no guia). Nenhuma dependência nova, nenhum script de remoção, `siteConfig`/SEO/tema/base components permanecem no lugar.

**Tech Stack:** Next.js 16 (Pages Router), React 19, styled-components 6, TypeScript, Vitest 4, Biome 2.

**Git:** Por preferência explícita do usuário, **nenhuma ação de git** (commit/push) será executada sem autorização. A Task 6 (commit) é opcional e só ocorre se o usuário solicitar.

**Estado inicial conhecido:**
- Working tree contém correções de links **não commitadas** em `src/components/Footer/index.tsx` e `src/i18n/translations.ts` (https://github.com/r-vilemen/template-next). Os moves preservam esse conteúdo — não são perdidos.
- `docs/superpowers/plans/` e `docs/superpowers/specs/` estão untracked (fora do escopo).
- Baseline: `npm run check` ✓, `npm run typecheck` ✓, `npm test` → 24 testes passando.

**Referência:** Spec `docs/superpowers/specs/2026-07-31-homepage-layout-removal-design.md`.

---

### Task 1: Mover arquivos para `src/homepage/`

**Files:**
- Mover: 26 arquivos (tabela abaixo) das pastas atuais para `src/homepage/…`
- Remover: pastas vazias deixadas para trás

- [ ] **Step 1: Criar a estrutura de pastas de `src/homepage/`**

Run (PowerShell, na raiz do projeto):

```powershell
$dirs = @(
  "src/homepage/components/Layout",
  "src/homepage/components/Header",
  "src/homepage/components/Footer",
  "src/homepage/components/Home/HomeIntro",
  "src/homepage/components/Home/HomeFeatures",
  "src/homepage/components/Home/HomeHowToUse",
  "src/homepage/components/Home/HomeCommands",
  "src/homepage/components/Home/HomeMetrics",
  "src/homepage/hooks",
  "src/homepage/i18n",
  "src/homepage/styles/Pages/home",
  "src/homepage/styles/Components/Header",
  "src/homepage/styles/Components/Footer",
  "src/homepage/styles/Components/Layout"
)
$dirs | ForEach-Object { New-Item -ItemType Directory -Force -Path $_ | Out-Null }
```

Expected: 14 pastas criadas (verificar com `Get-ChildItem src/homepage -Recurse -Directory`).

- [ ] **Step 2: Mover os 26 arquivos**

```powershell
$moves = @{
  "src/components/Layout/index.tsx" = "src/homepage/components/Layout/index.tsx";
  "src/components/Header/index.tsx" = "src/homepage/components/Header/index.tsx";
  "src/components/Footer/index.tsx" = "src/homepage/components/Footer/index.tsx";
  "src/components/Home/CopyCommandButton.tsx" = "src/homepage/components/Home/CopyCommandButton.tsx";
  "src/components/Home/HomeIntro/index.tsx" = "src/homepage/components/Home/HomeIntro/index.tsx";
  "src/components/Home/HomeFeatures/index.tsx" = "src/homepage/components/Home/HomeFeatures/index.tsx";
  "src/components/Home/HomeFeatures/icons.tsx" = "src/homepage/components/Home/HomeFeatures/icons.tsx";
  "src/components/Home/HomeHowToUse/index.tsx" = "src/homepage/components/Home/HomeHowToUse/index.tsx";
  "src/components/Home/HomeCommands/index.tsx" = "src/homepage/components/Home/HomeCommands/index.tsx";
  "src/components/Home/HomeMetrics/index.tsx" = "src/homepage/components/Home/HomeMetrics/index.tsx";
  "src/hooks/useInView.ts" = "src/homepage/hooks/useInView.ts";
  "src/hooks/useCountUp.ts" = "src/homepage/hooks/useCountUp.ts";
  "src/hooks/useCopyCommand.ts" = "src/homepage/hooks/useCopyCommand.ts";
  "src/i18n/LanguageContext.tsx" = "src/homepage/i18n/LanguageContext.tsx";
  "src/i18n/LanguageContext.test.tsx" = "src/homepage/i18n/LanguageContext.test.tsx";
  "src/i18n/translations.ts" = "src/homepage/i18n/translations.ts";
  "src/i18n/translations.test.ts" = "src/homepage/i18n/translations.test.ts";
  "src/ui/styles/Pages/home/styles.ts" = "src/homepage/styles/Pages/home/styles.ts";
  "src/ui/styles/Pages/home/intro.ts" = "src/homepage/styles/Pages/home/intro.ts";
  "src/ui/styles/Pages/home/features.ts" = "src/homepage/styles/Pages/home/features.ts";
  "src/ui/styles/Pages/home/howToUse.ts" = "src/homepage/styles/Pages/home/howToUse.ts";
  "src/ui/styles/Pages/home/commands.ts" = "src/homepage/styles/Pages/home/commands.ts";
  "src/ui/styles/Pages/home/metrics.ts" = "src/homepage/styles/Pages/home/metrics.ts";
  "src/ui/styles/Components/Header/styles.ts" = "src/homepage/styles/Components/Header/styles.ts";
  "src/ui/styles/Components/Footer/styles.ts" = "src/homepage/styles/Components/Footer/styles.ts";
  "src/ui/styles/Components/Layout/styles.ts" = "src/homepage/styles/Components/Layout/styles.ts"
}
$moves.GetEnumerator() | ForEach-Object { Move-Item -LiteralPath $_.Key -Destination $_.Value }
```

Expected: 26 arquivos movidos. As correções de links não commitadas em `Footer/index.tsx` e `translations.ts` **viajam junto** (Move-Item preserva conteúdo).

- [ ] **Step 3: Remover pastas vazias deixadas para trás**

```powershell
Remove-Item -Recurse -Force "src/components/Home", "src/components/Header", "src/components/Footer", "src/components/Layout", "src/hooks", "src/i18n", "src/ui/styles/Pages", "src/ui/styles/Components/Header", "src/ui/styles/Components/Footer", "src/ui/styles/Components/Layout"
```

Expected: essas 10 pastas não existem mais. **Cuidado:** NÃO remover `src/ui/styles/Components` (ainda contém Button, Input, Modal, Spinner, Toast), nem `src/config`, `src/components/SEO`, `src/components/Links`, `src/components/ui`, `src/utils`.

- [ ] **Step 4: Confirmar estrutura resultante**

Run: `Get-ChildItem src/homepage -Recurse -File | Select-Object -ExpandProperty FullName`

Expected: 26 arquivos em `src/homepage/`, sem arquivos órfãos nas pastas antigas (`Test-Path src/hooks` → `False`, etc.).

- [ ] **Step 5: Commit (somente se o usuário autorizar)** — ver Task 6.

---

### Task 2: Atualizar imports para o novo caminho

**Files:**
- Modify: 10 arquivos dentro de `src/homepage/` (que usam imports absolutos `@/…`)
- Modify: `src/pages/_app.tsx`
- Modify: `src/pages/index.tsx`

Regra geral: nos arquivos movidos, `@/components/Layout|Header|Footer|Home`, `@/hooks/`, `@/i18n/`, `@/ui/styles/Pages/home/` e `@/ui/styles/Components/{Header,Footer,Layout}/styles` viram `@/homepage/…`. `@/config/site` e `@/utils/functions/getDate` **permanecem**.

- [ ] **Step 1: Aplicar os replacements nos arquivos movidos**

Run (PowerShell, na raiz do projeto):

```powershell
$files = Get-ChildItem src/homepage -Recurse -File -Include *.ts, *.tsx
foreach ($f in $files) {
  $c = Get-Content $f.FullName -Raw
  $c = $c -replace '@/i18n/LanguageContext', '@/homepage/i18n/LanguageContext'
  $c = $c -replace '@/hooks/', '@/homepage/hooks/'
  $c = $c -replace '@/ui/styles/Components/(Header|Footer|Layout)/styles', '@/homepage/styles/Components/$1/styles'
  $c = $c -replace '@/ui/styles/Pages/home/', '@/homepage/styles/Pages/home/'
  Set-Content -LiteralPath $f.FullName -Value $c -NoNewline
}
```

Nota: as strings de substituição usam aspas simples para que `$1` seja interpretado pelo .NET regex (grupo), não como variável PowerShell. `-NoNewline` preserva o conteúdo exato (line endings inalterados).

Expected: nos arquivos que importam, o prefixo `@/…` aponta para `@/homepage/…`. Verificar exemplos:
- `src/homepage/components/Header/index.tsx` → `@/homepage/i18n/LanguageContext` e `@/homepage/styles/Components/Header/styles`
- `src/homepage/components/Home/HomeMetrics/index.tsx` → `@/homepage/hooks/useCountUp`, `@/homepage/hooks/useInView`, `@/homepage/styles/Pages/home/metrics`
- `src/homepage/components/Home/HomeIntro/index.tsx` → mantém `@/config/site` intocado
- `src/homepage/components/Footer/index.tsx` → mantém `@/utils/functions/getDate` intocado

- [ ] **Step 2: Atualizar `src/pages/_app.tsx`**

```powershell
$c = Get-Content src/pages/_app.tsx -Raw
$c = $c -replace '@/components/Layout', '@/homepage/components/Layout'
$c = $c -replace '@/i18n/LanguageContext', '@/homepage/i18n/LanguageContext'
Set-Content -LiteralPath src/pages/_app.tsx -Value $c -NoNewline
```

Expected: linhas 6 e 8 passam a importar de `@/homepage/components/Layout` e `@/homepage/i18n/LanguageContext`.

- [ ] **Step 3: Atualizar `src/pages/index.tsx`**

```powershell
$c = Get-Content src/pages/index.tsx -Raw
$c = $c -replace '@/components/Home/', '@/homepage/components/Home/'
Set-Content -LiteralPath src/pages/index.tsx -Value $c -NoNewline
```

Expected: os 5 imports das seções passam a `@/homepage/components/Home/…`.

- [ ] **Step 4: Commit (somente se o usuário autorizar)** — ver Task 6.

---

### Task 3: Verificar a consolidação

- [ ] **Step 1: Normalizar line endings e formatar**

Run: `npx biome check --write src/homepage src/pages/_app.tsx src/pages/index.tsx`
Expected: sem erros (pode "fixar" CRLF→LF; sem conteúdo alterado).

- [ ] **Step 2: Rodar as verificações**

Run: `npm run check`
Expected: sem erros (biome sobre 100% dos arquivos).

Run: `npm run typecheck`
Expected: sem erros (imports resolvidos — comprova que todos os caminhos foram atualizados).

Run: `npm test`
Expected: 24 testes passando (9 de i18n agora em `src/homepage/i18n/`; Vitest varre `src/` inteiro).

- [ ] **Step 3: Confirmar que não há imports órfãos**

Run: `rg "@/components/Home|@/i18n/|@/hooks/|@/ui/styles/Pages/home|@/ui/styles/Components/(Header|Footer|Layout)" src --glob "!src/homepage/**"`

Expected: **nenhuma correspondência** fora de `src/homepage`. Se houver, corrigir o arquivo apontado (voltar à Task 2).

- [ ] **Step 4: Confirmar pastas antigas removidas**

Run: `Test-Path src/hooks; Test-Path src/i18n; Test-Path "src/ui/styles/Pages"; Test-Path src/components/Home`

Expected: `False` quatro vezes.

- [ ] **Step 5: Commit (somente se o usuário autorizar)** — ver Task 6.

---

### Task 4: Escrever o guia `src/homepage/README.md`

**Files:**
- Create: `src/homepage/README.md`

- [ ] **Step 1: Criar o arquivo com o conteúdo completo abaixo**

```markdown
# Layout de exemplo (homepage)

Este pacote contém o layout de exemplo entregue pelo template: header fixo com
scrollspy, footer com ano dinâmico, página inicial com 5 seções (Intro,
Features, Como usar, Comandos, Métricas), i18n leve pt/en e hooks auxiliares
(`useInView`, `useCountUp`, `useCopyCommand`).

## Estrutura

| Caminho | Conteúdo |
|---------|----------|
| `components/Header` | Header fixo com scrollspy, toggle PT/EN e menu mobile |
| `components/Footer` | Footer com colunas, links e ano dinâmico |
| `components/Layout` | Wrapper que monta Header + main + Footer |
| `components/Home` | As 5 seções da homepage + botão de copiar comando |
| `i18n` | `LanguageProvider` + dicionários pt/en + testes |
| `hooks` | `useInView`, `useCountUp`, `useCopyCommand` |
| `styles` | Estilos do layout (componentes + páginas da home) |

## Passos anteriores (faça antes de excluir)

> A exclusão é o **último passo**. Faça os itens abaixo na ordem para não
> deixar o projeto pela metade.

1. **Configure o projeto** em `src/config/site.ts` — nome, descrição, autor,
   `url` e `themeColor`. Header, Footer e a seção Intro leem `siteConfig`.
2. **Revise os textos de SEO** em `src/components/SEO/seoTexts.ts` (title,
   description, keywords, author, url).
3. **Ajuste o tema** em `src/ui/styles/theme.ts` — cores, breaks, raios e
   espaçamentos usados pelas seções.
4. **Se quiser reaproveitar i18n ou hooks**, copie `src/homepage/i18n` e
   `src/homepage/hooks` para os caminhos desejados **antes** de excluir e
   atualize os imports no seu código.
5. **Verifique** que tudo funciona antes de seguir:
   `npm run check` · `npm run typecheck` · `npm test` · `npm run dev`

## Último passo: excluir o layout

1. **Apague a pasta:**

```bash
rm -rf src/homepage
```

2. **Reverta `src/pages/_app.tsx`** — remova o `Layout` e o `LanguageProvider`:

De:

```tsx
import Layout from "@/homepage/components/Layout";
import { ToastProvider } from "@/components/ui/Toast";
import { LanguageProvider } from "@/homepage/i18n/LanguageContext";
// ...
<LanguageProvider>
  <ToastProvider>
    <Layout>
      <Component {...pageProps} />
    </Layout>
  </ToastProvider>
</LanguageProvider>
```

Para:

```tsx
import { ToastProvider } from "@/components/ui/Toast";
// ...
<ToastProvider>
  <Component {...pageProps} />
</ToastProvider>
```

3. **Reverta `src/pages/index.tsx`** — volte ao placeholder:

De: imports de `@/homepage/components/Home/…` e as 5 seções `<HomeIntro />`,
`<HomeFeatures />`, `<HomeHowToUse />`, `<HomeCommands />`, `<HomeMetrics />`.

Para:

```tsx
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

      <h1>home page</h1>
    </div>
  );
}
```

4. **Reverta `src/ui/styles/GlobalStyles.ts`** — remova o bloco de scroll suave
   e `prefers-reduced-motion` (adicionado junto com o layout):

Remova:

```css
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

5. **Verifique:**

```bash
npm run check
npm run typecheck
npm test
npm run build
```

## Estado resultante

Sem este pacote, `/login` e `/dashboard` renderizam sem Header/Footer/Layout —
um estado minimalista, pronto para você construir o seu próprio layout.

Permanecem intactos: `src/config/site.ts`, `src/components/SEO/`,
`src/components/Links/`, `src/components/ui/` (Button, Input, Modal, Spinner,
Toast), `src/ui/styles/theme.ts`, `src/ui/styles/GlobalStyles.ts` e
`src/utils/functions/getDate.ts`.
```

- [ ] **Step 2: Validar o arquivo**

Run: `Get-Content src/homepage/README.md -TotalCount 5`
Expected: cabeçalho `# Layout de exemplo (homepage)` presente.

- [ ] **Step 3: Commit (somente se o usuário autorizar)** — ver Task 6.

---

### Task 5: Verificação final (full + build + smoke)

- [ ] **Step 1: Verificações estáticas e testes**

Run: `npm run check`
Expected: sem erros.

Run: `npm run typecheck`
Expected: sem erros.

Run: `npm test`
Expected: 24 testes passando.

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: build concluído; rota `/` estática (○) gerada.

- [ ] **Step 3: Smoke test (servidor de produção)**

Run:

```powershell
$job = Start-Job -ScriptBlock { Set-Location "C:\Projetos\Trabalhos\template-next"; npm run start -- -p 3111 }
Start-Sleep -Seconds 6
try {
  $resp = Invoke-WebRequest -Uri "http://localhost:3111/" -UseBasicParsing
  $login = Invoke-WebRequest -Uri "http://localhost:3111/login" -UseBasicParsing
  $dash = Invoke-WebRequest -Uri "http://localhost:3111/dashboard" -UseBasicParsing
  "home=$($resp.StatusCode) login=$($login.StatusCode) dash=$($dash.StatusCode)"
  "sections_present=$($resp.Content -match 'id=\"features\"' -and $resp.Content -match 'id=\"metrics\"')"
} finally { Stop-Job $job; Remove-Job $job }
```

Expected: `home=200 login=200 dash=200` e `sections_present=True` — a homepage renderiza as seções a partir de `src/homepage`.

- [ ] **Step 4: Commit (somente se o usuário autorizar)** — ver Task 6.

---

### Task 6: Commit (opcional — somente com autorização do usuário)

> Esta task **não** é executada automaticamente. O usuário foi explícito: nenhuma
> ação de git sem solicitação. Ao final da Task 5, perguntar se deseja commit.

**Se autorizado**, fazer em **um único commit** (move + imports + guia):

```bash
git add src/homepage src/pages/_app.tsx src/pages/index.tsx
git rm -r --cached 2>/dev/null  # noop; não necessário
git add -A src/components/Home src/components/Header src/components/Footer src/components/Layout src/hooks src/i18n src/ui/styles/Pages src/ui/styles/Components/Header src/ui/styles/Components/Footer src/ui/styles/Components/Layout
git commit -m "refactor: consolidate template homepage layout into src/homepage with removal guide"
```

Nota: o `git add` cobre os arquivos novos (`src/homepage/**`) e as deleções
(`src/components/**`, `src/hooks`, `src/i18n`, `src/ui/styles/…`), incluindo as
correções de links pendentes que viajaram nos arquivos movidos. A mensagem e o
escopo do commit devem ser confirmados com o usuário no momento.

---

## Self-Review

**1. Cobertura da spec:**
- Consolidar 26 arquivos em `src/homepage/` → Task 1 (tabela idêntica à spec). ✓
- Atualizar imports (`@/… → @/homepage/…`) em movidos + 2 fiações → Task 2. ✓
- `_app.tsx` e `index.tsx` atualizados (não revertidos nesta etapa) → Task 2. ✓
- Guia interno com exclusão como último passo → Task 4 (passos anteriores 1–5, último passo rm + 3 reversões + verificação + estado resultante). ✓
- `GlobalStyles.ts` reversão documentada (antes/depois) → Task 4. ✓
- Não remover `siteConfig`, SEO, Links, ui, getDate, theme, GlobalStyles → Task 1 Step 3 + Task 4. ✓
- Sem scripts de remoção, sem dependências novas → não há task. ✓
- Verificação (check/typecheck/test/build/smoke + grep órfãos) → Tasks 3 e 5. ✓
- Spec “Nota de git” → cabeçalho do plano + Task 6. ✓

**2. Placeholder scan:** Todos os passos têm comandos ou conteúdo completo; o README (Task 4) é fornecido integralmente; sem “TBD/TODO”. Única dependência externa mencionada é o estado atual do working tree (documentado no cabeçalho). ✓

**3. Consistência de tipos/caminhos:** Os paths de origem/destino batem com a árvore da spec (26 arquivos). `@/homepage/styles/Components/$1/styles` casa Header|Footer|Layout. Nenhuma renomeação de símbolo — apenas move de arquivo, então assinaturas (`useLanguage`, `t(key)` de topo, hooks) ficam idênticas. ✓
