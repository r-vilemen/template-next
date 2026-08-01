# Remoção do Layout de Exemplo por Clique (dev mode) — Design

**Data:** 2026-08-01
**Escopo:** `src/homepage/` (badge), `src/pages/api/remove-homepage.ts` (nova rota), snapshots de reversão, testes e docs.

## Contexto

O layout de exemplo foi consolidado em `src/homepage/` com guia de remoção manual (`README.md` raiz e interno). Este design adiciona a **remoção automática por clique**: um badge visível somente em desenvolvimento que, ao ser confirmado, apaga `src/homepage/` e reverte a fiação dos 3 arquivos tocados pelo layout — sem o usuário editar nada manualmente.

Limitação técnica conhecida: um navegador não apaga arquivos locais. A remoção é disparada por `POST` a uma rota de API local que executa as operações de filesystem no servidor. Por isso a rota **recusa em produção** (403).

## Objetivos

- Um clique + confirmação no layout removem o pacote e revertem `_app.tsx`, `index.tsx` e `GlobalStyles.ts`.
- Seguro: a rota é inerte em produção e exige método `POST`.
- O template fica 100% limpo: a rota de API se auto-apaga após a remoção.
- Componentes UI existentes reutilizados (`Modal`, `Button`, `Toast`, `Spinner`).
- Sem mudanças em `package.json` (nenhum script CLI).

## Não-objetivos

- Nenhum script CLI (`npm run remove:homepage`). O mecanismo é o clique na UI.
- Nenhuma remoção em produção (rota recusa 403).
- Nenhuma alteração em `src/config/site.ts`, SEO, tema, `src/components/ui/`, `src/components/Links/` ou `src/utils/`.

## Arquitetura

### 1. Componente `RemoveLayoutBadge`

**Arquivo:** `src/homepage/components/Layout/RemoveLayoutBadge.tsx` (novo)

- Renderizado pelo `Layout` (`src/homepage/components/Layout/index.tsx`) para aparecer em `/`, `/login` e `/dashboard`.
- Pill flutuante fixo (canto inferior direito), com texto curto (ex.: "Remover layout de exemplo").
- Visibilidade controlada por prop opcional `enabled?: boolean`, com default `process.env.NODE_ENV === "development"`. A prop permite testes (em Vitest `NODE_ENV` é `"test"`).
- Fluxo:
  1. Clique no pill → abre `Modal` (`@/components/ui/Modal`, título "Remover layout de exemplo") com aviso: apaga `src/homepage/` e reverte `_app.tsx`, `index.tsx` e `GlobalStyles.ts`.
  2. Botões **Cancelar** (fecha o modal) e **Remover e limpar** (primário, com `loading` → `Button loading` + `Spinner`).
  3. Confirmar → `fetch("/api/remove-homepage", { method: "POST" })`.
  4. Sucesso → `useToast().showToast("Layout de exemplo removido. Recarregue a página.", "success")` e fecha o modal.
  5. Erro → `showToast("Falha ao remover. Tente novamente.", "error")`, mantém o modal aberto e desativa o `loading` (botão reabilitado).
- Estilos: novo `src/homepage/styles/Components/Layout/RemoveLayoutBadge.styles.ts`, seguindo o padrão do projeto (estilos centralizados em `styles/Components/<Componente>/`, styled-components, tema existente). Reaproveita tokens de `theme.sizes`/`theme.colors`.

### 2. Rota `POST /api/remove-homepage`

**Arquivo:** `src/pages/api/remove-homepage.ts` (novo)

- Assinatura: `export default async function handler(req: NextApiRequest, res: NextApiResponse)`.
- Guardas, nesta ordem:
  1. `req.method !== "POST"` → `405 { success: false }`.
  2. `process.env.NODE_ENV !== "development"` → `403 { success: false }` (segurança: a rota não existe em produção, mas a guarda reforça).
- Caminhos base: `process.cwd()` (raiz do projeto).
- Rotina de remoção (ordem importa: **reverter antes de apagar** para não quebrar o dev server):
  1. Reescreve os 3 arquivos de fiação com os snapshots placeholder (UTF-8, LF, sem BOM) via `fs.writeFileSync(path, content, "utf8")`:
     - `src/pages/_app.tsx` → snapshot A
     - `src/pages/index.tsx` → snapshot B
     - `src/ui/styles/GlobalStyles.ts` → snapshot C
  2. `fs.rmSync(path.join(cwd, "src/homepage"), { recursive: true, force: true })`.
  3. Auto-remoção da rota: `fs.unlinkSync(__filename)` em `try/catch` (Windows pode falhar com EPERM se o arquivo estiver em uso; falha não invalida o sucesso).
- Resposta: `200 { success: true }` no fim; em qualquer exceção → `500 { success: false, error: string }`.
- Idempotente: se `src/homepage` já não existir, reverte e responde sucesso.

### 3. Snapshots embutidos na rota

Constantes no próprio `remove-homepage.ts` (snapshot, não regex), recuperadas do histórico git pré-layout:

**Snapshot A — `src/pages/_app.tsx`** (sem `Layout` e sem `LanguageProvider`; `ToastProvider` envolve `Component` direto, pois `@/components/Layout` original não existe mais):

```tsx
import { SerwistProvider } from "@serwist/turbopack/react";
import type { AppProps } from "next/app";
import { Lexend_Deca, Montserrat } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "styled-components";
import { ToastProvider } from "@/components/ui/Toast";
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
            <ToastProvider>
              <Component {...pageProps} />
            </ToastProvider>
          </ThemeProvider>
        </div>
      </SessionProvider>
    </SerwistProvider>
  );
}
```

**Snapshot B — `src/pages/index.tsx`** (placeholder original):

```tsx
import SEO from "@/components/SEO";
import { HomePageTextsSEO } from "@/components/SEO/seoTexts";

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

**Snapshot C — `src/ui/styles/GlobalStyles.ts`** (original, sem `html { scroll-behavior: smooth }` e sem o bloco `@media (prefers-reduced-motion)`):

```tsx
import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.primary};
    background-color: ${({ theme }) => theme.colors.backgrounds.tertiary};
    color: ${({ theme }) => theme.colors.text.tertiary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    cursor: pointer;

    :disabled {
      cursor: not-allowed;
    }
  }

  ::-webkit-scrollbar {
    width: 5px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.backgrounds.primary};
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(
      100deg,
      ${({ theme }) => theme.colors.backgrounds.primary} 20%,
      ${({ theme }) => theme.colors.backgrounds.quaternary} 50%,
      ${({ theme }) => theme.colors.backgrounds.quaternary} 100%
    );
    border-radius: 20px;
  }

  ::-moz-selection {
    color: ${({ theme }) => theme.colors.text.quaternary};
    background: ${({ theme }) => theme.colors.backgrounds.quaternary};
  }

  ::selection {
    color: ${({ theme }) => theme.colors.text.quaternary};
    background: ${({ theme }) => theme.colors.backgrounds.quaternary};
  }
`;

export default GlobalStyles;
```

> Os snapshots B e C são idênticos ao estado `9ef970d^` (pré-fiação do layout). O snapshot A difere do `9ef970d^` apenas por remover `Layout` e envolver `Component` direto no `ToastProvider`.

## Fluxo de dados

```
[badge clicado] → [Modal] → [Confirmar]
  → POST /api/remove-homepage (dev)
    → rewrites _app.tsx, index.tsx, GlobalStyles.ts
    → rm -rf src/homepage
    → unlink próprio arquivo da rota
  → { success: true } → Toast sucesso → usuário recarrega a página
```

## Tratamento de erro

- Guarda 405/403 → respostas JSON com `success: false`.
- Exceção em qualquer passo da rotina → `500 { success: false, error }`, nada é meio-apagado de forma silenciosa: se uma escrita falhar, o `try/catch` captura antes do `rm` da pasta (a rotina é sequencial).
- `unlinkSync(__filename)` em `try/catch` próprio — falha de auto-remoção não vira erro para o cliente.
- No front: erro → Toast de erro e botão reabilitado.

## Testes

**Novo:** `src/homepage/components/Layout/RemoveLayoutBadge.test.tsx` (Vitest + Testing Library, jsdom, seguindo o padrão de `src/homepage/i18n/LanguageContext.test.tsx`):

1. Com `enabled={false}` (fora de dev) → nada renderiza.
2. Com `enabled={true}` → pill visível; clique abre o modal com título e aviso.
3. Cancelar fecha o modal e **não** chama `fetch`.
4. Confirmar chama `fetch("/api/remove-homepage", { method: "POST" })` e, em sucesso, dispara toast.
5. Erro da API → toast de erro (fetch rejeitado ou `success: false`).

Mock de `fetch` via `vi.stubGlobal("fetch", ...)`. `useToast` requer o `ToastProvider` no teste.

**Regressão:** `npm run check` · `npm run typecheck` · `npm test` (24 testes existentes + novos).

## Documentação

- **`src/homepage/README.md`** — nova subseção "Remoção automática (clique)" antes do "Como excluir": no `npm run dev`, clique no badge no canto inferior direito e confirme; tudo é revertido/removido automaticamente; recarregue a página. Os passos manuais continuam como fallback.
- **`README.md` (raiz)** — mencionar a alternativa automática na seção "🧹 Removendo o layout de exemplo (homepage)".

## Estado final esperado

Após confirmar no badge: `src/homepage/` e `src/pages/api/remove-homepage.ts` não existem; `_app.tsx`, `index.tsx` e `GlobalStyles.ts` com os snapshots; `check`/`typecheck`/`test`/`build` passando; `/login` e `/dashboard` sem Header/Footer/Layout.

## Fora de escopo

- Scripts CLI, middlewares, custom server.
- Remoção em produção ou via ambiente real (apenas dev).
- Mudanças no tema, SEO, config ou componentes base.
