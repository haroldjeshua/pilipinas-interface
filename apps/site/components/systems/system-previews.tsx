import type { PreviewCopy, PreviewSkin } from "@/lib/systems/types";

function PanelChrome({ skin, host }: { skin: PreviewSkin; host: string }) {
  return (
    <div
      className="flex items-center gap-2 border-b px-3 py-2"
      style={{ backgroundColor: skin.headerBg, borderColor: skin.panelBorder }}
    >
      <span className="size-2 rounded-full" style={{ backgroundColor: skin.accent }} />
      <span
        className="font-mono text-[10px] tracking-[0.04em]"
        style={{ color: skin.headerText }}
      >
        {host}
      </span>
    </div>
  );
}

function Panel({
  skin,
  host,
  label,
  children,
}: {
  skin: PreviewSkin;
  host: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border" style={{ borderColor: skin.panelBorder, backgroundColor: skin.panelBg }}>
      <PanelChrome skin={skin} host={host} />
      <figcaption className="border-b px-4 py-1.5 text-[9px] font-medium uppercase tracking-[0.14em]" style={{ borderColor: skin.panelBorder, color: skin.mutedText }}>
        {label}
      </figcaption>
      <div className="p-4">{children}</div>
    </figure>
  );
}

const PILL_TONES = {
  ok: (s: PreviewSkin) => [s.pillOkBg, s.pillOkText] as const,
  warn: (s: PreviewSkin) => [s.pillWarnBg, s.pillWarnText] as const,
  info: (s: PreviewSkin) => [s.pillInfoBg, s.pillInfoText] as const,
};

/**
 * The same three base-component archetypes, re-dressed in each system's skin:
 * an advisory banner, a ledger record with a status pill, and a labelled field.
 * Proof that the base components are the starting point — the system is the surface.
 */
export function SystemPreviews({
  preview,
  skin,
}: {
  preview: PreviewCopy;
  skin: PreviewSkin;
}) {
  const [pillBg, pillText] = PILL_TONES[preview.record.statusTone](skin);

  return (
    <div className="not-typeset my-6 grid gap-4 lg:grid-cols-3">
      {/* Advisory banner */}
      <Panel skin={skin} host={preview.host} label="Advisory">
        <div
          className="rounded-lg border-l-4 p-3"
          style={{ borderColor: skin.accent, backgroundColor: skin.panelBg }}
        >
          <p className="text-[12px] font-semibold leading-snug" style={{ color: skin.headerBg }}>
            {preview.banner.title}
          </p>
          <p className="mt-1 text-[11px] leading-4" style={{ color: skin.mutedText }}>
            {preview.banner.body}
          </p>
          <button
            type="button"
            tabIndex={-1}
            className="mt-2 inline-flex h-7 items-center rounded-md px-2.5 text-[11px] font-semibold"
            style={{ backgroundColor: skin.headerBg, color: skin.headerText }}
          >
            {preview.banner.action}
          </button>
        </div>
      </Panel>

      {/* Ledger record */}
      <Panel skin={skin} host={preview.host} label="Record">
        <div className="flex items-center justify-between gap-3 border-b pb-3" style={{ borderColor: skin.panelBorder }}>
          <div className="min-w-0">
            <p className="text-[11px] leading-4" style={{ color: skin.mutedText }}>
              {preview.record.label}
            </p>
            <p className="mt-1 font-mono text-[12px] font-medium tabular-nums leading-4" style={{ color: skin.headerBg }}>
              {preview.record.value}
            </p>
          </div>
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold"
            style={{ backgroundColor: pillBg, color: pillText }}
          >
            <span className="size-1.5 rounded-full" style={{ backgroundColor: pillText }} />
            {preview.record.status}
          </span>
        </div>
      </Panel>

      {/* Field cluster */}
      <Panel skin={skin} host={preview.host} label="Field">
        <label className="block text-[10px] font-semibold uppercase tracking-[0.08em]" style={{ color: skin.mutedText }}>
          {preview.field.label}
        </label>
        <div
          className="mt-1.5 flex h-9 items-center rounded-md border px-2.5 font-mono text-[12px]"
          style={{ borderColor: skin.headerBg, backgroundColor: skin.panelBg, color: skin.headerBg }}
        >
          {preview.field.placeholder}
        </div>
        <p className="mt-1.5 text-[10px] leading-4" style={{ color: skin.mutedText }}>
          {preview.field.help}
        </p>
      </Panel>
    </div>
  );
}
