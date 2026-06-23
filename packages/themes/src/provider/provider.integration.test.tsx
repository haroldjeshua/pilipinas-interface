import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PhThemeProvider, useTheme } from "./index";

function TestApp() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <span data-testid="resolved-value">{resolvedTheme}</span>
      <button data-testid="set-dark" onClick={() => setTheme("dark")}>
        Dark
      </button>
      <button data-testid="set-light" onClick={() => setTheme("light")}>
        Light
      </button>
      <button data-testid="set-system" onClick={() => setTheme("system")}>
        System
      </button>
    </div>
  );
}

function getThemeAttr() {
  return document.documentElement.getAttribute("data-ph-theme");
}

function getLocalStorage() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

describe("PhThemeProvider integration", () => {
  beforeEach(() => {
    try {
      localStorage.clear();
    } catch {
      // noop
    }
    document.documentElement.removeAttribute("data-ph-theme");
  });

  it("sets data-ph-theme on the html element", async () => {
    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await waitFor(() => {
      expect(getThemeAttr()).toMatch(/^(light|dark)$/);
    });
  });

  it("has a non-null resolved theme", async () => {
    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("resolved-value").textContent).toMatch(/^(light|dark)$/);
    });
  });

  it('changes to dark when setTheme("dark") is called', async () => {
    const user = userEvent.setup();
    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await user.click(screen.getByTestId("set-dark"));

    await waitFor(() => {
      expect(getThemeAttr()).toBe("dark");
    });
  });

  it('changes to light when setTheme("light") is called', async () => {
    const user = userEvent.setup();
    render(
      <PhThemeProvider defaultTheme="dark">
        <TestApp />
      </PhThemeProvider>
    );

    await user.click(screen.getByTestId("set-light"));

    await waitFor(() => {
      expect(getThemeAttr()).toBe("light");
    });
  });

  it("persists theme choice to localStorage", async () => {
    const user = userEvent.setup();
    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await user.click(screen.getByTestId("set-dark"));

    await waitFor(() => {
      expect(getLocalStorage()).toBe("dark");
    });
  });

  it("reads initial theme from localStorage if available", async () => {
    try {
      localStorage.setItem("theme", "dark");
    } catch {
      // noop
    }

    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await waitFor(() => {
      expect(getThemeAttr()).toBe("dark");
    });
    expect(screen.getByTestId("theme-value").textContent).toBe("dark");
  });

  it("respects custom defaultTheme prop", async () => {
    render(
      <PhThemeProvider defaultTheme="dark">
        <TestApp />
      </PhThemeProvider>
    );

    await waitFor(() => {
      expect(getThemeAttr()).toBe("dark");
    });
  });

  it("respects custom attribute prop", async () => {
    render(
      <PhThemeProvider attribute="data-custom-theme">
        <TestApp />
      </PhThemeProvider>
    );

    await waitFor(() => {
      expect(document.documentElement.getAttribute("data-custom-theme")).toMatch(/^(light|dark)$/);
    });
  });

  it("handles multiple theme switches", async () => {
    const user = userEvent.setup();
    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await user.click(screen.getByTestId("set-dark"));
    await waitFor(() => expect(getThemeAttr()).toBe("dark"));

    await user.click(screen.getByTestId("set-light"));
    await waitFor(() => expect(getThemeAttr()).toBe("light"));

    await user.click(screen.getByTestId("set-dark"));
    await waitFor(() => expect(getThemeAttr()).toBe("dark"));
  });

  it("useTheme exposes correct values after switching", async () => {
    const user = userEvent.setup();
    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await user.click(screen.getByTestId("set-dark"));

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("dark");
    });
  });
});

describe("system preference", () => {
  beforeEach(() => {
    try {
      localStorage.clear();
    } catch {
      // noop
    }
    document.documentElement.removeAttribute("data-ph-theme");
  });

  it("resolves to dark when system prefers dark", async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-color-scheme: dark)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await waitFor(() => {
      expect(getThemeAttr()).toBe("dark");
    });
  });

  it("resolves to light when system prefers light", async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(
      <PhThemeProvider>
        <TestApp />
      </PhThemeProvider>
    );

    await waitFor(() => {
      expect(getThemeAttr()).toBe("light");
    });
  });
});
