import type { ReactNode } from "react";

/**
 * One consistent API reference for every component page: a part heading, a
 * one-line description, and a fixed-column table (Prop · Type · Default ·
 * Description). Pages declare data only; the presentation lives here so the
 * format cannot drift between components.
 *
 * The part headings are deliberately kept out of the "On this page" rail
 * (`data-toc-ignore`): the rail lists pages, not every part, and six nested
 * entries would push it into overflow. Deep links still work through the ids.
 */

export interface ApiProp {
  prop: string;
  type: string;
  default?: string;
  description: ReactNode;
  required?: boolean;
}

export interface ApiPart {
  /** Exported part name, rendered as its heading. */
  name: string;
  description?: string;
  props: ApiProp[];
}

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const COLUMNS = ["Prop", "Type", "Default", "Description"] as const;

export function ApiReference({ parts }: { parts: ApiPart[] }) {
  return (
    <>
      <h2 id="api-reference">API Reference</h2>
      <p className="not-typeset m-0 text-[12px] leading-5 text-muted-foreground">
        Props marked <span className="text-destructive">*</span> are required. Types are TSX;
        every part also accepts the standard attributes of its element.
      </p>
      {parts.map((part) => {
        const id = `api-${slugify(part.name)}`;
        return (
          <section
            key={part.name}
            aria-labelledby={id}
            className="not-typeset mt-8 border-t border-border pt-6"
          >
            <h3
              id={id}
              data-toc-ignore
              className="m-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13px] font-medium text-foreground"
            >
              <span className="font-mono">{part.name}</span>
              {part.description ? (
                <span className="text-[12px] font-normal leading-5 text-muted-foreground">
                  {part.description}
                </span>
              ) : null}
            </h3>

            {/* Fixed columns keep every part's table aligned with the last
                one; the wrapper scrolls on narrow screens instead of
                squeezing the description to one word per line. */}
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-[22%]" />
                  <col className="w-[30%]" />
                  <col className="w-[10%]" />
                  <col className="w-[38%]" />
                </colgroup>
                <thead>
                  <tr>
                    {COLUMNS.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className="border-b border-border pb-2 pr-3 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground last:pr-0"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {part.props.map((item) => (
                    <tr key={item.prop} className="border-b border-border/60 last:border-b-0">
                      <td className="py-2.5 pr-3 align-top font-mono text-[12px] leading-5 text-foreground">
                        {item.prop}
                        {item.required ? (
                          <>
                            <span aria-hidden className="text-destructive">*</span>
                            <span className="sr-only"> (required)</span>
                          </>
                        ) : null}
                      </td>
                      <td className="break-words py-2.5 pr-3 align-top font-mono text-[11px] leading-5 text-muted-foreground">
                        {item.type}
                      </td>
                      <td className="py-2.5 pr-3 align-top font-mono text-[11px] leading-5 text-muted-foreground">
                        {item.default ?? "—"}
                      </td>
                      <td className="py-2.5 align-top text-[12px] leading-5 text-muted-foreground last:pr-0">
                        {item.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </>
  );
}
