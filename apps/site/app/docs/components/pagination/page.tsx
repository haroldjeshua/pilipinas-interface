import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { PaginationDemo } from "./demo";

export const metadata: Metadata = { title: "Pagination" };

export default function PaginationPage() {
  return (
    <ComponentArticle slug="pagination" title="Pagination"
      lede="Moves through a known number of pages. The current page reads as current, and the controls stay usable without a pointer."
    >
      <div className="not-typeset my-5">
        <PaginationDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Pagination</code> takes a 1-based <code>page</code>, a <code>totalPages</code> count and an
        <code>onPageChange</code> callback. It composes <code>Button</code>, so the controls follow the
        shared size ladder, press behavior and focus ring. Previous and next are disabled at the ends.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>page</code>: current page, 1-based. The consumer owns the state.</li>
        <li><code>totalPages</code>: page count. Nothing renders when it is one or fewer.</li>
        <li><code>onPageChange</code>: called with the requested page.</li>
        <li><code>label</code>: accessible name for the navigation landmark, default &ldquo;Pagination&rdquo;.</li>
        <li><code>siblings</code>: pages shown on each side of the current page, default 1.</li>
        <li><code>variant="numbers" | "info" | "go-to" | "range"</code>: the layout around the same page controls.</li>
        <li><code>totalItems</code>, <code>pageSize</code>, <code>pageSizes</code>, <code>onPageSizeChange</code>: used by the info page-size selector and the range readout.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The first and last pages always appear. A single missing page becomes a real button rather than
        an ellipsis; larger gaps collapse to one ellipsis. Arrow keys move between buttons through
        normal browser focus, and the current page carries <code>aria-current="page"</code>. The
        info variant adds a page count and optional page-size selector. The go-to variant adds a number
        field that commits on submit. The range variant replaces the numbered strip with a row count,
        a page-size selector and the edge controls.
      </p>

      <h2>Accessibility</h2>
      <p>
        The control is a labelled <code>nav</code> landmark. Every page has its own accessible name,
        and the icon-only edge buttons are named &ldquo;Previous page&rdquo; and &ldquo;Next page&rdquo;.
        The ellipsis is hidden from assistive technology because it offers no action.
      </p>

      <h2>Responsive</h2>
      <p>
        Keep the ellipsis collapse on narrow panels; shrinking the buttons would break the hit area.
        For very wide page counts, consider search or filtering instead of growing the strip.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/table">Table</a> owns the list this usually pages,{" "}
        <a href="/docs/components/button">Button</a> supplies the controls, and{" "}
        <a href="/docs/components/combobox">Combobox</a> can replace paging for direct lookup.
      </p>
    </ComponentArticle>
  );
}
