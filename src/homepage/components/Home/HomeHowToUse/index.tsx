import type { KeyboardEvent } from "react";
import { useState } from "react";
import { useLanguage } from "@/homepage/i18n/LanguageContext";
import {
  HowToUseArrows,
  HowToUseNext,
  HowToUsePanel,
  HowToUsePrev,
  HowToUseSection,
  HowToUseTab,
  HowToUseTabs,
} from "@/homepage/styles/Pages/home/howToUse";
import {
  CommandBlock,
  CommandCode,
  Container,
  SectionSubtitle,
  SectionTitle,
} from "@/homepage/styles/Pages/home/styles";
import { CopyCommandButton } from "../CopyCommandButton";

export function HomeHowToUse() {
  const { t } = useLanguage();
  const howToUse = t("howToUse");
  const [activeIndex, setActiveIndex] = useState(0);

  const stepCount = howToUse.steps.length;
  const goTo = (index: number) => setActiveIndex((index + stepCount) % stepCount);
  const tabId = (index: number) => `how-to-use-tab-${index}`;
  const panelId = (index: number) => `how-to-use-panel-${index}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = stepCount - 1;
    const nextIndex: Record<string, number> = {
      ArrowRight: (activeIndex + 1) % stepCount,
      ArrowDown: (activeIndex + 1) % stepCount,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      ArrowUp: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    const next = nextIndex[event.key];
    if (next !== undefined) {
      event.preventDefault();
      goTo(next);
      document.getElementById(tabId(next))?.focus();
    }
  };

  return (
    <HowToUseSection id="how-to-use">
      <Container>
        <SectionTitle>{howToUse.title}</SectionTitle>
        <SectionSubtitle>{howToUse.subtitle}</SectionSubtitle>

        <HowToUseArrows>
          <HowToUsePrev onClick={() => goTo(activeIndex - 1)} aria-label={howToUse.previous}>
            ‹
          </HowToUsePrev>
          <HowToUseNext onClick={() => goTo(activeIndex + 1)} aria-label={howToUse.next}>
            ›
          </HowToUseNext>
        </HowToUseArrows>

        <HowToUseTabs role="tablist" onKeyDown={handleKeyDown}>
          {howToUse.steps.map((step, index) => (
            <HowToUseTab
              key={step.title}
              id={tabId(index)}
              role="tab"
              aria-selected={index === activeIndex}
              aria-controls={panelId(index)}
              tabIndex={index === activeIndex ? 0 : -1}
              $active={index === activeIndex}
              onClick={() => goTo(index)}
            >
              <span>{index + 1}</span>
              {step.title}
            </HowToUseTab>
          ))}
        </HowToUseTabs>

        {howToUse.steps.map((step, index) => (
          <HowToUsePanel
            key={step.title}
            id={panelId(index)}
            role="tabpanel"
            aria-labelledby={tabId(index)}
            hidden={index !== activeIndex}
          >
            <p>{step.description}</p>
            <CommandBlock>
              <CommandCode>{step.command}</CommandCode>
              <CopyCommandButton command={step.command} label={step.title} />
            </CommandBlock>
          </HowToUsePanel>
        ))}
      </Container>
    </HowToUseSection>
  );
}
