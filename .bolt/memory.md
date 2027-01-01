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
- Audit round completed (plan steps 2–5): no critical bugs remain. Verification passed — question-bank validation, typecheck, 29/29 tests, production build, lint 0 errors / 17 warnings.
- Fixed in audit: (1) save-failure warning banner now polled continuously — previously read only at startup, so mid-session storage failures (with the "Download backup" action) never surfaced; (2) dashboard memoized stats now reuse a stable `trackTopicIdSet` instead of rebuilding per render (the countdown clock re-renders every second, so this was hot-path work).
- Quiz timer stale-value risk (previously flagged) confirmed NOT reachable in practice: reads state through refs, pauses while exit dialog is open, guards double-recording. No fix needed — closed.
- Progress storage verified correct: corruption detection, per-topic quarantine, automatic backup restore, debounced writes, save-on-exit.
- Remaining 15 hook warnings reviewed and judged intentional (lazy-load refresh triggers, ref-based timers), not bugs.
- Security posture: no XSS sink issues; treat any previously shared `.env` values as compromised; AI provider keys are `VITE_`-prefixed and baked into client bundles — plan to proxy AI calls through a Supabase Edge Function holding keys server-side.
- Exam countdown confirmed dead: both stored sessions are 16 Oct 2026, which has passed — home countdown card never renders.
- Two one-time fix scripts in `scripts/` are harmless and flagged as deletable.

## Open questions & assumptions

- Need user's next exam date/details to rewire the home countdown.
- Awaiting user decision on moving AI keys to a server-side edge function.
- Optional cleanup: delete the one-time scripts in `scripts/` if user wants.
- Assumption: offline/service-worker behavior matters to users (PWA-style study use); no service-worker version pin exists (stale cache risk after updates).