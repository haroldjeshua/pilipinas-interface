"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
  CardEyebrow,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CardDemo() {
  return (
    <div className="not-typeset grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <div>
            <CardEyebrow>PSA · 2026</CardEyebrow>
            <CardTitle>First-year scholars</CardTitle>
            <CardDescription>214 received · 96 forwarded to the district office.</CardDescription>
          </div>
          <CardAction>
            <Badge color="amber" variant="dot">For review</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <dl className="m-0 grid grid-cols-2 gap-3">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-neutral-500">Approved</dt>
              <dd className="m-0 font-mono text-[18px] tabular-nums text-neutral-900 dark:text-neutral-100">38</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-neutral-500">On hold</dt>
              <dd className="m-0 font-mono text-[18px] tabular-nums text-neutral-900 dark:text-neutral-100">12</dd>
            </div>
          </dl>
        </CardContent>
        <CardFooter className="justify-between">
          <span className="text-[11px] text-neutral-500">Updated 2 hours ago</span>
          <Button size="compact" variant="tertiary">View list</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardEyebrow>LGU · NCR</CardEyebrow>
            <CardTitle>Barangay caravan</CardTitle>
            <CardDescription>4 of 17 cities done. Weekends of the 12th and 19th.</CardDescription>
          </div>
          <CardAction>
            <Badge color="emerald" variant="dot">On track</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="m-0 text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
            Bring one government-issued ID and the project brief. Walk-ins are accepted after 9am.
          </p>
        </CardContent>
        <CardFooter className="justify-between">
          <span className="text-[11px] text-neutral-500">Next: Caloocan</span>
          <Button size="compact" variant="tertiary">Get directions</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
