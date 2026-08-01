import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ToastProvider } from "@/components/ui/Toast";
import theme from "@/ui/styles/theme";
import { RemoveLayoutBadge } from "./RemoveLayoutBadge";

const renderBadge = (enabled?: boolean) =>
  render(
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <RemoveLayoutBadge enabled={enabled} />
      </ToastProvider>
    </ThemeProvider>,
  );

describe("RemoveLayoutBadge", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("does not render when disabled (outside dev)", () => {
    renderBadge(false);
    expect(
      screen.queryByRole("button", { name: "Remover layout de exemplo" }),
    ).not.toBeInTheDocument();
  });

  it("renders the badge button and opens the confirm modal on click", () => {
    renderBadge(true);
    fireEvent.click(screen.getByRole("button", { name: "Remover layout de exemplo" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("cancels without calling fetch", () => {
    renderBadge(true);
    fireEvent.click(screen.getByRole("button", { name: "Remover layout de exemplo" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("confirms removal and shows success toast on success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    renderBadge(true);
    fireEvent.click(screen.getByRole("button", { name: "Remover layout de exemplo" }));
    fireEvent.click(screen.getByRole("button", { name: "Remover e limpar" }));

    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith("/api/remove-homepage", {
        method: "POST",
      }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(await screen.findByText(/recarregue a página/i)).toBeInTheDocument();
  });

  it("shows an error toast and keeps the modal open when the request fails", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false }),
    });
    vi.stubGlobal("fetch", fetchMock);

    renderBadge(true);
    fireEvent.click(screen.getByRole("button", { name: "Remover layout de exemplo" }));
    fireEvent.click(screen.getByRole("button", { name: "Remover e limpar" }));

    expect(await screen.findByText(/falha ao remover/i)).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
