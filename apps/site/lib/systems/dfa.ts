import type { SystemProfile } from "./types";

export const dfa: SystemProfile = {
  slug: "dfa",
  name: "DFA",
  agency: "DFA · Department of Foreign Affairs · RA 8239",
  tagline: "The desk before the journey, kept human.",
  lede: "A proposed direction for the Department of Foreign Affairs passport service — the most desired appointment in Philippine bureaucracy, handled like a welcome.",
  intro: {
    paragraphs: [
      "The Department of Foreign Affairs issues passports under the Philippine Passport Act (RA 8239) and authenticates documents for overseas use. For first-time applicants, passport day is travel's first gate — laden with anxiety, long queues, and the fear of a wasted slot.",
      "The failure mode is not the queue; it is the information asymmetry. Slots go to a select few, reminders arrive late, requirements lists are discovered at the door. Hospitality-grade design — honest, specific, unhurried — is the difference between a civic errand and a civic ordeal.",
    ],
    primeUser: "A first-time applicant — a graduate flying to work in Dubai next month — booking across time zones on a phone.",
    friction: [
      "Appointment availability is a black box; hopefuls refresh for hours with no signal of when slots open.",
      "Requirements differ by branch and applicant type; the list is discovered too late, at the door.",
      "Rescheduling traps members into losing paid slots; the UI never tells them the rules.",
      "The tone is institutional scolding; the occasion is the start of someone's working abroad.",
    ],
    brief: "Airport-lounge calm applied to a government counter. Every screen states branch, date, requirements, and reschedule rules before asking for anything.",
  },
  palette: [
    { name: "Passport cover", hex: "#123F3C", role: "Ground for brand mass; the passport's own deep green, desaturated" },
    { name: "Crew paper", hex: "#FBFAF7", role: "Ground; boarding-pass calm, legible glare-free" },
    { name: "Visa gold", hex: "#B98A2F", role: "Seals, stamps, keylines; the single ceremonial accent" },
    { name: "Stamp ink", hex: "#1D1B16", role: "Body and heading ink; warm, not stark" },
    { name: "Departure green", hex: "#2F7D5A", role: "Slot confirmed, document released" },
    { name: "Missed flight", hex: "#A63B2B", role: "Cancelled or missed slot — always with the next action attached" },
  ],
  typography:
    "Newsreader for the ceremonial lines ('Padayon.' above the appointment confirmation) set regular, never bold. Inter for UI, forms, and tables; appointment references and QR payloads in Geist Mono, letterspaced. Branch names always set in Inter 600 — never serif, never abbreviated beyond official short names.",
  scale: {
    radius: "12px panels, 999px pills, 8px inputs. Passports have soft corners; this interface may too.",
    space: "4px base; appointment cards carry 28px padding — the one number that matters must feel framed.",
    elevation: "Flat with hairline #E6E4DC borders; the confirmation panel alone earns a full shadow for the screenshot-worthy receipt.",
    motion: "200ms ease-out on step transitions; the QR reveal animates once on load — never loops.",
    iconography: "Slot-map stroke icons, 2px stroke; plane, document-check, calendar, and pin carry wayfinding; no passport clipart.",
  },
  antiSlop: [
    "Never publish an empty-state 'no slots available' with no explanation of when slots are released.",
    "Never hide reschedule and cancellation rules behind a chevron — they belong beside the confirm button.",
    "Never serif-set or clip branch names; a city is a fact, not a flourish.",
    "Never solicit urgency ('Only 2 slots left!') — the queue is stressful enough without invented scarcity.",
  ],
  agentPrompt:
    "You are designing a government interface for the DFA passport service (RA 8239). Ground rules: (1) Passport cover #123F3C brand mass on crew paper #FBFAF7; visa gold #B98A2F appears only as seals and keylines. (2) Every appointment screen states branch, date, requirements checklist, and reschedule rules before any input. (3) Slot availability is honest — when none exist, say when they are released; never fake scarcity. (4) The confirmation renders like a boarding pass: mono reference, QR, branch, time, requirements — screenshot-ready. (5) Copy is hospitable, specific, unhurried; no ALL-CAPS reprimands. (6) This is a proposed direction, not an official DFA brand — never claim affiliation.",
  preview: {
    host: "dfa.gov.ph",
    banner: {
      title: "Appointment confirmed",
      body: "ASEANA site · Thu, Dec 3 · 9:40 AM · bring a printed copy of this confirmation and one valid ID.",
      action: "Add to calendar",
    },
    record: {
      label: "Passport appointment · ASEANA",
      value: "Ref 2603-114-7781 · Dec 3, 09:40",
      status: "Confirmed",
      statusTone: "ok",
    },
    field: {
      label: "Purpose of travel",
      placeholder: "OFW — deployment, Dubai",
      help: "First time or renewal? Employee or dependent? The branch verifies requirements against this.",
    },
  },
  skin: {
    panelBg: "#FBFAF7",
    panelBorder: "#E6E4DC",
    headerBg: "#123F3C",
    headerText: "#E8D9A8",
    accent: "#B98A2F",
    accentText: "#241B08",
    pillOkBg: "#E5EFE7",
    pillOkText: "#2F7D5A",
    pillWarnBg: "#F4E9D2",
    pillWarnText: "#8A6A10",
    pillInfoBg: "#E7EEF0",
    pillInfoText: "#123F3C",
    mutedText: "#66645C",
  },
  disclaimer: "A proposed design direction by Pilipinas Interface. Not an official brand of the Department of Foreign Affairs.",
};
