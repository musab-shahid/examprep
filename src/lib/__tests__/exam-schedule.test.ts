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
  it('has scrutiny then interview, both at 09:00 in Lahore', () => {
    assert.equal(FPSC_INTERVIEW_SESSIONS.length, 2);
    assert.equal(FPSC_INTERVIEW_SESSIONS[0].id, 'fpsc-2027-01-28-asst-met-scrutiny');
    assert.equal(FPSC_INTERVIEW_SESSIONS[1].id, 'fpsc-2027-01-29-asst-met-interview');
    assert.equal(FPSC_INTERVIEW_SESSIONS[0].startsAtIso, '2027-01-28T09:00:00+05:00');
    assert.equal(FPSC_INTERVIEW_SESSIONS[1].startsAtIso, '2027-01-29T09:00:00+05:00');
    assert.match(FPSC_INTERVIEW_SESSIONS[0].venue ?? '', /Lahore/);
    assert.match(FPSC_INTERVIEW_SESSIONS[1].venue ?? '', /Lahore/);
  });

  it('scrutiny checklist covers CNIC/domicile, photos, originals, copies, dress', () => {
    const ids = EXAM_DAY_CHECKLIST.map((c) => c.id);
    assert.deepEqual(ids, ['id', 'photos', 'documents', 'copies', 'dress']);
    assert.ok(EXAM_DAY_CHECKLIST.some((c) => /CNIC/i.test(c.label)));
    assert.ok(EXAM_DAY_CHECKLIST.some((c) => /photographs/i.test(c.label)));
    assert.ok(EXAM_DAY_CHECKLIST.some((c) => /attested photocopies/i.test(c.label)));
    assert.ok(EXAM_DAY_CHECKLIST.some((c) => /formal dress/i.test(c.label)));
  });

  it('counts down to the next milestone (scrutiny first)', () => {
    const now = new Date('2027-01-01T21:00:00+05:00');
    const next = getNextSession(FPSC_INTERVIEW_SESSIONS, now);
    assert.equal(next?.id, 'fpsc-2027-01-28-asst-met-scrutiny');
    const parts = getCountdownParts(next!.startsAtIso, now);
    assert.equal(parts.started, false);
    assert.ok(parts.days >= 26);
    assert.ok(formatCountdownShort(parts).includes('d'));
  });

  it('countdown target is test start (no report-by / doors times for interviews)', () => {
    const now = new Date('2027-01-29T08:00:00+05:00');
    const t = getExamCountdownTarget(FPSC_INTERVIEW_SESSIONS[1], now);
    assert.equal(t.phase, 'test');
    assert.equal(t.iso, '2027-01-29T09:00:00+05:00');
  });

  it('marks interview started at/after 09:00', () => {
    const now = new Date('2027-01-29T09:00:00+05:00');
    const parts = getCountdownParts(FPSC_INTERVIEW_SESSIONS[1].startsAtIso, now);
    assert.equal(parts.started, true);
    assert.equal(formatCountdownShort(parts), 'Started');
  });

  it('getNextSession returns the interview after scrutiny has started', () => {
    const now = new Date('2027-01-28T10:00:00+05:00');
    const next = getNextSession(FPSC_INTERVIEW_SESSIONS, now);
    assert.equal(next?.id, 'fpsc-2027-01-29-asst-met-interview');
  });

  it('getNextSession null after the interview has started', () => {
    const now = new Date('2027-01-29T17:00:00+05:00');
    assert.equal(getNextSession(FPSC_INTERVIEW_SESSIONS, now), null);
  });
});
