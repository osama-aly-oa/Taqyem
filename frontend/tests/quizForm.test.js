import test from 'node:test';
import assert from 'node:assert/strict';
import { invitationSummary, localMinute, quizInstant } from '../src/features/adminQuizzes/quizForm.js';

test('Istanbul edits retain the original instant and convert changed times to UTC', () => {
  process.env.TZ = 'Europe/Istanbul';
  const original = '2026-12-27T09:00:34.123Z';
  assert.equal(localMinute(original), '2026-12-27T12:00');
  assert.equal(quizInstant('2026-12-27T12:00', original), original);
  assert.equal(quizInstant('2026-12-27T13:00', original), '2026-12-27T10:00:00.000Z');
  assert.equal(localMinute(new Date('2026-12-27T22:00:00Z')), '2026-12-28T01:00');
});

test('rejects skipped local times and preserves the second occurrence of a repeated time', () => {
  process.env.TZ = 'America/New_York';
  assert.equal(quizInstant('2026-03-08T02:30'), null);
  const second = '2026-11-01T06:30:00.000Z';
  assert.equal(quizInstant(localMinute(second), second), second);
});

test('the launch summary accounts for invalid addresses separately', () => {
  assert.equal(
    invitationSummary({ sent: 3, failed: 1, duplicates: 2, invalid: 4 }),
    'Sent 3 · Failed 1 · Duplicates 2 · Invalid 4',
  );
});
