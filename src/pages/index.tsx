import { HomeCommands } from "@/components/Home/HomeCommands";
import { HomeFeatures } from "@/components/Home/HomeFeatures";
import { HomeHowToUse } from "@/components/Home/HomeHowToUse";
import { HomeIntro } from "@/components/Home/HomeIntro";
import { HomeMetrics } from "@/components/Home/HomeMetrics";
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

      <HomeIntro />
      <HomeFeatures />
      <HomeHowToUse />
      <HomeCommands />
      <HomeMetrics />
    </div>
  );
}
