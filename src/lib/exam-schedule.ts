/**
 * Personal FPSC exam windows from the official admission certificate (roll no. slip).
 * Times are Asia/Karachi (+05:00). Do not store CNIC / personal identifiers here.
 */

export interface ExamSession {
  id: string;
  /** Short label shown on Home countdown */
  label: string;
  /** Paper / case reference (public post codes only) */
  caseRef?: string;
  /** Wall-clock start of the written test */
  startsAtIso: string;
  /** Wall-clock end of the written test */
  endsAtIso?: string;
  /** Report-by time at the examination hall (not the paper start) */
  reportByIso?: string;
  /** Doors close — after this, entry is not allowed */
  doorsCloseIso?: string;
  /** Venue short line (no personal data) */
  venue?: string;
  note: string;
}

/** Interview-programme rules (FPSC Interview Programme 11/2027) — shown as a checklist on Home. */
export const EXAM_DAY_CHECKLIST: readonly { id: string; label: string }[] = [
  { id: "id", label: "Original CNIC + original domicile certificate" },
  { id: "photos", label: "Two recent photographs" },
  { id: "documents", label: "Original matric/intermediate certificates, degrees & transcripts (plus DPC / HEC equivalence, where applicable)" },
  { id: "copies", label: "Two sets of attested photocopies of all documents (signature + stamp + name)" },
  { id: "dress", label: "Formal dress — interview centre and date cannot be changed; no TA/DA" },
] as const;

/**
 * Assistant Meteorologist (BS-16), case F.4-171/2026-R — FPSC Interview Programme 11/2027
 * (published 1 Jan 2027). Physical document scrutiny the day before the interview, same venue.
 * Personal centre assignment (Multan was opted) still needs FPSC confirmation.
 */
export const FPSC_INTERVIEW_SESSIONS: ExamSession[] = [
  {
    id: "fpsc-2027-01-28-asst-met-scrutiny",
    label: "Assistant Meteorologist (BS-16) · Document Scrutiny",
    caseRef: "F.4-171/2026-R",
    startsAtIso: "2027-01-28T09:00:00+05:00",
    venue: "FPSC Provincial Office, 31-Civic Centre, Mustafa Town, Wahdat Road, Lahore",
    note: "Physical document scrutiny · attend in person · original documents + attested copies required.",
  },
  {
    id: "fpsc-2027-01-29-asst-met-interview",
    label: "Assistant Meteorologist (BS-16) · Interview",
    caseRef: "F.4-171/2026-R",
    startsAtIso: "2027-01-29T09:00:00+05:00",
    venue: "FPSC Provincial Office, 31-Civic Centre, Mustafa Town, Wahdat Road, Lahore",
    note: "For candidates found eligible at scrutiny · formal dress · subject knowledge + basic Islam/Pakistan studies assessed.",
  },
];

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

export function getCountdownParts(iso: string, now: Date = new Date()): CountdownParts {
  const target = new Date(iso).getTime();
  const diff = target - now.getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  return { days, hours, minutes, seconds, started: false };
}

export function formatCountdownShort(c: CountdownParts): string {
  if (c.started) return "Started";
  if (c.days > 0) return `${c.days}d ${c.hours}h`;
  if (c.hours > 0) return `${c.hours}h ${c.minutes}m`;
  return `${c.minutes}m ${c.seconds}s`;
}

/** Next session whose test start is still in the future; null when all are past. */
export function getNextSession(
  sessions: ExamSession[],
  now: Date = new Date(),
): ExamSession | null {
  const sorted = [...sessions].sort(
    (a, b) => new Date(a.startsAtIso).getTime() - new Date(b.startsAtIso).getTime(),
  );
  return sorted.find((s) => new Date(s.startsAtIso).getTime() > now.getTime()) ?? null;
}

export function hasUpcomingExam(sessions: ExamSession[], now: Date = new Date()): boolean {
  return sessions.some((s) => new Date(s.startsAtIso).getTime() > now.getTime());
}

/** Prefer report-by time for leave-for-centre urgency when available. */
export function getSessionUrgencyIso(session: ExamSession): string {
  return session.reportByIso ?? session.startsAtIso;
}

export type ExamCountdownPhase = "report" | "doors" | "test" | "started";

/** Which milestone the Home countdown should target. */
export function getExamCountdownTarget(
  session: ExamSession,
  now: Date = new Date(),
): { iso: string; phase: ExamCountdownPhase; label: string } {
  const t = now.getTime();
  if (session.reportByIso && new Date(session.reportByIso).getTime() > t) {
    return { iso: session.reportByIso, phase: "report", label: "until report time" };
  }
  if (session.doorsCloseIso && new Date(session.doorsCloseIso).getTime() > t) {
    return { iso: session.doorsCloseIso, phase: "doors", label: "until doors close" };
  }
  if (new Date(session.startsAtIso).getTime() > t) {
    return { iso: session.startsAtIso, phase: "test", label: "until test starts" };
  }
  return { iso: session.startsAtIso, phase: "started", label: "in progress" };
}
