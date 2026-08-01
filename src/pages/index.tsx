import SEO from "@/components/SEO";
import { HomePageTextsSEO } from "@/components/SEO/seoTexts";
import { HomeCommands } from "@/homepage/components/Home/HomeCommands";
import { HomeFeatures } from "@/homepage/components/Home/HomeFeatures";
import { HomeHowToUse } from "@/homepage/components/Home/HomeHowToUse";
import { HomeIntro } from "@/homepage/components/Home/HomeIntro";
import { HomeMetrics } from "@/homepage/components/Home/HomeMetrics";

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
