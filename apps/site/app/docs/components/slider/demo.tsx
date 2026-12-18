"use client";

import { useState, type ReactNode } from "react";
import { Slider } from "@/components/ui/slider";

const peso = (value: number) => `₱ ${value.toLocaleString("en-PH")}`;

/** One captioned specimen row inside a section canvas. */
function Row({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="w-full">
      <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
        {caption}
      </p>
      {children}
    </div>
  );
}

/** Opening canvas: the default-step slider as shipped. */
export function SliderDemo() {
  const [household, setHousehold] = useState(3);
  return (
    <div className="w-full max-w-md">
      <Slider
        label="Household size"
        value={household}
        onChange={(value) => setHousehold(value as number)}
        min={1}
        max={10}
        step={1}
      />
    </div>
  );
}

export function SliderTracksDemo() {
  const [income, setIncome] = useState(180000);
  const [fine, setFine] = useState(320000);
  return (
    <div className="flex w-full flex-col gap-5">
      <Row caption="Pill — monthly income">
        <Slider
          size="compact"
          label="Peso amount"
          value={income}
          onChange={(value) => setIncome(value as number)}
          min={0}
          max={500000}
          step={5000}
          formatValue={peso}
          valuePosition="right"
        />
      </Row>
      <Row caption="Bar — monthly income">
        <Slider
          size="compact"
          track="bar"
          label="Peso amount"
          value={fine}
          onChange={(value) => setFine(value as number)}
          min={0}
          max={500000}
          step={5000}
          formatValue={peso}
          valuePosition="right"
        />
      </Row>
    </div>
  );
}

export function SliderStepsDemo() {
  const [barCount, setBarCount] = useState(2);
  const [pillCount, setPillCount] = useState(1);
  return (
    <div className="flex w-full flex-col gap-5">
      <Row caption="Bar ticks — dependents">
        <Slider
          track="bar"
          label="Count"
          value={barCount}
          onChange={(value) => setBarCount(value as number)}
          steps={[0, 1, 2, 4, 6]}
          showSteps
          valuePosition="right"
        />
      </Row>
      <Row caption="Pill dots — dependents">
        <Slider
          label="Count"
          value={pillCount}
          onChange={(value) => setPillCount(value as number)}
          steps={[0, 1, 2, 4, 6]}
          showSteps
          valuePosition="right"
        />
      </Row>
    </div>
  );
}

export function SliderRangeDemo() {
  const [ageRange, setAgeRange] = useState<[number, number]>([20, 70]);
  const [incomeBand, setIncomeBand] = useState<[number, number]>([50000, 250000]);
  return (
    <div className="flex w-full flex-col gap-5">
      <Row caption="Bar range — age">
        <Slider
          track="bar"
          label="Years"
          value={ageRange}
          onChange={(value) => setAgeRange(value as [number, number])}
          min={0}
          max={100}
          step={1}
          valuePosition="right"
        />
      </Row>
      <Row caption="Pill range — income band">
        <Slider
          size="compact"
          label="Peso amount"
          value={incomeBand}
          onChange={(value) => setIncomeBand(value as [number, number])}
          min={0}
          max={500000}
          step={5000}
          formatValue={peso}
          valuePosition="right"
        />
      </Row>
    </div>
  );
}

export function SliderLayoutsDemo() {
  const [household, setHousehold] = useState(3);
  const [volume, setVolume] = useState(60);
  return (
    <div className="flex w-full flex-col gap-5">
      <Row caption="Pips — household size">
        <Slider
          variant="pips"
          label="Household size"
          value={household}
          onChange={(value) => setHousehold(value as number)}
          min={1}
          max={10}
          step={1}
        />
      </Row>
      <Row caption="Scrubber — volume">
        <Slider
          variant="scrubber"
          label="Volume"
          value={volume}
          onChange={(value) => setVolume(value as number)}
          min={0}
          max={100}
          step={1}
          formatValue={(value) => `${value}%`}
        />
      </Row>
    </div>
  );
}

export function SliderValuesDemo() {
  const [income, setIncome] = useState(180000);
  const [household, setHousehold] = useState(4);
  const [volume, setVolume] = useState(60);
  return (
    <div className="flex w-full flex-col gap-5">
      <Row caption="Top — income">
        <Slider
          size="compact"
          label="Peso amount"
          value={income}
          onChange={(value) => setIncome(value as number)}
          min={0}
          max={500000}
          step={5000}
          formatValue={peso}
          valuePosition="top"
        />
      </Row>
      <Row caption="Right — household size">
        <Slider
          size="compact"
          label="People"
          value={household}
          onChange={(value) => setHousehold(value as number)}
          min={1}
          max={10}
          step={1}
          valuePosition="right"
        />
      </Row>
      <Row caption="Tooltip — volume (hover or press)">
        <Slider
          size="compact"
          label="Volume"
          value={volume}
          onChange={(value) => setVolume(value as number)}
          min={0}
          max={100}
          step={1}
          formatValue={(value) => `${value}%`}
          valuePosition="tooltip"
        />
      </Row>
    </div>
  );
}

export function SliderStatesDemo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <Row caption="Disabled — bar">
        <Slider track="bar" label="Volume" value={40} onChange={() => {}} disabled />
      </Row>
      <Row caption="Disabled — pips">
        <Slider
          variant="pips"
          label="Household size"
          value={3}
          onChange={() => {}}
          min={1}
          max={10}
          disabled
        />
      </Row>
    </div>
  );
}
