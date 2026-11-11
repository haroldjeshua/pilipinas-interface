# PAGASA Tropical Cyclone Wind Signal system

Retrieved 2026-09-17. Scope: current first-party PAGASA material. No secondary
source was needed.

## Findings

- **Official name and acronym:** Tropical Cyclone Wind Signal (TCWS). PAGASA
  calls the overall arrangement the "TCWS system." The dedicated current page
  says this version has been in use since 23 March 2022. "Public Storm Warning
  Signal" or PSWS is not the current name.
- **Levels:** Five, numbered 1 through 5.
- **Meaning of lead time:** Time before the expected wind threat begins, not
  the expected duration of the winds.

| Signal     | Wind threat                                               | Warning lead time | PAGASA infographic impact wording                     |
| ---------- | --------------------------------------------------------- | ----------------- | ----------------------------------------------------- |
| TCWS No. 1 | 39-61 km/h (22-33 kt; 10.8-17.1 m/s)                      | 36 hours          | "Minimal to Minor threat to life and property"        |
| TCWS No. 2 | 62-88 km/h (34-47 kt; 17.2-24.4 m/s)                      | 24 hours          | "Minor to Moderate threat to life and property"       |
| TCWS No. 3 | 89-117 km/h (48-63 kt; 24.5-32.6 m/s)                     | 18 hours          | "Moderate to Significant threat to life and property" |
| TCWS No. 4 | 118-184 km/h (64-99 kt; 32.7-51.2 m/s)                    | 12 hours          | "Significant to Severe threat to life and property"   |
| TCWS No. 5 | 185 km/h or higher (100 kt or higher; 51.3 m/s or higher) | 12 hours          | "Extreme Threat to life and property"                 |

The current page also defines detailed potential impacts for structures,
utilities, transport, vegetation, and crops. Its strongest concise damage
wording is "minimal to minor" for No. 1, "minor to moderate" for No. 2,
"moderate to significant" for No. 3, "significant to severe" for No. 4, and
"severe to catastrophic" for No. 5. The No. 5 infographic instead summarizes
the overall threat as "Extreme Threat."

## Category and signal are not the same field

There is **no direct one-to-one mapping** from an LPA or a tropical cyclone's
category to the signal over a locality.

PAGASA classifies a tropical cyclone by its maximum sustained wind near the
cyclone. A TCWS warns a particular land area about forecast general wind there
within the stated lead time. PAGASA says signal placement and timing depend on
the cyclone's intensity, extent of strong winds, forecast direction, and
movement speed. Signals can also skip levels during escalation or
de-escalation.

The official graphics state minimum cyclone categories for issuance: No. 1,
"Tropical Depression (TD) or higher"; No. 2, "Tropical Storm (TS) or higher";
No. 3, "Severe Tropical Storm (STS) or higher"; No. 4, "Typhoon (TY) or
higher"; and No. 5, "Super Typhoon (STY)." The words "or higher" are important.
A typhoon can place different localities under lower signals or no signal,
depending on the forecast wind threat. These category labels therefore set an
issuance floor; they do not make the category the locality's signal number.

An LPA is not itself a tropical cyclone category and does not map to a TCWS.
PAGASA defines TCWS as a warning issued "during the passage of a tropical
cyclone." If an LPA develops into a tropical cyclone, PAGASA may issue signals
according to the forecast locality-specific wind threat.

## Colors

PAGASA's official signal graphics visibly use cyan, yellow, amber/orange, red,
and magenta for Nos. 1 through 5. The current authoritative page does not name
those colors, publish color values, or state that they form a normative color
standard. The defensible conclusion is that PAGASA uses a consistent visual
color convention in these graphics, but no first-party specification found in
this review standardizes exact colors. An implementation should identify a
signal by number and text, not by color alone, and should not present sampled
hex values as official PAGASA standards.

## Source notes

1. **PAGASA, "Tropical Cyclone Wind Signal."** Primary source for the current
   name, definition, five levels, exact wind ranges, lead times, detailed
   impacts, locality basis, signal changes, and 23 March 2022 adoption date.
   https://www.pagasa.dost.gov.ph/learning-tools/tropical-cyclone-wind-signal
2. **PAGASA official TCWS graphics.** Primary source for the concise impact
   phrases, minimum-category wording, and PAGASA's visual color convention:
   - No. 1: https://pubfiles.pagasa.dost.gov.ph/pagasaweb/images/tropical-cyclone/tcws1.jpg
   - No. 2: https://pubfiles.pagasa.dost.gov.ph/pagasaweb/images/tropical-cyclone/tcws2.jpg
   - No. 3: https://pubfiles.pagasa.dost.gov.ph/pagasaweb/images/tropical-cyclone/tcws3.jpg
   - No. 4: https://pubfiles.pagasa.dost.gov.ph/pagasaweb/images/tropical-cyclone/tcws4.jpg
   - No. 5: https://pubfiles.pagasa.dost.gov.ph/pagasaweb/images/tropical-cyclone/tcws5.jpg
3. **PAGASA, "About Tropical Cyclones."** Primary source for PAGASA's tropical
   cyclone definition and category classification adopted on 23 March 2022.
   https://www.pagasa.dost.gov.ph/information/about-tropical-cyclone

All URLs were retrieved on 2026-09-17.

## Stale-page warning

PAGASA's general FAQ still displays the old 30-60, 61-120, 121-170, 171-220,
and above-220 km/h signal bands. Those values conflict with the dedicated TCWS
page, which explicitly identifies the current system and its 23 March 2022
effective date. Do not use the FAQ ranges as current evidence.

https://www.pagasa.dost.gov.ph/learnings/faqs-and-trivias
