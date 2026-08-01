# Remoção do Layout por Clique (dev mode) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adicionar um badge clicável (somente em desenvolvimento) que, após confirmação em um modal, apaga `src/homepage/` e reverte automaticamente `_app.tsx`, `index.tsx` e `GlobalStyles.ts`, auto-removendo a própria rota de API.

**Architecture:** Badge `RemoveLayoutBadge` renderizado pelo `Layout` (visível com `process.env.NODE_ENV === "development"`, testável via prop `enabled`). Ao confirmar, `POST /api/remove-homepage` executa, em ordem: (1) reescreve os 3 arquivos de fiação com snapshots placeholder embutidos; (2) `rm -rf src/homepage`; (3) auto-apaga `src/pages/api/remove-homepage.ts`. A rota recusa `405` (método) e `403` (fora de dev). Snapshots do `GlobalStyles.ts` e `_app.tsx` precisam escapar `${` como `\${` por serem embutidos em template literals.

**Tech Stack:** Next.js 16 (Pages Router + Turbopack), React 19, styled-components 6, Vitest 4 + Testing Library (jsdom), Biome 2, Node ≥24.

**Git:** Nenhuma ação de git (commit/push) sem autorização explícita. Task 6 (commit) é opcional.

**Referência:** Spec `docs/superpowers/specs/2026-08-01-homepage-removal-button-design.md`.

**Segurança (importante para quem executa):** NUNCA disparar a rota real de remoção contra este workspace (apagaria `src/homepage/`). O caminho completo de remoção é coberto por teste unitário com `node:fs` mockado; o smoke test verifica apenas a guarda de produção (`403`). Em testes, `process.env.NODE_ENV` é restaurado para `"test"` após cada caso.

---

### Task 1: Componente `RemoveLayoutBadge` (estilos + componente + teste)

**Files:**
- Test: `src/homepage/components/Layout/RemoveLayoutBadge.test.tsx`
- Create: `src/homepage/styles/Components/Layout/RemoveLayoutBadge.styles.ts`
- Create: `src/homepage/components/Layout/RemoveLayoutBadge.tsx`

- [ ] **Step 1: Escrever o teste (falhando)**

Create `src/homepage/components/Layout/RemoveLayoutBadge.test.tsx`:

```tsx
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ToastProvider } from "@/components/ui/Toast";
import { RemoveLayoutBadge } from "./RemoveLayoutBadge";

const renderBadge = (enabled?: boolean) =>
  render(
    <ToastProvider>
      <RemoveLayoutBadge enabled={enabled} />
    </ToastProvider>,
  );

describe("RemoveLayoutBadge", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("does not render when disabled (outside dev)", () => {
    renderBadge(false);
    expect(
      screen.queryByRole("button", { name: "Remover layout de exemplo" }),
    ).not.toBeInTheDocument();
  });

  it("renders the badge button and opens the confirm modal on click", () => {
    renderBadge(true);
    fireEvent.click(
      screen.getByRole("button", { name: "Remover layout de exemplo" }),
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("cancels without calling fetch", () => {
    renderBadge(true);
    fireEvent.click(
      screen.getByRole("button", { name: "Remover layout de exemplo" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("confirms removal and shows success toast on success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    renderBadge(true);
    fireEvent.click(
      screen.getByRole("button", { name: "Remover layout de exemplo" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Remover e limpar" }));

    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith("/api/remove-homepage", {
        method: "POST",
      }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      await screen.findByText(/recarregue a página/i),
    ).toBeInTheDocument();
  });

  it("shows an error toast and keeps the modal open when the request fails", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false }),
    });
    vi.stubGlobal("fetch", fetchMock);

    renderBadge(true);
    fireEvent.click(
      screen.getByRole("button", { name: "Remover layout de exemplo" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Remover e limpar" }));

    expect(await screen.findByText(/falha ao remover/i)).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Rodar o teste para ver falhar**

Run: `npx vitest run src/homepage/components/Layout/RemoveLayoutBadge.test.tsx`
Expected: FAIL — `Cannot find module "./RemoveLayoutBadge"` (ou o componente não exporta `RemoveLayoutBadge`).

- [ ] **Step 3: Criar os estilos**

Create `src/homepage/styles/Components/Layout/RemoveLayoutBadge.styles.ts`:

```ts
import styled from "styled-components";

export const BadgeButton = styled.button`
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 1000;
  padding: 12px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.backgrounds.tertiary};
  color: ${({ theme }) => theme.colors.text.tertiary};
  font-size: 0.875rem;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);

  &:hover {
    background-color: ${({ theme }) => theme.colors.backgrounds.primary};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export const ModalWarning = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.quaternary};
  line-height: 1.5;
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
`;
```

- [ ] **Step 4: Criar o componente**

Create `src/homepage/components/Layout/RemoveLayoutBadge.tsx`:

```tsx
import { useState } from "react";
import type { FC } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import {
  BadgeButton,
  ModalActions,
  ModalWarning,
} from "@/homepage/styles/Components/Layout/RemoveLayoutBadge.styles";

interface RemoveLayoutBadgeProps {
  enabled?: boolean;
}

export const RemoveLayoutBadge: FC<RemoveLayoutBadgeProps> = ({
  enabled = process.env.NODE_ENV === "development",
}) => {
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!enabled) {
    return null;
  }

  const handleRemove = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/remove-homepage", {
        method: "POST",
      });
      const result = (await response.json()) as { success?: boolean };

      if (!response.ok || !result.success) {
        throw new Error("Removal failed");
      }

      setOpen(false);
      showToast("Layout de exemplo removido. Recarregue a página.", "success");
    } catch {
      showToast("Falha ao remover o layout. Tente novamente.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <BadgeButton type="button" onClick={() => setOpen(true)}>
        Remover layout de exemplo
      </BadgeButton>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Remover layout de exemplo"
      >
        <ModalWarning>
          Esta ação apaga a pasta src/homepage e reverte _app.tsx, index.tsx e
          GlobalStyles.ts para o estado placeholder.
        </ModalWarning>
        <ModalActions>
          <Button variant="ghost" onClick={() => setOpen(false)} disabled={loading}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleRemove} loading={loading}>
            Remover e limpar
          </Button>
        </ModalActions>
      </Modal>
    </>
  );
};
```

- [ ] **Step 5: Rodar o teste para ver passar**

Run: `npx vitest run src/homepage/components/Layout/RemoveLayoutBadge.test.tsx`
Expected: PASS — 5 testes do `RemoveLayoutBadge`.

- [ ] **Step 6: Verificação rápida**

Run: `npm run check`
Expected: sem erros (biome formata/normaliza os arquivos novos).

---

### Task 2: Montar o badge no `Layout`

**Files:**
- Modify: `src/homepage/components/Layout/index.tsx`

- [ ] **Step 1: Adicionar o import e renderizar o badge**

Replace o conteúdo de `src/homepage/components/Layout/index.tsx` por:

```tsx
import type React from "react";
import { LayoutMain } from "@/homepage/styles/Components/Layout/styles";
import { Footer } from "../Footer";
import { Header } from "../Header";
import { RemoveLayoutBadge } from "./RemoveLayoutBadge";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Header />
    <LayoutMain>{children}</LayoutMain>
    <Footer />
    <RemoveLayoutBadge />
  </>
);

export default Layout;
```

- [ ] **Step 2: Verificar**

Run: `npm run typecheck`
Expected: sem erros.

Run: `npx vitest run src/homepage/components/Layout/RemoveLayoutBadge.test.tsx`
Expected: PASS (5 testes).

---

### Task 3: Rota `POST /api/remove-homepage` (rota + teste)

**Files:**
- Test: `src/pages/api/remove-homepage.test.ts`
- Create: `src/pages/api/remove-homepage.ts`

- [ ] **Step 1: Escrever o teste (falhando)**

Create `src/pages/api/remove-homepage.test.ts`:

```ts
import fs from "node:fs";
import type { NextApiRequest, NextApiResponse } from "next";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "./remove-homepage";

vi.mock("node:fs", async () => {
  const actual = await vi.importActual<typeof import("node:fs")>("node:fs");
  return {
    ...actual,
    writeFileSync: vi.fn(),
    rmSync: vi.fn(),
    unlinkSync: vi.fn(),
  };
});

interface FakeResponse {
  statusCode: number;
  body: unknown;
  status(code: number): FakeResponse;
  json(payload: unknown): FakeResponse;
}

function createResponse(): FakeResponse {
  const response: FakeResponse = {
    statusCode: 200,
    body: null,
    status(code) {
      response.statusCode = code;
      return response;
    },
    json(payload) {
      response.body = payload;
      return response;
    },
  };
  return response;
}

const callHandler = async (method: string) => {
  const res = createResponse();
  await handler(
    { method } as NextApiRequest,
    res as unknown as NextApiResponse,
  );
  return res;
};

describe("remove-homepage API", () => {
  beforeEach(() => {
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.rmSync).mockClear();
    vi.mocked(fs.unlinkSync).mockClear();
  });

  afterEach(() => {
    process.env.NODE_ENV = "test";
  });

  it("rejects non-POST methods with 405 and touches nothing", async () => {
    const res = await callHandler("GET");
    expect(res.statusCode).toBe(405);
    expect(res.body).toEqual({ success: false });
    expect(fs.writeFileSync).not.toHaveBeenCalled();
    expect(fs.rmSync).not.toHaveBeenCalled();
    expect(fs.unlinkSync).not.toHaveBeenCalled();
  });

  it("rejects POST outside development with 403 and touches nothing", async () => {
    process.env.NODE_ENV = "production";
    const res = await callHandler("POST");
    expect(res.statusCode).toBe(403);
    expect(res.body).toEqual({ success: false });
    expect(fs.writeFileSync).not.toHaveBeenCalled();
    expect(fs.rmSync).not.toHaveBeenCalled();
    expect(fs.unlinkSync).not.toHaveBeenCalled();
  });

  it("reverts wiring, removes the package and self-deletes in development", async () => {
    process.env.NODE_ENV = "development";
    const res = await callHandler("POST");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ success: true });

    expect(fs.writeFileSync).toHaveBeenCalledTimes(3);
    expect(fs.writeFileSync).toHaveBeenCalledWith(
      expect.stringContaining("src/pages/_app.tsx"),
      expect.stringContaining("ToastProvider"),
      "utf8",
    );
    expect(fs.writeFileSync).toHaveBeenCalledWith(
      expect.stringContaining("src/pages/index.tsx"),
      expect.stringContaining("<h1>home page</h1>"),
      "utf8",
    );
    expect(fs.writeFileSync).toHaveBeenCalledWith(
      expect.stringContaining("src/ui/styles/GlobalStyles.ts"),
      expect.stringContaining("createGlobalStyle"),
      "utf8",
    );

    expect(fs.rmSync).toHaveBeenCalledWith(
      expect.stringContaining("src/homepage"),
      { recursive: true, force: true },
    );

    expect(fs.unlinkSync).toHaveBeenCalledWith(
      expect.stringContaining("src/pages/api/remove-homepage.ts"),
    );
  });

  it("returns 500 when a file operation fails", async () => {
    process.env.NODE_ENV = "development";
    vi.mocked(fs.rmSync).mockImplementationOnce(() => {
      throw new Error("boom");
    });

    const res = await callHandler("POST");

    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ success: false, error: "boom" });
  });
});
```

- [ ] **Step 2: Rodar o teste para ver falhar**

Run: `npx vitest run src/pages/api/remove-homepage.test.ts`
Expected: FAIL — `Cannot find module "./remove-homepage"`.

- [ ] **Step 3: Criar a rota**

Create `src/pages/api/remove-homepage.ts`. **Atenção:** dentro das template literals dos snapshots, todo `${` deve aparecer como `\${` (escapa a interpolação), para o arquivo reescrito conter `${...}` literal.

```ts
import type { NextApiRequest, NextApiResponse } from "next";
import fs from "node:fs";
import path from "node:path";

const APP_SNAPSHOT = `import { SerwistProvider } from "@serwist/turbopack/react";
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
        <div className={\`\${lexend.className} \${lexend.variable} \${montserrat.variable}\`}>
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
`;

const INDEX_SNAPSHOT = `import SEO from "@/components/SEO";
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
`;

const GLOBAL_STYLES_SNAPSHOT = `import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle\`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: \${({ theme }) => theme.fonts.primary};
    background-color: \${({ theme }) => theme.colors.backgrounds.tertiary};
    color: \${({ theme }) => theme.colors.text.tertiary};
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
    background: \${({ theme }) => theme.colors.backgrounds.primary};
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(
      100deg,
      \${({ theme }) => theme.colors.backgrounds.primary} 20%,
      \${({ theme }) => theme.colors.backgrounds.quaternary} 50%,
      \${({ theme }) => theme.colors.backgrounds.quaternary} 100%
    );
    border-radius: 20px;
  }

  ::-moz-selection {
    color: \${({ theme }) => theme.colors.text.quaternary};
    background: \${({ theme }) => theme.colors.backgrounds.quaternary};
  }

  ::selection {
    color: \${({ theme }) => theme.colors.text.quaternary};
    background: \${({ theme }) => theme.colors.backgrounds.quaternary};
  }
\`;

export default GlobalStyles;
`;

const WIRING_TARGETS = [
  { file: "src/pages/_app.tsx", content: APP_SNAPSHOT },
  { file: "src/pages/index.tsx", content: INDEX_SNAPSHOT },
  { file: "src/ui/styles/GlobalStyles.ts", content: GLOBAL_STYLES_SNAPSHOT },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ success: false });
    return;
  }

  if (process.env.NODE_ENV !== "development") {
    res.status(403).json({ success: false });
    return;
  }

  const root = process.cwd();

  try {
    for (const target of WIRING_TARGETS) {
      fs.writeFileSync(path.join(root, target.file), target.content, "utf8");
    }

    fs.rmSync(path.join(root, "src/homepage"), { recursive: true, force: true });

    try {
      fs.unlinkSync(path.join(root, "src/pages/api/remove-homepage.ts"));
    } catch {
      // Arquivo pode estar em uso no Windows; não invalida a remoção.
    }

    res.status(200).json({ success: true });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        error: error instanceof Error ? error.message : "unknown",
      });
  }
}
```

> Nota: `fs.unlinkSync` usa `process.cwd()` (caminho do arquivo-fonte), não `__filename` — no Turbopack `__filename` aponta para a versão compilada e não o arquivo real.

- [ ] **Step 4: Rodar o teste para ver passar**

Run: `npx vitest run src/pages/api/remove-homepage.test.ts`
Expected: PASS — 4 testes da rota.

- [ ] **Step 5: Verificação rápida**

Run: `npm run check`
Expected: sem erros.

Run: `npm run typecheck`
Expected: sem erros.

---

### Task 4: Documentação (README raiz + guia interno)

**Files:**
- Modify: `README.md` (raiz)
- Modify: `src/homepage/README.md`

- [ ] **Step 1: README raiz — adicionar a opção automática**

No `README.md` (raiz), na seção `## 🧹 Removendo o layout de exemplo (homepage)`, logo após o parágrafo que começa com `> Guia completo e detalhado:` e **antes** de `Para excluir, siga a ordem:`, inserir:

```markdown
**Remoção automática (recomendada):** com `npm run dev`, clique no botão
"Remover layout de exemplo" no canto inferior direito da tela, confirme no
modal e recarregue a página. O script apaga `src/homepage/`, reverte
`_app.tsx`, `index.tsx` e `GlobalStyles.ts` e remove a própria rota de API.
Esse botão só existe em desenvolvimento.

**Remoção manual (fallback):**
```

E alterar `Para excluir, siga a ordem:` → `Siga a ordem a seguir:`.

- [ ] **Step 2: Guia interno — nova subseção**

No `src/homepage/README.md`, **antes** de `## Como excluir o layout`, inserir:

```markdown
## Remoção automática (clique, dev mode)

Com o projeto rodando (`npm run dev`), um botão "Remover layout de exemplo"
aparece no canto inferior direito de todas as páginas (somente em
desenvolvimento). Clique, confirme no modal e recarregue a página.

Ele executa, nesta ordem: reescreve `src/pages/_app.tsx`, `src/pages/index.tsx`
e `src/ui/styles/GlobalStyles.ts` para o estado placeholder, apaga a pasta
`src/homepage/` e remove a própria rota de API (`src/pages/api/remove-homepage.ts`).
Nenhuma edição manual é necessária. Em produção o botão não aparece e a rota
responde `403`.

> Se preferir não usar o clique, siga a remoção manual abaixo.
```

- [ ] **Step 3: Verificar**

Run: `npm run check`
Expected: sem erros (biome valida markdown).

---

### Task 5: Verificação final (full + build + smoke de produção)

- [ ] **Step 1: Verificações estáticas e testes**

Run: `npm run check`
Expected: sem erros.

Run: `npm run typecheck`
Expected: sem erros.

Run: `npm test`
Expected: 32 testes passando (24 existentes + 5 do badge + 4 da rota = 33; confirmar contagem no output).

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: build concluído; rota `/` estática (○) gerada. Em produção o badge não renderiza (`NODE_ENV` inlined como `production`).

- [ ] **Step 3: Smoke test (servidor de produção, portas seguras)**

**Não disparar a rota em dev** — no servidor de produção (`next start`) a rota responde `403`, então é seguro. Run:

```powershell
$job = Start-Job -ScriptBlock { Set-Location "C:\Projetos\Trabalhos\template-next"; npm run start -- -p 3111 }
Start-Sleep -Seconds 8
try {
  $resp = Invoke-WebRequest -Uri "http://localhost:3111/" -UseBasicParsing
  $login = Invoke-WebRequest -Uri "http://localhost:3111/login" -UseBasicParsing
  $dash = Invoke-WebRequest -Uri "http://localhost:3111/dashboard" -UseBasicParsing
  try {
    $remove = Invoke-WebRequest -Uri "http://localhost:3111/api/remove-homepage" -Method Post -UseBasicParsing
    $removeStatus = $remove.StatusCode
  } catch {
    $removeStatus = $_.Exception.Response.StatusCode.value__
  }
  "home=$($resp.StatusCode) login=$($login.StatusCode) dash=$($dash.StatusCode) remove_prod=$removeStatus"
  "badge_absent=$($resp.Content -notmatch 'Remover layout de exemplo')"
} finally {
  Stop-Job $job -ErrorAction SilentlyContinue
  Remove-Job $job -Force -ErrorAction SilentlyContinue
}
```

Expected: `home=200 login=200 dash=200 remove_prod=403` e `badge_absent=True`.

- [ ] **Step 4: Smoke dev opcional (verificação visual do badge sem remoção)**

Opcional, não obrigatório: rodar `npm run dev` e abrir `http://localhost:3000` para ver o badge. **Não clicar em "Remover e limpar" neste workspace.**

---

### Task 6: Commit (opcional — somente com autorização do usuário)

> Não executada automaticamente. Perguntar ao usuário se deseja commit e push ao final da Task 5.

**Se autorizado**, sugerir 1 commit:

```bash
git add src/homepage/components/Layout src/homepage/styles/Components/Layout/RemoveLayoutBadge.styles.ts src/pages/api/remove-homepage.ts
git commit -m "feat: add dev-only button to remove example homepage layout"
```

Aguardar confirmação do usuário sobre a mensagem e o escopo antes de executar.

---

## Self-Review

**1. Cobertura da spec:**
- Badge renderizado pelo `Layout`, dev-only via `enabled` com default `NODE_ENV === "development"` → Task 1 (componente) + Task 2 (wiring). ✓
- Modal reutilizado, botões Cancelar/Remover, loading com Spinner (via `Button loading`), toasts de sucesso/erro → Task 1. ✓
- Rota `POST`, guardas 405/403, ordem de remoção (reverter → rm → unlink), auto-remoção com `process.cwd()` → Task 3. ✓
- Snapshots embutidos (A/B/C) com escapes `\${` → Task 3. ✓
- Idempotente (rm com `force: true`) → Task 3. ✓
- Testes: badge (5) + rota (4) → Tasks 1 e 3. ✓
- Docs (raiz + guia interno) → Task 4. ✓
- Sem mudanças em `package.json` → nenhuma task altera scripts. ✓
- Sem scripts CLI → Task 6 é apenas commit. ✓

**2. Placeholder scan:** Todos os passos têm código ou comandos completos; sem "TBD/TODO". O smoke dev opcional (Task 5 Step 4) é explicitamente opcional e não destrutivo. ✓

**3. Consistência de tipos/caminhos:**
- `RemoveLayoutBadge` exportado como named export; `RemoveLayoutBadgeProps.enabled?: boolean` — teste e componente usam o mesmo nome/prop. ✓
- Rota exporta `default handler(req: NextApiRequest, res: NextApiResponse)`; teste importa `handler from "./remove-homepage"`. ✓
- Tokens de tema usados nos estilos existem no projeto: `theme.colors.backgrounds.primary/tertiary`, `theme.colors.text.primary/tertiary/quaternary`, `theme.colors.border.colors.tertiary` (vistos em `Button/styles.ts`, `Toast/styles.ts`, `GlobalStyles.ts`). ✓
- Variantes de Button `primary`/`ghost` existem em `Button/styles.ts`. `ToastVariant` `success`/`error` em `Toast/styles.ts`. `Modal` aceita `open`/`onClose`/`title`/`children`. ✓
- Teste da rota restaura `process.env.NODE_ENV = "test"` no `afterEach`; guardas leem a env em runtime. ✓
