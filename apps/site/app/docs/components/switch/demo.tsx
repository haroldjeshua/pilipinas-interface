"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export function SwitchDemo() {
  const [newsletter, setNewsletter] = useState(true);
  const [accessibility, setAccessibility] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <Switch
        checked={newsletter}
        onToggle={() => setNewsletter(!newsletter)}
        label="Receive the barangay newsletter"
      />
      <Switch
        checked={accessibility}
        onToggle={() => setAccessibility(!accessibility)}
        label="Require accessibility-statement acknowledgement on submission"
      />
    </div>
  );
}
