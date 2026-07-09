"use client";

import { useState } from "react";

export function PhAddressInputDemo() {
  const [region, setRegion] = useState("");
  const [province, setProvince] = useState("");
  return (
    <div className="not-prose rounded-xl border border-border-subtle overflow-hidden">
      <div className="px-4 py-3 bg-surface-muted border-b border-border-subtle">
        <span className="text-xs font-medium text-text-tertiary uppercase tracking-wider">Live Demo — PH Address Input</span>
      </div>
      <div className="p-4 space-y-3">
        <Field label="Rehiyon / Region">
          <select value={region} onChange={(e) => { setRegion(e.target.value); setProvince(""); }} className="w-full rounded-lg border border-border-default bg-surface-base px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ph-blue-500">
            <option value="">Pumili ng rehiyon...</option>
            <option value="ncr">National Capital Region (NCR)</option>
            <option value="car">Cordillera Administrative Region (CAR)</option>
            <option value="1">Region I — Ilocos</option>
          </select>
        </Field>
        {region && (
          <Field label="Lalawigan / Province">
            <select value={province} onChange={(e) => setProvince(e.target.value)} className="w-full rounded-lg border border-border-default bg-surface-base px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ph-blue-500">
              <option value="">Pumili ng lalawigan...</option>
              {region === "ncr" && <option value="manila">Manila</option>}
              {region === "car" && <option value="benguet">Benguet</option>}
              {region === "1" && <option value="ilocos-norte">Ilocos Norte</option>}
            </select>
          </Field>
        )}
        {province && (
          <Field label="Lungsod / City">
            <select className="w-full rounded-lg border border-border-default bg-surface-base px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ph-blue-500">
              <option value="">Pumili ng lungsod...</option>
            </select>
          </Field>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-text-primary">{label}</label>
      {children}
    </div>
  );
}

export function MultiStepFlowDemo() {
  const [step, setStep] = useState(1);
  const steps = ["Eligibility", "Information", "Documents", "Review", "Confirmation"];
  return (
    <div className="not-prose rounded-xl border border-border-subtle overflow-hidden">
      <div className="px-4 py-3 bg-surface-muted border-b border-border-subtle">
        <span className="text-xs font-medium text-text-tertiary uppercase tracking-wider">Live Demo — Multi-Step Service Flow</span>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-0 mb-6">
          {steps.map((s, i) => (
            <div key={s} className="flex-1 flex flex-col items-center">
              <div className={`size-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                i + 1 === step ? "bg-ph-blue-600 text-white" : i + 1 < step ? "bg-ph-green-500 text-white" : "bg-surface-muted text-text-tertiary"
              }`}>
                {i + 1 < step ? "✓" : i + 1}
              </div>
              <span className="text-[10px] text-text-tertiary mt-1 text-center leading-tight max-w-16">{s}</span>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border-subtle p-4 bg-surface-base text-center">
          <p className="text-sm text-text-primary font-medium">Step {step}: {steps[step - 1]}</p>
          <p className="text-xs text-text-tertiary mt-1">Interactive demo — click below to navigate</p>
        </div>
        <div className="flex justify-between mt-4">
          <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1} className="px-3 py-1.5 text-xs rounded-md border border-border-default bg-surface-base text-text-primary disabled:opacity-40 hover:bg-surface-muted transition-colors">
            Previous
          </button>
          <button onClick={() => setStep(Math.min(5, step + 1))} disabled={step === 5} className="px-3 py-1.5 text-xs rounded-md bg-ph-blue-600 text-white disabled:opacity-40 hover:bg-ph-blue-700 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export function BilingualLabelsDemo() {
  const [lang, setLang] = useState<"fil" | "en">("fil");
  const toggle = () => setLang(lang === "fil" ? "en" : "fil");
  return (
    <div className="not-prose rounded-xl border border-border-subtle overflow-hidden">
      <div className="px-4 py-3 bg-surface-muted border-b border-border-subtle flex items-center justify-between">
        <span className="text-xs font-medium text-text-tertiary uppercase tracking-wider">Live Demo — Bilingual Field Labels</span>
        <button onClick={toggle} className="text-xs text-text-secondary hover:text-text-primary transition-colors">
          {lang === "fil" ? "Switch to English" : "Switch to Filipino"}
        </button>
      </div>
      <div className="p-4 space-y-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text-primary">
            {lang === "fil" ? "Pangalan" : "Full Name"}
          </label>
          <input
            type="text"
            placeholder={lang === "fil" ? "Ilagay ang iyong pangalan" : "Enter your full name"}
            className="w-full rounded-lg border border-border-default bg-surface-base px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ph-blue-500"
          />
          <p className="text-xs text-text-tertiary">
            {lang === "fil"
              ? "Tulad ng nakasaad sa iyong government ID"
              : "As shown on your government ID"}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text-primary">
            {lang === "fil" ? "Email" : "Email Address"}
          </label>
          <input
            type="email"
            placeholder={lang === "fil" ? "halimbawa@email.com" : "you@email.com"}
            className="w-full rounded-lg border border-border-default bg-surface-base px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ph-blue-500"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-text-primary">
            {lang === "fil" ? "Telepono" : "Phone Number"}
          </label>
          <input
            type="tel"
            placeholder="+63 9XX XXX XXXX"
            className="w-full rounded-lg border border-border-default bg-surface-base px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ph-blue-500"
          />
          <p className="text-xs text-status-error-text">
            {lang === "fil" ? "Kinakailangan ang field na ito" : "This field is required"}
          </p>
        </div>
      </div>
    </div>
  );
}
