# User journeys

Phase 04 · 2026-12-23 · proposed journeys for the OP PH experience.
Actors are composites, not researched personas; each journey is anchored to
observed site structure and the findings in `UX-FINDINGS.md`.

## J1 · Understand the office (first-time resident)

- **Actor:** a resident who heard the Office mentioned and wants to know what it does.
- **Goal:** a plain explanation, without reading a legal document.
- **Entry:** search engine or direct `/`.
- **Steps:** `/` front door → reading line → "The office" index →
  `/institution` → mandate article → source link to the official page.
- **Success:** can say what the office does and where the official text is.
- **Friction avoided:** the original puts the institution behind a hover menu and
  fills the first screen with procurement (IA-1, UX-2).
- **Evidence:** D-HOME-01, D-ABOUT-02.
- **Open:** how deep the local explanation can go before it becomes a mirror.

## J2 · Find one issuance (researcher)

- **Actor:** a researcher who has the type and number of a circular.
- **Goal:** reach the official text and cite it.
- **Entry:** `/issuances` (or a search result).
- **Steps:** type chips → MC type index → record list → document detail
  (metadata block) → Gazette entry or PDF.
- **Success:** has type, number, series, signed date, office, source URL and PDF.
- **Friction avoided:** the original leaves the domain through an `http://`
  menu link (IA-2, UX-3).
- **Evidence:** D-GAZETTE-01/02, routes.csv.
- **Open:** whether the local record list can be kept small and honest.

## J3 · Check a procurement notice (supplier)

- **Actor:** a supplier watching for a bid bulletin.
- **Goal:** find the latest notice and its deadline.
- **Entry:** `/procurement`.
- **Steps:** stage groups → category → dated rows → the notice on op-proper.gov.ph
  (external), with the PR number and date visible before leaving.
- **Success:** reaches the official notice page in ≤ 3 steps.
- **Friction avoided:** the original's duplicate category routes and 34k px
  listings (IA-4, UX-7).
- **Evidence:** D-PROC-01.
- **Open:** whether deadlines are modelled locally or always deferred to the source.

## J4 · Request information (FOI requester)

- **Actor:** a citizen who wants a document not published.
- **Goal:** know what can be requested, how, and where to submit.
- **Entry:** `/resources/foi` or the footer.
- **Steps:** FOI shelf → manual, exceptions, annexes, request form (links) →
  foi.gov.ph handoff.
- **Success:** understands the process and holds the right form.
- **Friction avoided:** the original's dual entry points and undifferentiated PDF list
  (IA-7, UX-11).
- **Evidence:** routes.csv, D-HOME-02.
- **Open:** do we link the FOI portal only, or model a request guide?

## J5 · Follow current communication (journalist or reader)

- **Actor:** a reader checking what the office has said recently.
- **Goal:** the newest announcements with source and date.
- **Entry:** `/announcements`.
- **Steps:** register (newest first, types filtered) → announcement detail →
  source link.
- **Success:** knows what was said, when, and by whom.
- **Friction avoided:** the original's "News" is holidays plus PCO (IA-5) and the
  home feed mixes procurement with everything (IA-1).
- **Evidence:** D-HOME-02, routes.csv.
- **Open:** what counts as an announcement versus a notice versus an issuance.

## J6 · Look for work (job seeker)

- **Actor:** someone checking vacancies.
- **Goal:** current vacancies, positions and deadlines.
- **Entry:** `/careers`.
- **Steps:** vacancy list (position, office, posted date, PDF) → official PDF.
- **Success:** finds an open posting and its document.
- **Friction avoided:** PDF-only dump with no titles (UX-11).
- **Evidence:** D-CAREERS-01.
- **Open:** whether deadlines are extractable from the PDFs (do not invent them).

## J7 · Navigate on a phone

- **Actor:** any visitor on a 390 px screen.
- **Goal:** reach a section without a hover menu.
- **Entry:** `/` on mobile.
- **Steps:** menu button → sheet → section → in-page index.
- **Success:** every section reachable in ≤ 2 taps after opening the menu.
- **Friction avoided:** the original hides the nav behind a menu and keeps a
  huge notice feed on the first screen (M-HOME-01, UX-6, UX-13).
- **Evidence:** M-HOME-01/02, T-HOME-01.
- **Open:** whether search deserves a permanent header slot on mobile.

## J8 · Return with a query

- **Actor:** a returning visitor who remembers a number or a word.
- **Goal:** jump straight to the record.
- **Entry:** `/search` or the header search.
- **Steps:** query → results grouped by type (institution, issuance, notice,
  resource) → record.
- **Success:** first result is the right record.
- **Friction avoided:** the original has only a post sidebar search (IA-9).
- **Evidence:** D-HOME-02.
- **Open:** client-side only in v1; results must be labelled as such.

## Cross-journey requirements

- Every journey ends at an official source when the fact is official.
- Every journey works with keyboard only and at 390 px.
- Every empty result names the real source instead of inventing content.
- No journey requires understanding the Office's internal structure first.
