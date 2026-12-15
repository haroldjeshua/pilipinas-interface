"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
} from "@/components/ui/select";
import { LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { contrastRatio, formatRatio } from "@/lib/color-contrast";
import { SECTORS, THEMES } from "./gallery";

// Pairs are read from the gallery's own study data, so this lab can never
// drift behind the studies above it: every cultural theme's ink on its
// ground, and every sector's ink on its fill.
const THEME_PAIRS = THEMES.map((theme) => ({ name: theme.name, ink: theme.ink, ground: theme.ground }));
const SECTOR_PAIRS = SECTORS.map((sector) => ({ name: sector.name, ink: sector.ink, ground: sector.fill }));

type Pair = { name: string; ink: string; ground: string };

const ALL_PAIRS: Pair[] = [...THEME_PAIRS, ...SECTOR_PAIRS];

/** One option row: a split swatch of ground over ink, the study name, and
 *  the ratio it measures — readable at a glance without opening anything. */
function PairRow({ pair }: { pair: Pair }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden
        className="size-3.5 shrink-0 rounded-full border border-black/10 dark:border-white/20"
        style={{ background: `linear-gradient(135deg, ${pair.ground} 50%, ${pair.ink} 50%)` }}
      />
      <span className="truncate">{pair.name}</span>
      <span className="ml-auto font-mono text-[10px] tabular-nums opacity-60">
        {formatRatio(contrastRatio(pair.ink, pair.ground))}
      </span>
    </span>
  );
}

function Verdict({ pass, label }: { pass: boolean; label: string }) {
  return (
    <Badge color={pass ? "emerald" : "red"} variant="dot">
      {label} {pass ? "pass" : "fail"}
    </Badge>
  );
}

/** A working contrast checker: every theme and sector pair from the gallery
 *  is measured against its own ground, and any CSS colour can be typed to
 *  test a new one. */
export function ContrastLab() {
  const [ink, setInk] = useState<string>(THEME_PAIRS[1].ink);
  const [ground, setGround] = useState<string>(THEME_PAIRS[1].ground);
  const value = contrastRatio(ink, ground);
  // The select mirrors the inputs: it names the pair only while ink and
  // ground still match a study exactly, and falls back to Custom pair the
  // moment either field is edited by hand.
  const pairName = ALL_PAIRS.find((pair) => pair.ink === ink && pair.ground === ground)?.name ?? "";
  const selectPair = (name: string) => {
    const pair = ALL_PAIRS.find((item) => item.name === name);
    if (!pair) return;
    setInk(pair.ink);
    setGround(pair.ground);
  };

  return (
    <LabFrame>
      <LabToolbar>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="contrast-pair"
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400"
          >
            Study pair
          </label>
          <div className="w-[210px]">
            <Select value={pairName} onValueChange={selectPair} size="compact">
              <SelectTrigger id="contrast-pair" className="w-full" placeholder="Custom pair" />
              <SelectContent>
                <SelectLabel>Cultural studies</SelectLabel>
                {THEME_PAIRS.map((pair, index) => (
                  <SelectItem key={pair.name} index={index} value={pair.name}>
                    <PairRow pair={pair} />
                  </SelectItem>
                ))}
                <SelectSeparator />
                <SelectLabel>Sectors</SelectLabel>
                {SECTOR_PAIRS.map((pair, index) => (
                  <SelectItem key={pair.name} index={THEME_PAIRS.length + index} value={pair.name}>
                    <PairRow pair={pair} />
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button
          size="compact"
          variant="tertiary"
          onClick={() => { setInk(ground); setGround(ink); }}
        >
          Swap
        </Button>
      </LabToolbar>

      <div className="grid gap-4 p-4 md:grid-cols-[220px_1fr] md:p-5">
        <div className="flex flex-col gap-3">
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400" htmlFor="contrast-ink">
              Ink
            </label>
            <Input id="contrast-ink" value={ink} onChange={(event) => setInk(event.target.value)} />
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400" htmlFor="contrast-ground">
              Ground
            </label>
            <Input id="contrast-ground" value={ground} onChange={(event) => setGround(event.target.value)} />
          </div>
          <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
            <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">Measured ratio</p>
            <p className="m-0 mt-1 text-[28px] font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
              {formatRatio(value)}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Verdict pass={value >= 4.5} label="AA text" />
              <Verdict pass={value >= 3} label="AA large" />
              <Verdict pass={value >= 7} label="AAA" />
            </div>
          </div>
        </div>

        <div
          className="flex min-h-48 flex-col justify-between rounded-xl border p-5"
          style={{ background: ground, color: ink, borderColor: ink }}
        >
          <div>
            <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">Preview on its own ground</p>
            <p className="m-0 mt-2 text-[18px] font-medium leading-snug">
              Malinaw na serbisyo para sa lahat.
            </p>
            <p className="m-0 mt-2 max-w-[46ch] text-[12px] leading-5 opacity-80">
              Keep the reference number. You can check the status of this application any time.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-md border px-2 py-1 text-[11px]" style={{ borderColor: ink }}>In review</span>
            <span className="rounded-md px-2 py-1 text-[11px] underline underline-offset-2">Check status</span>
          </div>
        </div>
      </div>

      <LabReadout>
        <span>WCAG 2.2 floors: 4.5 text · 3 large · 7 AAA</span>
        <span>measured against the study&apos;s own ground</span>
      </LabReadout>
    </LabFrame>
  );
}
