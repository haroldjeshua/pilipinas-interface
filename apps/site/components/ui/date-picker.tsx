"use client";

import { useEffect } from "react";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "@/lib/utils";
import { spring, exitFallbackMs } from "@/lib/springs";
import { PopupShield } from "@/lib/popup";
import { usePopupExit } from "@/hooks/use-popup-exit";
import {
  DatePickerCore,
  DatePickerPopupFrame,
  type DatePickerPopoverProps,
  type DatePickerProps,
} from "@/components/ui/date-picker-core";

// ---------------------------------------------------------------------------
// DatePicker on Base UI Popover. Base UI owns positioning, the portal,
// outside press and focus-out dismissal, Escape, and focus return to the
// trigger; the calendar moves focus to the selected day itself. Every close
// holds the unmount, and the frame releases it through actionsRef once the
// exit spring ends. A close made by the picker itself, such as after a pick,
// is replayed through the root so it gets the same held unmount.
// ---------------------------------------------------------------------------

type PopupActions = { unmount: () => void; close: () => void };

function DatePickerPopover({
  open,
  onOpenChange,
  kind,
  anchor,
  anchorRef,
  liveRef,
  escapeBlocked,
  align = "start",
  className,
  children,
}: DatePickerPopoverProps) {
  const { actionsRef, rootOpen, onOpenChange: handleOpenChange } = usePopupExit<PopupActions>(
    open,
    onOpenChange
  );

  // Fallback release for the deferred unmount, for throttled tabs where the
  // exit's animation callback stalls.
  useEffect(() => {
    if (open) return;
    const id = setTimeout(() => actionsRef.current?.unmount(), exitFallbackMs(spring.fast));
    return () => clearTimeout(id);
  }, [open, actionsRef]);

  return (
    <>
    {/* The picker's own segments stay live under the open popover. */}
    <PopupShield open={open} anchor={liveRef ?? anchorRef} />
    <PopoverPrimitive.Root
      open={rootOpen}
      actionsRef={actionsRef}
      modal={false}
      onOpenChange={(next, details) => {
        if (!next) {
          // A press on the time field itself is not "outside", and Escape
          // during a range pick undoes the pick instead of closing.
          if (
            details.reason === "outside-press" &&
            anchorRef?.current?.contains(details.event.target as Node)
          ) {
            return;
          }
          if (details.reason === "escape-key" && escapeBlocked?.()) return;
        }
        handleOpenChange(next, details);
      }}
    >
      {kind === "trigger" ? <PopoverPrimitive.Trigger render={anchor} /> : anchor}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          side="bottom"
          align={align}
          sideOffset={6}
          collisionPadding={8}
          anchor={kind === "anchor" ? anchorRef : undefined}
          className="z-[var(--z-popover,60)] outline-none [--popup-available-height:var(--available-height)]"
        >
          <PopoverPrimitive.Popup
            // The calendar focuses its day; a time field keeps focus.
            initialFocus={false}
            finalFocus={kind === "trigger"}
            className={cn("outline-none")}
          >
            <DatePickerPopupFrame
              open={open}
              onExitComplete={() => actionsRef.current?.unmount()}
              className={className}
            >
              {children}
            </DatePickerPopupFrame>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
    </>
  );
}

function DatePicker(props: DatePickerProps) {
  return <DatePickerCore {...props} Popover={DatePickerPopover} />;
}

DatePicker.displayName = "DatePicker";

export { DatePicker };
export {
  formatDateLabel,
  formatRangeLabel,
  formatDuration,
  formatTime,
  parseTime,
  shiftEnd,
  buildSlots,
} from "@/components/ui/date-picker-core";
export type {
  DatePickerProps,
  DatePickerSingleProps,
  DatePickerRangeProps,
  DatePickerPreset,
  TimeRange,
  DateRange,
} from "@/components/ui/date-picker-core";
