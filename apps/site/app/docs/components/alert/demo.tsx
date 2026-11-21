"use client";

import {
  Alert,
  AlertIcon,
  AlertContent,
  AlertTitle,
  AlertDescription,
} from "@/components/ui/alert";

export function AlertDemo() {
  return (
    <div className="not-typeset flex w-full flex-col gap-3">
      <Alert variant="default">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>How this queue works</AlertTitle>
          <AlertDescription>It reflects prompts in your category over the selected range.</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="warning">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Refresh budget almost used</AlertTitle>
          <AlertDescription>You are near this month&apos;s limit for this category.</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="success">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Export is ready</AlertTitle>
          <AlertDescription>Your CSV finished generating and is ready to download.</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="destructive">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Data did not load</AlertTitle>
          <AlertDescription>We could not load responses for this run. Retry shortly.</AlertDescription>
        </AlertContent>
      </Alert>
    </div>
  );
}
