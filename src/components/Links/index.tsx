import { siteConfig } from "@/config/site";

export const HeadLinks = () => (
  <>
    <link rel="manifest" href="/manifest.json" />
    <link rel="icon" href="/icons/icon-192x192.png" />
    <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
    <meta name="theme-color" content={siteConfig.themeColor} />
  </>
);
