import { SerwistProvider } from "@serwist/turbopack/react";
import type { AppProps } from "next/app";
import { Lexend_Deca, Montserrat } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "styled-components";
import { ToastProvider } from "@/components/ui/Toast";
import Layout from "@/homepage/components/Layout";
import { LanguageProvider } from "@/homepage/i18n/LanguageContext";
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
