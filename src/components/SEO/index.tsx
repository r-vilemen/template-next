import Head from "next/head";
import type { FC } from "react";
import { siteConfig } from "@/config/site";

const toAbsoluteUrl = (path: string): string =>
  path.startsWith("http") ? path : `${siteConfig.url}${path.startsWith("/") ? "" : "/"}${path}`;

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  author?: string;
  url: string;
  image?: string;
  noindex?: boolean;
}

const SEO: FC<SEOProps> = ({ title, description, keywords, author, url, image, noindex }) => {
  const absoluteUrl = toAbsoluteUrl(url);
  const absoluteImage = image ? toAbsoluteUrl(image) : undefined;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {author && <meta name="author" content={author} />}
      <link rel="canonical" href={absoluteUrl} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />

      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={absoluteUrl} />
      {absoluteImage && <meta property="og:image" content={absoluteImage} />}

      <meta name="twitter:card" content={absoluteImage ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {absoluteImage && <meta name="twitter:image" content={absoluteImage} />}
    </Head>
  );
};

export default SEO;
