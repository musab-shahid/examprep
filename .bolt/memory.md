# Project memory

## Product intent & audience

- "ExamPrep Hub": content-driven React study app for FPSC meteorology exam preparation.
- Features: study content, interactive quizzes with timers, formula rendering (KaTeX), AI tutor, spaced repetition, progress tracking.
- Progress stored in local storage, with per-entry validation/quarantine and backup/restore for corrupt saves.

## Brand personality & voice

- Audit-style communication: bottom line first, numbered findings, clear next-step ask.

## Visual design & UX direction

- Tailwind CSS + lucide-react icons only (per `.bolt/prompt`); no additional UI/icon packages.
- Math via KaTeX (`throwOnError: false`); markdown/AI-chat content React-escaped with `javascript:` URL blocking in rendered links.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind, hooks; `@/` path alias for src imports.
- Commands: `npm run check` bundles typecheck + lint + tests; production build clean.
- Active countdown: FPSC Interview Programme 11/2027, Assistant Meteorologist (BS-16), case F.4-171/2026-R, FPSC Provincial Office, 31-Civic Centre, Mustafa Town, Wahdat Road, Lahore. Two sequential milestones: document scrutiny Thu 28 Jan 2027, 9:00 AM, then interview Fri 29 Jan 2027, 9:00 AM (corrected from earlier 9:30).
- Schedule is a general notice summary only — no candidate names or roll numbers in app files (no-identifiers rule); unverified roll numbers never invented or disclosed.
- Checklist reflects official scrutiny requirements: originals (CNIC, domicile, matric/inter, degrees/transcripts, DPC/HEC equivalence where applicable), two photos, two sets of attested photocopies (signature + stamp + name), formal dress; centre/date unchangeable, no TA/DA, interview subject to eligibility verification; knowledge depth plus basic Islam/Pakistan studies (non-Muslims exempt).
- Second case (Meteorologist BS-17, F.4-167/2026-R) has no interview shortlist yet — add a second card when published.
- One-time fix scripts deleted from `scripts/`; question-bank validator and content-draft generators kept.
- Audit round completed: question-bank validation, typecheck, 29/29 tests, production build, lint 0 errors / 17 intentional warnings (lazy-load refresh triggers, ref-based timers).
- Fixed in audit: save-failure warning banner polled continuously; dashboard memoized stats reuse a stable `trackTopicIdSet`; quiz timer stale-value risk closed (ref-based state, pause on exit dialog, double-record guard).
- Progress storage verified: corruption detection, per-topic quarantine, automatic backup restore, debounced writes, save-on-exit.
- Security: no XSS sinks; AI provider keys are `VITE_`-prefixed and baked into client bundles — plan to proxy AI calls through a server-side edge function.

## Open questions & assumptions

- User's personal interview centre (Lahore vs Multan) pending FPSC confirmation — update card note when SMS/email/letter arrives.
- BS-17 interview shortlist: add second countdown card once details are published.
- Awaiting user decision on moving AI keys to a server-side edge function.
- Assumption: offline/PWA-style study use matters; no service-worker version pin exists (stale cache risk after updates).