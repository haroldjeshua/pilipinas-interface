"use client";

import { useState } from "react";
import { RadioGroup, RadioItem } from "@/components/ui/radio-group";

export function RadioGroupDemo() {
  const [channel, setChannel] = useState("sms");
  return (
    <RadioGroup value={channel} onValueChange={setChannel}>
      <RadioItem value="sms" index={0} label="SMS advisories only — convergence of mobile-first notification" />
      <RadioItem value="email" index={1} label="Email and SMS — full ledger and receipts" />
      <RadioItem value="office" index={2} label="In-person at the hall only — no digital channel" />
    </RadioGroup>
  );
}
