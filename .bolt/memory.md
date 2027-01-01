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
- Active countdown target: Assistant Meteorologist (BS-16) interview, 29 January 2027, 9:30 AM, FPSC Provincial Office, 31-Civic Centre, Mustafa Town, Wahdat Road, Lahore; case F.4-171/2026-R, Lahore programme confirmed (Interview Programme 11/2027). User opted for Multan centre — personal assignment still needs FPSC confirmation; card note reflects this.
- Exam-day checklist rewritten for interview format (CNIC/passport + call letter, attested documents, no phones, arrive early) — old written-exam rules (black ball pen, doors-close time) removed.
- No personal identifiers (roll numbers, merit positions) in the countdown card file, per that file's own rule.
- Second case (Meteorologist BS-17, F.4-167/2026-R, 2nd written merit, Punjab Open Merit, six vacancies) has no interview shortlist yet — nothing to show; add a second card when published.
- One-time fix scripts deleted from `scripts/`; question-bank validator and content-draft generators kept.
- Audit round completed: no critical bugs remain; question-bank validation, typecheck, 29/29 tests, production build, lint 0 errors / 17 warnings all pass. Remaining warnings judged intentional (lazy-load refresh triggers, ref-based timers).
- Fixed in audit: save-failure warning banner polled continuously; dashboard memoized stats reuse a stable `trackTopicIdSet` to avoid hot-path rebuilds from the per-second countdown clock.
- Quiz timer stale-value risk closed as unreachable (ref-based state, pause on exit dialog, double-record guard).
- Progress storage verified: corruption detection, per-topic quarantine, automatic backup restore, debounced writes, save-on-exit.
- Security: no XSS sinks; AI provider keys are `VITE_`-prefixed and baked into client bundles — plan to proxy AI calls through a server-side edge function.

## Open questions & assumptions

- User's personal interview centre (Lahore vs Multan) pending FPSC confirmation — update card note when SMS/email/letter arrives.
- BS-17 interview shortlist: add second countdown card once details are published.
- Awaiting user decision on moving AI keys to a server-side edge function.
- Assumption: offline/PWA-style study use matters; no service-worker version pin exists (stale cache risk after updates).