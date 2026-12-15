# Date Picker: research and decision

Status: **decided, implemented.** This note records why the component takes its current shape.

## Question

Can this project add a date picker without inventing calendar accessibility or breaking its visual language?

## Findings

- The installed Base UI version (1.9.0) has no calendar, date field or date picker primitive. Its date-field work is still an upstream proposal, so there is nothing local to compose.
- The common Base UI date picker composition is `Popover` + a calendar grid from `react-day-picker`. shadcn uses that shape. There is no `DatePicker` root primitive to inherit keyboard behavior from.
- `react-day-picker` is MIT and localizes through `date-fns` locales. It supplies the grid, focus behavior and month navigation this project should not hand-roll.
- `Intl.DateTimeFormat` gives correct local labels: `fil-PH` renders "Nobyembre 24, 2026" and `en-PH` renders "November 24, 2026". The two differ in month names, not in day-month order.
- A native `<input type="date">` needs no dependency, but the browser owns the popup, formatting and keyboard model, so it cannot carry this project's surface or shape tokens.

## Decision

Use the native Fluid Functionalism `DatePicker` and `Calendar` source, Base UI flavor, rather than hand-building on `react-day-picker`. Their calendar owns the date math, roving focus and keyboard model, and their date picker already supports typeable dates, clearable fields and BCP 47 locales. Both are MIT, and they share this project's icon and shape contexts, so no second icon library is needed.

The demo keeps the locale explicit (`fil-PH` or `en-PH`) and provides Filipino placeholder copy. The earlier `react-day-picker` and `date-fns` packages were removed; `@daypicker/react` is the only new runtime dependency. The registry now ships `calendar` and `date-picker` as separate items, with a documented home for `calendar` under the date-picker page.

## Scope boundaries

- Single date first. Range selection and presets are separate decisions.
- No time picker. A date picker must not imply a precise time.
- Missing is not zero: an unselected date shows a prompt, never today's date.
- The calendar keeps the base surface and focus ring. It does not introduce a new accent or status hue.
- Keyboard and screen-reader behavior come from `@daypicker/react`; do not add a second focus model.
