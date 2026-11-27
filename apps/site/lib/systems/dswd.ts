import type { SystemProfile } from "./types";

export const dswd: SystemProfile = {
  slug: "dswd",
  name: "DSWD",
  agency: "DSWD · Department of Social Welfare and Development · RA 11310",
  tagline: "Benefits, not charity. Dignity is the feature.",
  lede: "A proposed direction for DSWD's citizen-facing programs — 4Ps, Listahanan, and crisis assistance — designed for the Filipinos who need them most.",
  intro: {
    paragraphs: [
      "DSWD runs the country's largest social-protection programs: the Pantawid Pamilyang Pilipino Program (4Ps, RA 11310), the Listahanan targeting system, and crisis interventions for calamity-affected families. It serves households at the margins — low-literacy, intermittent connectivity, shared phones, limited time.",
      "Design failure here is not aesthetic; it is exclusionary. Confusing screens mean missed grants. Punitive copy means unclaimed help. Every extra field is a door that closes on the poorest applicant in the barangay.",
    ],
    primeUser: "A 4Ps beneficiary at a barangay satellite office — reading aloud to confirm a release schedule, perhaps with a relative assisting.",
    friction: [
      "Benefits are described in administrative language ('conditional cash transfer compliance verification') instead of plain words.",
      "Release schedules and venues are buried; beneficiaries travel to the wrong place and lose a day's wage.",
      "Punitive framing — 'compliance failure' — shames households instead of inviting them back.",
      "Text-dense pages fail low-vision users and anyone reading in Tagalog-English code-switching.",
    ],
    brief: "Benefits in plain words. Image-first, read-aloud-safe copy, parallel Filipino and English. One action per screen; every notice ends with what to bring and where to go.",
  },
  palette: [
    { name: "Paper dignidad", hex: "#FCFCFB", role: "Ground; high-contrast, glare-proof in direct sun at the barangay plaza" },
    { name: "Marigold", hex: "#C2410C", role: "Brand mass and primary actions — nods to the agency's marigold identity without copying it" },
    { name: "Deep roots", hex: "#3E2C23", role: "Body ink; warm enough for the material palette of the waiting room" },
    { name: "Harvest sage", hex: "#5F7A5A", role: "Confirmed benefits, compliant status; a green that reads calm, not clinical" },
    { name: "Slippery gold", hex: "#E0A526", role: "Release reminders and dates to remember; attention without alarm" },
    { name: "Missed window", hex: "#A63B2B", role: "Missed release or lapsed compliance — always with the recovery step named" },
  ],
  typography:
    "Inter at 400/500/600 throughout; headings one step heavier than equivalent English UI — Filipino/Taglish benefits from weight. Newsreader appears once per page maximum, for the human line ('Narito ang tulong.'). Body never below 16px equivalent; read-aloud order is always label → value → help, never interleaved.",
  scale: {
    radius: "14px cards, 10px inputs, 999px pills — soft enough to trust, structured enough to scan.",
    space: "4px base; dense enough for a 5-inch screen, generous 20px gaps between decision blocks — never more than two choices on screen.",
    elevation: "None. Depth is carried by marigold keylines and 1px #E8E6E0 borders; no shadows, no floating chrome.",
    motion: "220ms ease-out; stepped reveals on success screens — one confirming message at a time, never a wall.",
    iconography: "Slot-map stroke icons, 2px stroke at 28px — large, high-contrast, paired with words for every single meaning.",
  },
  antiSlop: [
    "Never frame a benefit as charity — 'you are entitled to' is the grammar; 'maawa na kayo' never is.",
    "Never ship a sentence that cannot be read aloud; if it fails out loud, it fails in the barangay hall.",
    "Never shame — 'compliance failure' is a fixable state, not a verdict on a household.",
    "Never bury the three numbers: how much, when, where. Everything else is commentary.",
  ],
  agentPrompt:
    "You are designing a government interface for DSWD programs (4Ps, RA 11310; Listahanan). Ground rules: (1) Paper dignidad #FCFCFB ground, marigold #C2410C brand, harvest sage #5F7A5A for confirmed states; high contrast everywhere. (2) Plain words only — a sentence must survive being read aloud in Filipino-English mix; label → value → help, in that order. (3) Every notice states how much, when, and where — those three numbers lead. (4) Benefits are entitlements, never charity; zero shaming language; every problem ships with its fix named. (5) Touch targets ≥ 48px; body ≥ 16px equivalent; works offline-first and at 320px width. (6) This is a proposed direction, not an official DSWD brand — never claim affiliation.",
  preview: {
    host: "dswd.gov.ph",
    banner: {
      title: "₱750 health grant — ready for release",
      body: "Barangay Rizal satellite office · release week of Dec 8 · bring Listahanan ID and one photo ID.",
      action: "See full schedule",
    },
    record: {
      label: "4Ps beneficiary · Juan Dela Cruz family",
      value: "Release week Dec 8 · Rizal, Quezon City",
      status: "Confirmed",
      statusTone: "ok",
    },
    field: {
      label: "Listahanan ID number",
      placeholder: "20 0000 0000 0000",
      help: "The 16-digit number on your Listahanan booklet — the barangay hall can read it for you.",
    },
  },
  skin: {
    panelBg: "#FCFCFB",
    panelBorder: "#E8E6E0",
    headerBg: "#C2410C",
    headerText: "#FDE8D3",
    accent: "#E0A526",
    accentText: "#3A2A06",
    pillOkBg: "#E7EEE3",
    pillOkText: "#5F7A5A",
    pillWarnBg: "#F8ECD2",
    pillWarnText: "#8A6A10",
    pillInfoBg: "#FBE4D5",
    pillInfoText: "#C2410C",
    mutedText: "#6B675F",
  },
  disclaimer: "A proposed design direction by Pilipinas Interface. Not an official brand of the Department of Social Welfare and Development.",
};
