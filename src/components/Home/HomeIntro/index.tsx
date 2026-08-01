import { siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  IntroBadge,
  IntroCtas,
  IntroSection,
  IntroSubtitle,
  IntroTitle,
} from "@/ui/styles/Pages/home/intro";
import { Container, Cta, CtaGhost } from "@/ui/styles/Pages/home/styles";

export function HomeIntro() {
  const { t } = useLanguage();
  const intro = t("intro");

  return (
    <IntroSection>
      <Container>
        <IntroBadge>{intro.badge}</IntroBadge>
        <IntroTitle>{intro.title}</IntroTitle>
        <IntroSubtitle>{siteConfig.description}</IntroSubtitle>
        <IntroCtas>
          <Cta href="/dashboard">{intro.dashboard}</Cta>
          <CtaGhost href="/login">{intro.login}</CtaGhost>
        </IntroCtas>
      </Container>
    </IntroSection>
  );
}
