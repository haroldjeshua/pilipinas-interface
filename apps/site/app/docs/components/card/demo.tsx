"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export function CardDemo() {
  return (
    <div className="not-typeset grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Scholarships</CardTitle>
          <CardDescription>First-year barangay scholars, SY 2026.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-[13px] text-neutral-600 dark:text-neutral-300">
            214 received · 96 forwarded to the district office · 38 approved.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Barangay caravan</CardTitle>
          <CardDescription>NCR batch, weekends of the 12th.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-[13px] text-neutral-600 dark:text-neutral-300">
            4 of 17 cities done. Bring any government-issued ID and the project brief.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
