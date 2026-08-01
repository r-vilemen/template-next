import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/homepage/i18n/LanguageContext";
import {
  BurgerButton,
  HeaderActions,
  HeaderLoginLink,
  HeaderNav,
  HeaderNavLink,
  HeaderWrap,
  LogoLink,
  MobileMenu,
  MobileMenuLink,
  ToggleButton,
  TogglePill,
} from "@/homepage/styles/Components/Header/styles";

const ANCHOR_IDS = ["features", "how-to-use", "commands", "metrics"];

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Header() {
  const { locale, setLocale, t } = useLanguage();
  const router = useRouter();
  const isHome = router.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  const header = t("header");

  const features = t("features");
  const howToUse = t("howToUse");
  const commands = t("commands");
  const metrics = t("metrics");

  const anchors = [
    { id: "features", label: features.title },
    { id: "how-to-use", label: howToUse.title },
    { id: "commands", label: commands.title },
    { id: "metrics", label: metrics.title },
  ];

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") {
      setActiveId("");
      return;
    }

    const sections = ANCHOR_IDS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          const top = visible.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
          setActiveId(top.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.1 },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, [isHome]);

  const closeMenu = () => setMenuOpen(false);

  const toggle = (
    <TogglePill>
      <ToggleButton
        $active={locale === "pt"}
        onClick={() => setLocale("pt")}
        aria-pressed={locale === "pt"}
      >
        PT
      </ToggleButton>
      <ToggleButton
        $active={locale === "en"}
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
      >
        EN
      </ToggleButton>
    </TogglePill>
  );

  return (
    <HeaderWrap>
      <LogoLink href="/">{siteConfig.name}</LogoLink>

      {isHome && (
        <HeaderNav>
          {anchors.map((anchor) => (
            <HeaderNavLink
              key={anchor.id}
              href={`#${anchor.id}`}
              aria-current={activeId === anchor.id ? "true" : undefined}
              onClick={closeMenu}
            >
              {anchor.label}
            </HeaderNavLink>
          ))}
        </HeaderNav>
      )}

      <HeaderActions>
        {toggle}
        <HeaderLoginLink href="/login">{header.login}</HeaderLoginLink>
        <BurgerButton
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? header.closeMenu : header.openMenu}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </BurgerButton>
      </HeaderActions>

      <MobileMenu $open={menuOpen}>
        {isHome &&
          anchors.map((anchor) => (
            <MobileMenuLink key={anchor.id} href={`#${anchor.id}`} onClick={closeMenu}>
              {anchor.label}
            </MobileMenuLink>
          ))}
        {toggle}
        <HeaderLoginLink href="/login" onClick={closeMenu}>
          {header.login}
        </HeaderLoginLink>
      </MobileMenu>
    </HeaderWrap>
  );
}
