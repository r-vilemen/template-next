import { siteConfig } from "@/config/site";

interface SeoText {
  title: string;
  description: string;
  keywords: string;
  author: string;
  url: string;
}

// SEO para a página inicial
export const HomePageTextsSEO: SeoText = {
  title: "Template Next.js - Inicie Seus Projetos com Facilidade",
  description:
    "Um template genérico para Next.js que facilita o início de projetos, com funcionalidades prontas e organização de pastas.",
  keywords:
    "template Next.js, projetos Next.js, desenvolvimento web, estrutura de pastas, funções utilitárias",
  author: siteConfig.author,
  url: "/",
};

// SEO para a página de login
export const LoginPageTextsSEO: SeoText = {
  title: "Login - Acesse sua Conta",
  description: "Faça login para acessar a área administrativa do seu projeto Next.js.",
  keywords: "login, template Next.js, acesso, conta",
  author: siteConfig.author,
  url: "/login",
};

// SEO para o dashboard
export const DashboardPageTextsSEO: SeoText = {
  title: "Dashboard - Gerencie seu Projeto Next.js",
  description: "Acesse o dashboard para visualizar dados e gerenciar seu projeto com facilidade.",
  keywords: "dashboard, template Next.js, gerenciamento de projeto, dados",
  author: siteConfig.author,
  url: "/dashboard",
};
