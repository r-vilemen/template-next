import { useCountUp } from "@/homepage/hooks/useCountUp";
import { useInView } from "@/homepage/hooks/useInView";
import { useLanguage } from "@/homepage/i18n/LanguageContext";
import {
  MetricsCard,
  MetricsCtas,
  MetricsGrid,
  MetricsHeading,
  MetricsSection,
  MetricsValue,
} from "@/homepage/styles/Pages/home/metrics";
import {
  Container,
  Cta,
  CtaGhost,
  SectionSubtitle,
  SectionTitle,
} from "@/homepage/styles/Pages/home/styles";

function MetricCounter({
  value,
  decimals,
  start,
}: {
  value: number;
  decimals: number;
  start: boolean;
}) {
  const count = useCountUp(value, { duration: 1600, decimals, start });
  return (
    <>
      {count.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </>
  );
}

export function HomeMetrics() {
  const { t } = useLanguage();
  const metrics = t("metrics");
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <MetricsSection id="metrics">
      <Container>
        <SectionTitle>{metrics.title}</SectionTitle>
        <SectionSubtitle>{metrics.subtitle}</SectionSubtitle>
        <MetricsGrid ref={ref}>
          {metrics.items.map((item) => (
            <MetricsCard key={item.label}>
              <MetricsValue>
                <MetricCounter value={item.value} decimals={item.decimals} start={inView} />
                {item.suffix !== "" && <small>{item.suffix}</small>}
              </MetricsValue>
              <span>{item.label}</span>
            </MetricsCard>
          ))}
        </MetricsGrid>
        <MetricsHeading>{metrics.ctaHeading}</MetricsHeading>
        <MetricsCtas>
          <CtaGhost href="/login">{metrics.login}</CtaGhost>
          <Cta href="/dashboard">{metrics.dashboard}</Cta>
        </MetricsCtas>
      </Container>
    </MetricsSection>
  );
}
