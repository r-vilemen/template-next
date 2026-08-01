import { useInView } from "@/homepage/hooks/useInView";
import { useLanguage } from "@/homepage/i18n/LanguageContext";
import {
  FeatureCard,
  FeatureDescription,
  FeatureIcon,
  FeaturesGrid,
  FeaturesSection,
  FeatureTitle,
} from "@/homepage/styles/Pages/home/features";
import { Container, SectionSubtitle, SectionTitle } from "@/homepage/styles/Pages/home/styles";
import { featureIcons } from "./icons";

export function HomeFeatures() {
  const { t } = useLanguage();
  const features = t("features");
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <FeaturesSection id="features">
      <Container>
        <SectionTitle>{features.title}</SectionTitle>
        <SectionSubtitle>{features.subtitle}</SectionSubtitle>
        <FeaturesGrid ref={ref}>
          {features.items.map((item, index) => (
            <FeatureCard key={item.title} $inView={inView} $delay={index}>
              <FeatureIcon>{featureIcons[index]}</FeatureIcon>
              <FeatureTitle>{item.title}</FeatureTitle>
              <FeatureDescription>{item.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </Container>
    </FeaturesSection>
  );
}
