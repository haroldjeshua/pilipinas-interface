import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, afterEach } from "vitest";
import * as React from "react";

import { AddressField, type AddressFieldValue } from "@/components/ui/address-field";

afterEach(cleanup);

const provinces = [
  { code: "1373", name: "Metro Manila (NCR)", regionCode: "13" },
  { code: "0103", name: "Ilocos Norte", regionCode: "01" },
] as const;

const cities = [
  { code: "137401", name: "Manila (City)", provinceCode: "1373", kind: "City" as const },
  { code: "010301", name: "Laoag (City)", provinceCode: "0103", kind: "City" as const },
] as const;

function harness(initial: AddressFieldValue = {}) {
  const onChange = vi.fn();
  function Wrapper() {
    const [value, setValue] = React.useState<AddressFieldValue>(initial);
    return (
      <AddressField
        value={value}
        onChange={(next) => {
          setValue(next);
          onChange(next);
        }}
        provinces={provinces}
        cities={cities}
      />
    );
  }
  return { onChange, ...render(<Wrapper />) };
}

describe("AddressField", () => {
  it("lists all 17 PSGC regions with NCR first", () => {
    render(<AddressField value={{}} onChange={() => {}} />);
    const options = Array.from((screen.getByLabelText(/Rehiyon/i) as HTMLSelectElement).options);
    // first option is the placeholder, then NCR
    expect(options[1].textContent).toContain("NCR");
    expect(options).toHaveLength(18);
  });

  it("keeps province and city selects disabled until a region is chosen", () => {
    render(<AddressField value={{}} onChange={() => {}} provinces={provinces} cities={cities} />);
    expect((screen.getByLabelText(/Lalawigan/i) as HTMLSelectElement).disabled).toBe(true);
    expect((screen.getByLabelText(/Lungsod o Bayan/i) as HTMLSelectElement).disabled).toBe(true);
  });

  it("cascades region → province → city and resets downstream values", async () => {
    const { onChange } = harness({ region: "13", province: "1373", cityMunicipality: "137401" });
    const regionSelect = screen.getByLabelText(/Rehiyon/i);
    await userEvent.selectOptions(regionSelect, "01");
    const lastCall = onChange.mock.calls.at(-1)?.[0] as AddressFieldValue;
    expect(lastCall.region).toBe("01");
    expect(lastCall.province).toBeUndefined();
    expect(lastCall.cityMunicipality).toBeUndefined();
  });

  it("enables province select only when region chosen and data provided", async () => {
    const { onChange } = harness({ region: "01" });
    const province = screen.getByLabelText(/Lalawigan/i) as HTMLSelectElement;
    expect(province.disabled).toBe(false);
    await userEvent.selectOptions(province, "0103");
    expect(onChange).toHaveBeenCalled();
    const last = onChange.mock.calls.at(-1)?.[0] as AddressFieldValue;
    expect(last.province).toBe("0103");
  });

  it("warns instead of pretending when province data is missing", () => {
    render(<AddressField value={{ region: "13" }} onChange={() => {}} language="en" />);
    expect(screen.getByText(/Province list not loaded/i)).toBeTruthy();
    expect((screen.getByLabelText(/Province/i) as HTMLSelectElement).disabled).toBe(true);
  });

  it("exposes errors via role=alert and aria-invalid", () => {
    render(
      <AddressField value={{}} onChange={() => {}} errors={{ region: "Pumili ng rehiyon." }} />
    );
    expect(screen.getByRole("alert").textContent).toContain("Pumili ng rehiyon.");
    expect(screen.getByLabelText(/Rehiyon/i).getAttribute("aria-invalid")).toBe("true");
  });

  it("renders Filipino labels with lang=fil by default and English on demand", () => {
    const { unmount, container } = render(<AddressField value={{}} onChange={() => {}} />);
    expect(container.querySelector('label[lang="fil"]')).not.toBeNull();
    unmount();
    const second = render(<AddressField value={{}} onChange={() => {}} language="en" />);
    expect(second.container.querySelector('label[lang="en"]')).not.toBeNull();
  });
});
