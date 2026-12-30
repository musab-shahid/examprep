# Project memory

## Product intent & audience

- "ExamPrep Hub": content-driven React study app for FPSC meteorology exam preparation.
- Features: study content, interactive quizzes with timers, formula rendering (KaTeX), AI tutor, spaced repetition, progress tracking.
- Progress stored in local storage, with per-entry validation/quarantine and backup/restore for corrupt saves.

## Brand personality & voice

- Audit-style communication is direct and prioritized (bottom line first, numbered findings, clear next-step ask).

## Visual design & UX direction

- Tailwind CSS + lucide-react icons (per `.bolt/prompt` global instructions); no additional UI/icon packages.
- Math rendered via KaTeX with `throwOnError: false` and escaped prose; markdown/AI-chat content React-escaped with `javascript:` URL blocking in rendered links.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind, hooks; `@/` path alias for src imports.
- Commands: `npm run check` bundles typecheck + lint + tests; 29 tests passing; production build clean.
- Lint script was missing and was added (wired into `check`); ESLint config already existed.
- Security posture: no XSS sink issues found; saved-data validator runs clean; treat any previously shared `.env` values as compromised and never commit/share secrets.
- Known risks (prioritized): 1) AI provider keys (OpenAI, Anthropic, Gemini, OpenRouter, Groq, Mistral, DeepSeek, xAI) are `VITE_`-prefixed env vars baked into client bundles — plan is to proxy AI calls through a Supabase Edge Function holding keys server-side; 2) quiz timer effects have missing dependencies causing stale-value behavior when settings change mid-quiz.
- Lower-priority gaps: reset-progress flow doesn't surface the backup-first path clearly in UI; GitHub Actions CI file is empty so `check` doesn't run automatically; no service-worker version pin (offline cache may serve stale content after updates).

## Open questions & assumptions

- Awaiting user approval to (a) move AI keys to a server-side edge function and (b) fix quiz timer stale-value warnings.
- Assumption: offline/service-worker behavior matters to users (PWA-style study use).