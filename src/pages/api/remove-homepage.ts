import { rmSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { NextApiRequest, NextApiResponse } from "next";

const SNAPSHOTS = {
  app: `import { SerwistProvider } from "@serwist/turbopack/react";
import type { AppProps } from "next/app";
import { Lexend_Deca, Montserrat } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "styled-components";
import { ToastProvider } from "@/components/ui/Toast";
import GlobalStyles from "@/ui/styles/GlobalStyles";
import theme from "@/ui/styles/theme";

const lexend = Lexend_Deca({ subsets: ["latin"], variable: "--font-lexend" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

const App = ({ Component, pageProps }: AppProps) => (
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

export default App;
`,
  index: `export default function HomePage() {
  return <h1>home page</h1>;
}
`,
  globalStyles: `import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle\`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html,
  body {
    height: 100%;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
      Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif;
  }
\`;

export default GlobalStyles;
`,
};

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const root = process.env.REMOVE_HOMEPAGE_ROOT ?? process.cwd();

  if (req.method !== "POST") {
    return res.status(405).json({ success: false });
  }

  if (process.env.NODE_ENV !== "development") {
    return res.status(403).json({ success: false });
  }

  try {
    writeFileSync(path.join(root, "src/pages/_app.tsx"), SNAPSHOTS.app, "utf8");
    writeFileSync(path.join(root, "src/pages/index.tsx"), SNAPSHOTS.index, "utf8");
    writeFileSync(path.join(root, "src/ui/styles/GlobalStyles.ts"), SNAPSHOTS.globalStyles, "utf8");
    rmSync(path.join(root, "src/homepage"), { recursive: true, force: true });
    unlinkSync(path.join(root, "src/pages/api/remove-homepage.ts"));

    return res.status(200).json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to remove homepage";
    return res.status(500).json({ success: false, error: message });
  }
};

export default handler;
