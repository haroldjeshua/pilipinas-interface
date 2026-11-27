"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Banner, BannerTitle, BannerDescription } from "@/components/ui/banner";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import {
  LocationSelector,
  type LocationSelection,
  EMPTY_SELECTION,
  type PsgcEntry,
} from "@/components/ui/location-selector";
import { PSGC_STABLE_RELEASE } from "@/lib/psgc-regions";

// Illustrative subset; production front-ends consume a verified PSA export.
const DEMO_DATA: readonly PsgcEntry[] = [
  { code: "DEMO-PROV-NCR", name: "Manila Area (illustrative)", level: "province", parentCode: "1300000000" },
  { code: "DEMO-CITY-MANILA", name: "Manila City", level: "city", parentCode: "DEMO-PROV-NCR" },
  { code: "DEMO-BRGY-MANILA-1", name: "Barangay 1 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-MANILA" },
  { code: "DEMO-BRGY-MANILA-2", name: "Barangay 2 (illustrative)", level: "barangay", parentCode: "DEMO-CITY-MANILA" },
  { code: "DEMO-PROV-DAVAO", name: "Davao del Sur (illustrative)", level: "province", parentCode: "1100000000" },
  { code: "DEMO-CITY-DAVAO", name: "Davao City", level: "city", parentCode: "DEMO-PROV-DAVAO" },
  { code: "DEMO-BRGY-DAVAO-BUNAWAN", name: "Bunawan (illustrative)", level: "barangay", parentCode: "DEMO-CITY-DAVAO" },
  { code: "DEMO-BRGY-DAVAO-BUHANGIN", name: "Buhangin (illustrative)", level: "barangay", parentCode: "DEMO-CITY-DAVAO" },
];

const YEAR_LEVELS = ["1st year", "2nd year", "3rd year", "4th year"] as const;
const STEP_LABELS = ["About you", "Location", "Eligibility", "Review and submit"] as const;

export function ApplicationDemo() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState<LocationSelection>(EMPTY_SELECTION);
  const [yearLevel, setYearLevel] = useState<string | null>(null);
  const [income, setIncome] = useState("");
  const [indigent, setIndigent] = useState(false);
  const [shareDswd, setShareDswd] = useState(false);
  const [certified, setCertified] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);

  const identityReady = name.trim().length >= 2 && contact.trim().length >= 7;
  const locationReady = location.barangay.length > 0;
  const eligibilityReady = yearLevel !== null && income.trim().length > 0;
  const consentReady = certified;
  const ready = [identityReady, locationReady, eligibilityReady, consentReady];
  const allReady = ready.every(Boolean);

  const summary = useMemo(
    () => [
      ["Name", name || "—"],
      ["Contact", contact || "—"],
      [
        "Address",
        location.region
          ? `${location.region} · ${location.province} · ${location.city} · ${location.barangay}`
          : "—",
      ],
      ["Year level", yearLevel ?? "—"],
      ["Annual household income", income ? `₱${income}` : "—"],
      ["Certified indigent", indigent ? "Yes (Listahanan)" : "No"],
      ["Share with DSWD", shareDswd ? "Authorized" : "Not authorized"],
    ],
    [name, contact, location, yearLevel, income, indigent, shareDswd],
  );

  if (submitted) {
    return (
      <Banner status="success" variant="inline" contrast="high">
        <BannerTitle>Application received</BannerTitle>
        <BannerDescription>
          Reference number <span className="font-mono font-semibold">{submitted}</span>. Keep
          this number and bring any government-issued ID on release day.
        </BannerDescription>
      </Banner>
    );
  }

  return (
    <div className="not-typeset flex max-w-lg flex-col gap-4">
      <div aria-live="polite" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] text-neutral-500">
        Step {step + 1} of 4 · {STEP_LABELS[step]}
        <Badge color={allReady ? "emerald" : "amber"} variant="dot">
          {allReady ? "Ready to submit" : "Incomplete"}
        </Badge>
      </div>

      {step === 0 && (
        <div className="flex flex-col gap-3">
          <Field>
            <FieldContent>
              <FieldLabel htmlFor="scholar-name">Full name</FieldLabel>
              <Input id="scholar-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="As written on your birth certificate" />
            </FieldContent>
          </Field>
          <Field>
            <FieldContent>
              <FieldLabel htmlFor="scholar-contact">Mobile number</FieldLabel>
              <FieldDescription>SMS advisories about your application go here.</FieldDescription>
              <Input id="scholar-contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="09xx xxx xxxx" inputMode="numeric" />
            </FieldContent>
          </Field>
          <div className="flex justify-end">
            <Button onClick={() => setStep(1)} disabled={!identityReady}>
              Next: Location
            </Button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-3">
          <LocationSelector
            data={DEMO_DATA}
            value={location}
            onChange={setLocation}
            legend="Permanent address"
            dataCurrency={`${PSGC_STABLE_RELEASE} (demonstration data)`}
          />
          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep(0)}>
              Back
            </Button>
            <Button onClick={() => setStep(2)} disabled={!locationReady}>
              Next: Eligibility
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-4">
          <RadioGroup value={yearLevel ?? undefined} onValueChange={setYearLevel}>
            {YEAR_LEVELS.map((level, index) => (
              <RadioItem key={level} value={level} index={index} label={`${level} college`} />
            ))}
          </RadioGroup>
          <Field>
            <FieldContent>
              <FieldLabel htmlFor="income">Annual household income (₱)</FieldLabel>
              <FieldDescription>Enter the year&apos;s estimate for your household.</FieldDescription>
              <Input id="income" inputMode="numeric" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="e.g. 180000" />
            </FieldContent>
          </Field>
          <label className="flex items-start gap-3 text-[13px] leading-5 text-neutral-700 dark:text-neutral-200">
            <Checkbox checked={indigent} onCheckedChange={(next: boolean) => setIndigent(next)} />
            Certified indigent household (Listahanan/DSWD)
          </label>
          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(3)} disabled={!eligibilityReady}>
              Next: Review
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Review your application</CardTitle>
            <CardDescription>Nothing here is submitted until you press the button.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[13px]">
              {summary.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-neutral-500 dark:text-neutral-400">{k}</dt>
                  <dd className="text-neutral-800 dark:text-neutral-100">{v}</dd>
                </div>
              ))}
            </dl>
            <Switch checked={shareDswd} onToggle={() => setShareDswd(!shareDswd)} label="Authorize DSWD to cross-check household data" />
            <label className="flex items-start gap-3 text-[13px] leading-5 text-neutral-700 dark:text-neutral-200">
              <Checkbox checked={certified} onCheckedChange={(next: boolean) => setCertified(next)} />
              I certify that the information above is true and agree to the program guidelines.
            </label>
            <div className="flex justify-between gap-3">
              <Button variant="secondary" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button onClick={() => setSubmitted(`2026-${String(Math.floor(Math.random() * 9000) + 1000)}`)} disabled={!consentReady}>
                Submit application
              </Button>
            </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Accordion type="single" collapsible>
        <AccordionItem value="disclosure">
          <AccordionTrigger>Where does my data go?</AccordionTrigger>
          <AccordionContent>
            Applications are verified by the barangay office and forwarded to the municipal
            scholarship committee. Sharing with DSWD only happens with your authorization above.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
