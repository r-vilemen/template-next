import { siteConfig } from "@/config/site";
import { useLanguage } from "@/homepage/i18n/LanguageContext";
import {
  FooterBottom,
  FooterCol,
  FooterContainer,
  FooterLink,
  FooterSection,
  FooterText,
  FooterTitle,
} from "@/homepage/styles/Components/Footer/styles";
import { currentYear } from "@/utils/functions/getDate";

const TECHNOLOGIES = ["Next.js", "React", "styled-components", "Serwist", "Auth.js"];

export function Footer() {
  const { t } = useLanguage();
  const footer = t("footer");

  return (
    <FooterSection>
      <FooterContainer>
        <FooterCol>
          <FooterTitle>{siteConfig.name}</FooterTitle>
          <FooterText>{siteConfig.description}</FooterText>
        </FooterCol>

        <FooterCol>
          <FooterTitle>{footer.resources}</FooterTitle>
          <FooterLink href="/login">{footer.login}</FooterLink>
          <FooterLink href="/dashboard">{footer.dashboard}</FooterLink>
          <FooterLink
            href="https://github.com/r-vilemen/template-next"
            target="_blank"
            rel="noreferrer"
          >
            {footer.github}
          </FooterLink>
        </FooterCol>

        <FooterCol>
          <FooterTitle>{footer.technologies}</FooterTitle>
          {TECHNOLOGIES.map((technology) => (
            <FooterText key={technology}>{technology}</FooterText>
          ))}
        </FooterCol>
      </FooterContainer>

      <FooterBottom>
        © {currentYear()} {siteConfig.author} · {footer.madeWith}
      </FooterBottom>
    </FooterSection>
  );
}
