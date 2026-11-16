import Link from "next/link";
import { LogoMark } from "@/components/site-header";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col px-4">
      <section className="flex min-h-[calc(100svh-3rem)] flex-col justify-center py-16">
        <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-neutral-900 text-neutral-50 dark:bg-neutral-100 dark:text-neutral-900">
          <LogoMark />
        </div>
        <h1 className="text-[42px] font-semibold leading-[1.02] tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-6xl">
          Pilipinas<br />Interface
        </h1>
        <p className="mt-5 max-w-md text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
          A design and component system for interfaces built in the
          Philippines — foundations, components, and patterns, installed
          with the shadcn CLI.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Link
            href="/docs/get-started"
            className="inline-flex h-9 items-center rounded-md bg-neutral-900 px-4 text-[13px] font-medium text-neutral-50 transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
          >
            Get Started
          </Link>
          <Link
            href="/docs/components/button"
            className="inline-flex h-9 items-center rounded-md border border-neutral-200 px-4 text-[13px] font-medium text-neutral-800 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-900"
          >
            Button
          </Link>
        </div>
        <dl className="mt-14 grid max-w-lg grid-cols-2 gap-6 border-t border-neutral-200 pt-6 text-[12px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
          <div>
            <dt className="font-medium text-neutral-700 dark:text-neutral-300">Distribution</dt>
            <dd className="mt-1">shadcn registry + copyable source</dd>
          </div>
          <div>
            <dt className="font-medium text-neutral-700 dark:text-neutral-300">Primitives</dt>
            <dd className="mt-1">Radix / Base UI, motion via springs</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
