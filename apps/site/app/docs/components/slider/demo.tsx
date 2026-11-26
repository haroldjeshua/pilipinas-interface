"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";

export function SliderDemo() {
  const [household, setHousehold] = useState(3);
  const [income, setIncome] = useState(180000);
  const [band, setBand] = useState(1);
  const [range, setRange] = useState<[number, number]>([20, 70]);

  return (
    <div className="not-typeset flex w-full max-w-md flex-col gap-6">
      <Slider
        label="Household size"
        value={household}
        onChange={(value) => setHousehold(value as number)}
        min={1}
        max={10}
        step={1}
      />
      <Slider
        size="compact"
        label="Monthly income"
        value={income}
        onChange={(value) => setIncome(value as number)}
        min={0}
        max={500000}
        step={5000}
        formatValue={(value) => `₱ ${value.toLocaleString("en-PH")}`}
      />
      <Slider
        label="Dependents"
        value={band}
        onChange={(value) => setBand(value as number)}
        steps={[0, 1, 2, 4, 6]}
        showSteps
        formatValue={(value) => `${value} ${value === 1 ? "dependent" : "dependents"}`}
      />
      <Slider
        size="compact"
        label="Age range"
        value={range}
        onChange={(value) => setRange(value as [number, number])}
        min={0}
        max={100}
        step={1}
      />
    </div>
  );
}
