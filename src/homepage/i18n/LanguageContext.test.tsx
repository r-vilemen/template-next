import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "./LanguageContext";

const STORAGE_KEY = "next-template:locale";

function Consumer() {
  const { locale, setLocale, t } = useLanguage();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="title">{t("metrics").title}</span>
      <button type="button" onClick={() => setLocale("en")}>
        EN
      </button>
      <button type="button" onClick={() => setLocale("pt")}>
        PT
      </button>
    </div>
  );
}

const renderConsumer = () =>
  render(
    <LanguageProvider>
      <Consumer />
    </LanguageProvider>,
  );

describe("LanguageContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "pt-BR";
  });

  it("defaults to pt and renders pt translations", () => {
    renderConsumer();
    expect(screen.getByTestId("locale")).toHaveTextContent("pt");
    expect(screen.getByTestId("title")).toHaveTextContent("Métricas");
  });

  it("switches to en, persists the locale and updates html lang", () => {
    renderConsumer();
    fireEvent.click(screen.getByText("EN"));
    expect(screen.getByTestId("locale")).toHaveTextContent("en");
    expect(screen.getByTestId("title")).toHaveTextContent("Metrics");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("en");
    expect(document.documentElement.lang).toBe("en");
  });

  it("switches back to pt and restores html lang", () => {
    window.localStorage.setItem(STORAGE_KEY, "en");
    renderConsumer();
    fireEvent.click(screen.getByText("PT"));
    expect(screen.getByTestId("locale")).toHaveTextContent("pt");
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("pt");
    expect(document.documentElement.lang).toBe("pt-BR");
  });

  it("reads a stored locale on mount", () => {
    window.localStorage.setItem(STORAGE_KEY, "en");
    renderConsumer();
    expect(screen.getByTestId("locale")).toHaveTextContent("en");
    expect(screen.getByTestId("title")).toHaveTextContent("Metrics");
    expect(document.documentElement.lang).toBe("en");
  });

  it("ignores an invalid stored locale and falls back to pt", () => {
    window.localStorage.setItem(STORAGE_KEY, "fr");
    renderConsumer();
    expect(screen.getByTestId("locale")).toHaveTextContent("pt");
  });
});
