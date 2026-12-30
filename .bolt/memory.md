# Project memory

## Product intent & audience

- Exam-prep web app (Vite + React) for Pakistani competitive exams; exactly two tracks: FPSC and HAT. No third track, stub, or "coming soon" entry exists in the registry.
- Core flows: landing pages per exam → pick exam profile (FPSC has one verified profile: Meteorologist BS-17) → enroll/leave subject tracks → practice questions with progress saving.
- Includes an AI tutor feature that calls known AI-provider APIs.

## Brand personality & voice

- Functional/educational tone; not strongly branded yet.

## Visual design & UX direction

- Landing pages exist per exam (FPSC, HAT); entry point is a "Begin" action on the FPSC landing page.
- UX emphasizes not losing user progress: saving should be resilient and transparent.
- Bottom navigation/menu taps are part of core navigation; broken back/nav logic is a critical-severity defect class here.

## Decisions, constraints & rationale

- Stack constraints and tooling preferences come from `.bolt/prompt` (JSX + Tailwind, lucide-react icons, `@/` alias).
- Progress saving: debounced writes via `flushPendingSave` in `src/storage.ts`, with corruption recovery; must be flushed on enrollment success.
- Fixed bugs (same missing-import/undeclared-variable pattern, both verified): (1) `data-context.tsx` missing `flushPendingSave` import — crashed "Begin"; (2) router navigation/back logic referenced undeclared `spaDepthRef`, crashing every nav tap. Typecheck, build, and 188 tests pass.
- Meteorology question bank audit & fixes (all applied; typecheck/build/tests pass, question-bank validation clean): 575 questions, 17 fixed — 3 wrong keys (isobar/wind direction, Köppen Islamabad=Cwa, monsoon 60–70% eastern Punjab), 5 ambiguous stems/options, 9 wrong explanations. Question file was audited against corrected METEO notes; the 88-topic topics file was NOT audited.
- Content corrections made: CO₂ figures in `topics-meteorology.ts` updated to ~425 ppm; header count fixed to 575.
- Deliberately NOT changed (need content decision, affects learner-facing sequencing): duplicate/out-of-sequence `order` values in METEO-02/08/09/12/13, and National Climate Change Policy topic appearing twice (METEO-08 §7, METEO-09 §7).
- `apply-op3.mjs`: inert one-off local migration script (topic relationships across 253 topics), local I/O only, stale paths; kept as leftover, not wired into the app.
- Project is **not** a Git repository — no commit history to audit; all files share one restore timestamp, so mtimes can't trace October 2026 changes.
- Network-destination audit passed: all external endpoints belong to known AI providers (OpenAI, Anthropic, Groq, OpenRouter) used by the AI tutor; no unknown URLs.
- `content-drafts/` holds two WIP math questions awaiting review — not code.

## Open questions & assumptions

- Drafted math questions still need review/approval before merging into the live bank.
- Persistence backend and auth requirements not yet clarified (no credentials stored; any future secrets must live in secure storage, never in memory or code).
- User's concern about October 17–19, 2026 outside/GitHub changes is unresolved: no repo history or file dates exist to verify; audit found no signs of tampering.
- Outstanding offer: fix a pre-existing duplicate-options warning in a HAT verbal question (outside the meteorology audit's scope) if the user wants it.
- Topics file (88 topics) audit still pending.