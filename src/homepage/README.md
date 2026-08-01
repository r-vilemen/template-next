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

## Remover com um clique (apenas em dev)

Rodando `npm run dev`, aparece no canto inferior direito o botão
**Remover layout de exemplo**. Ao clicar, um modal de confirmação exige a ação
explícita **Remover e limpar** antes de apagar — para evitar exclusão acidental.

O botão dispara `POST /api/remove-homepage`, que:

1. Reverte `src/pages/_app.tsx`, `src/pages/index.tsx` e
   `src/ui/styles/GlobalStyles.ts` para o estado placeholder;
2. Apaga a pasta `src/homepage`;
3. Apaga a própria rota (`src/pages/api/remove-homepage.ts`).

A rota só responde em desenvolvimento (`NODE_ENV === "development"`); em
produção ela retorna `403`, e o badge fica oculto fora do dev mode.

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
