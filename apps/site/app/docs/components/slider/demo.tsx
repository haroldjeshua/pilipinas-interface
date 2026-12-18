"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";

const panel = "rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900";
const caption = "mb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400";

export function SliderDemo() {
  const [household, setHousehold] = useState(3);
  const [income, setIncome] = useState(180000);
  const [band, setBand] = useState(1);
  const [range, setRange] = useState<[number, number]>([20, 70]);

  return (
    <div className="not-typeset grid w-full gap-3 md:grid-cols-2">
      <div className={panel}>
        <p className={caption}>Household size</p>
        <Slider
          label="People"
          value={household}
          onChange={(value) => setHousehold(value as number)}
          min={1}
          max={10}
          step={1}
          valuePosition="right"
        />
      </div>
      <div className={panel}>
        <p className={caption}>Monthly income</p>
        <Slider
          size="compact"
          label="Peso amount"
          value={income}
          onChange={(value) => setIncome(value as number)}
          min={0}
          max={500000}
          step={5000}
          formatValue={(value) => `₱ ${value.toLocaleString("en-PH")}`}
          valuePosition="right"
        />
      </div>
      <div className={panel}>
        <p className={caption}>Dependents</p>
        <Slider
          label="Count"
          value={band}
          onChange={(value) => setBand(value as number)}
          steps={[0, 1, 2, 4, 6]}
          showSteps
          track="bar"
          formatValue={(value) => `${value}`}
          valuePosition="right"
        />
      </div>
      <div className={panel}>
        <p className={caption}>Age range</p>
        <Slider
          size="compact"
          label="Years"
          value={range}
          onChange={(value) => setRange(value as [number, number])}
          min={0}
          max={100}
          step={1}
          track="bar"
          valuePosition="right"
        />
      </div>
    </div>
  );
}
