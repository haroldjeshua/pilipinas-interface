import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { BilingualFieldLabelsDemo } from "../bilingual-field-labels-demo";

afterEach(() => cleanup());

describe("BilingualFieldLabelsDemo", () => {
  it("associates every visible label with its input", () => {
    render(<BilingualFieldLabelsDemo />);

    expect(screen.getByLabelText(/buong pangalan/i)).toBeDefined();
    expect(screen.getByLabelText(/email/i)).toBeDefined();
    expect(screen.getByLabelText(/telepono/i)).toBeDefined();
  });

  it("switches language by keyboard and updates primary and helper copy", async () => {
    const user = userEvent.setup();
    render(<BilingualFieldLabelsDemo />);

    expect(screen.queryByText("As shown on your ID")).toBeNull();

    const toggle = screen.getByRole("button", { name: /switch to english/i });
    toggle.focus();
    await user.keyboard("{Enter}");

    expect(screen.getByRole("button", { name: /lumipat sa filipino/i })).toBeDefined();
    expect(screen.getByText("As shown on your ID")).toBeDefined();
    expect(screen.getByRole("textbox", { name: /full name/i }).getAttribute("lang")).toBe("en");
  });

  it("marks Filipino and English fragments with lang attributes", () => {
    const { container } = render(<BilingualFieldLabelsDemo />);

    const nameLabel = container.querySelector("label[for='demo-full-name']");
    expect(nameLabel).not.toBeNull();

    const filSpans = nameLabel!.querySelectorAll("[lang='fil']");
    const enSpans = nameLabel!.querySelectorAll("[lang='en']");
    expect(filSpans.length).toBeGreaterThan(0);
    expect(enSpans.length).toBeGreaterThan(0);
    expect(filSpans[0]?.textContent).toContain("Buong Pangalan");
    expect(enSpans[0]?.textContent).toContain("Full Name");
  });

  it("preserves typed values across language changes", async () => {
    const user = userEvent.setup();
    render(<BilingualFieldLabelsDemo />);

    const name = screen.getByRole("textbox", { name: /buong pangalan/i });
    await user.type(name, "Juan dela Cruz");

    await user.click(screen.getByRole("button", { name: /switch to english/i }));

    const nameAfter = screen.getByRole("textbox", { name: /full name/i }) as HTMLInputElement;
    expect(nameAfter.value).toBe("Juan dela Cruz");
  });

  it("shows associated errors on invalid submission and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<BilingualFieldLabelsDemo />);

    await user.click(screen.getByRole("button", { name: /isumite/i }));

    const name = screen.getByRole("textbox", { name: /buong pangalan/i });
    expect(name.getAttribute("aria-invalid")).toBe("true");
    expect(name.getAttribute("aria-describedby")).toContain("demo-full-name-error");
    expect(document.activeElement).toBe(name);

    const nameError = screen.getByText(/kinakailangan ang buong pangalan/i);
    expect(nameError.getAttribute("lang")).toBe("fil");
    expect(nameError.getAttribute("id")).toBe("demo-full-name-error");

    const email = screen.getByRole("textbox", { name: /email/i });
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(email.getAttribute("aria-describedby")).toContain("demo-email-error");
  });

  it("clears errors and stale descriptions once fields are valid", async () => {
    const user = userEvent.setup();
    render(<BilingualFieldLabelsDemo />);

    await user.click(screen.getByRole("button", { name: /isumite/i }));
    const name = screen.getByRole("textbox", { name: /buong pangalan/i });
    const email = screen.getByRole("textbox", { name: /email/i });

    await user.type(name, "Juan dela Cruz");
    await user.type(email, "juan@example.com");
    await user.click(screen.getByRole("button", { name: /isumite/i }));

    expect(name.getAttribute("aria-invalid")).toBeNull();
    expect(name.getAttribute("aria-describedby")).not.toContain("-error");
    expect(screen.queryByText(/kinakailangan ang buong pangalan/i)).toBeNull();
    expect(screen.getByRole("status")).toBeDefined();
  });

  it("keeps native input types and autocomplete hints", () => {
    render(<BilingualFieldLabelsDemo />);

    const email = screen.getByRole("textbox", { name: /email/i }) as HTMLInputElement;
    const phone = screen.getByRole("textbox", { name: /telepono/i }) as HTMLInputElement;

    expect(email.type).toBe("email");
    expect(email.getAttribute("autocomplete")).toBe("email");
    expect(phone.type).toBe("tel");
    expect(phone.getAttribute("autocomplete")).toBe("tel");
  });

  it("does not validate or submit when only the language changes", async () => {
    const user = userEvent.setup();
    render(<BilingualFieldLabelsDemo />);

    await user.click(screen.getByRole("button", { name: /switch to english/i }));

    expect(screen.queryByText(/full name is required/i)).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });
});
