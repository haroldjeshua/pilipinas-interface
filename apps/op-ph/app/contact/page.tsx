import type { Metadata } from "next";
import { CONTACT_URL } from "@/lib/documents";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="max-w-[760px]">
        <p
          data-op-mono
          className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
        >
          CONTACT
        </p>
        <h1 data-op-display className="op-display-page mt-4">
          Contact.
        </h1>
        <p className="mt-4 font-serif text-lg leading-7 text-[var(--op-graphite)]">
          The address and phone number below are copied from the official
          contact page. This exploration has no form.
        </p>

        <address className="mt-10 not-italic">
          <p data-op-reading>
            Office of the President of the Philippines
            <br />
            Malacañang Complex, J.P. Laurel Street
            <br />
            San Miguel, 1005 Manila City
          </p>
          <p className="mt-4">
            <span data-op-mono className="text-[10px] text-[var(--op-graphite)]">
              TRUNK LINE
            </span>
            <br />
            <a
              href="tel:+63282498310"
              className="font-serif text-xl underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              (02) 8249-83-10
            </a>
          </p>
        </address>

        <p className="mt-10">
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            Official contact page →
          </a>
        </p>
      </div>
    </main>
  );
}
