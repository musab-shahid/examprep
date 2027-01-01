import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  getCountdownParts,
  formatCountdownShort,
  getNextSession,
  getExamCountdownTarget,
  EXAM_DAY_CHECKLIST,
  FPSC_INTERVIEW_SESSIONS,
} from '../exam-schedule.ts';

describe('exam-schedule', () => {
  it('has the BS-16 Assistant Meteorologist interview on 29 Jan 2027', () => {
    assert.equal(FPSC_INTERVIEW_SESSIONS.length, 1);
    assert.equal(FPSC_INTERVIEW_SESSIONS[0].id, 'fpsc-2027-01-29-asst-met-interview');
    assert.equal(FPSC_INTERVIEW_SESSIONS[0].startsAtIso, '2027-01-29T09:30:00+05:00');
    assert.match(FPSC_INTERVIEW_SESSIONS[0].venue ?? '', /Lahore/);
  });

  it('interview-day checklist covers ID, documents, phone, arrival', () => {
    const ids = EXAM_DAY_CHECKLIST.map((c) => c.id);
    assert.deepEqual(ids, ['id', 'documents', 'phone', 'doors']);
    assert.ok(EXAM_DAY_CHECKLIST.some((c) => /CNIC|Passport/i.test(c.label)));
    assert.ok(EXAM_DAY_CHECKLIST.some((c) => /call letter/i.test(c.label)));
    assert.ok(EXAM_DAY_CHECKLIST.some((c) => /phone/i.test(c.label)));
  });

  it('counts down to the interview in advance', () => {
    const now = new Date('2027-01-01T21:00:00+05:00');
    const parts = getCountdownParts(FPSC_INTERVIEW_SESSIONS[0].startsAtIso, now);
    assert.equal(parts.started, false);
    assert.ok(parts.days >= 27);
    assert.ok(formatCountdownShort(parts).includes('d'));
  });

  it('countdown target is test start (no report-by / doors times for interviews)', () => {
    const now = new Date('2027-01-29T08:00:00+05:00');
    const t = getExamCountdownTarget(FPSC_INTERVIEW_SESSIONS[0], now);
    assert.equal(t.phase, 'test');
    assert.equal(t.iso, '2027-01-29T09:30:00+05:00');
  });

  it('marks interview started at/after 09:30', () => {
    const now = new Date('2027-01-29T09:30:00+05:00');
    const parts = getCountdownParts(FPSC_INTERVIEW_SESSIONS[0].startsAtIso, now);
    assert.equal(parts.started, true);
    assert.equal(formatCountdownShort(parts), 'Started');
  });

  it('getNextSession returns the interview while it is upcoming', () => {
    const now = new Date('2027-01-10T10:00:00+05:00');
    const next = getNextSession(FPSC_INTERVIEW_SESSIONS, now);
    assert.equal(next?.id, 'fpsc-2027-01-29-asst-met-interview');
  });

  it('getNextSession null after the interview has started', () => {
    const now = new Date('2027-01-29T17:00:00+05:00');
    assert.equal(getNextSession(FPSC_INTERVIEW_SESSIONS, now), null);
  });
});
