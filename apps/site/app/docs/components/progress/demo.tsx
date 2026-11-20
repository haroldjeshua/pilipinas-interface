"use client";

import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export function ProgressDemo() {
  const [value, setValue] = useState(40);
  const [processing, setProcessing] = useState(false);

  return (
    <div className="not-typeset flex w-full max-w-md flex-col gap-5">
      <Progress
        label="Documents reviewed"
        value={processing ? undefined : value}
        max={100}
        showValue={!processing}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="compact" onClick={() => setValue((n) => Math.min(100, n + 20))}>
          Advance
        </Button>
        <Button size="compact" variant="tertiary" onClick={() => setValue(0)}>
          Reset
        </Button>
        <Switch label="Unknown duration" checked={processing} onToggle={() => setProcessing((v) => !v)} />
      </div>
      <Progress label="Checking your reference" value={undefined} />
    </div>
  );
}
