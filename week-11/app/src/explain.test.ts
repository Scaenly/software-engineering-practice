import { afterEach, expect, test, vi } from 'vitest';
import { availabilityReason, canBook } from './booking';
import type { BookingRequest } from './bookingRules';
import { minutesToTime } from './availability';
import { explainAvailability, mockAdapter } from './explain';

const base: BookingRequest = {
  start: 660, end: 720, now: 540, blocked: false,
  bookings: [{ start: 600, end: 660 }],
};

function checked(changes: Partial<BookingRequest> = {}) {
  const request = { ...base, ...changes };
  return {
    roomLabel: 'Demo Room',
    start: minutesToTime(request.start),
    end: minutesToTime(request.end),
    isAvailable: canBook(request),
    reasonCode: availabilityReason(request),
  };
}

afterEach(() => vi.useRealTimers());

test('E1 F1: a slot touching the previous booking is available', async () => {
  const input = checked();
  expect(input).toMatchObject({ reasonCode: 'available', isAvailable: true });
  const result = await explainAvailability(input, mockAdapter);
  expect(result.source).toBe('generated');
  expect(result.explanation).toMatch(/\bavailable\b/i);
});

test('E2 F2: a request intersecting the booking explains the overlap', async () => {
  const input = checked({ start: 630, end: 690 });
  expect(input).toMatchObject({ reasonCode: 'overlap', isAvailable: false });
  const result = await explainAvailability(input, mockAdapter);
  expect(result.source).toBe('generated');
  expect(result.explanation).toMatch(/\bunavailable\b/i);
  expect(result.explanation).toMatch(/overlap|conflict/i);
});

test('E3 F2: a blocked room explains its blocked status', async () => {
  const input = checked({ blocked: true });
  expect(input).toMatchObject({ reasonCode: 'room_blocked', isAvailable: false });
  expect((await explainAvailability(input, mockAdapter)).explanation).toMatch(/blocked/i);
});

test('E4 F1: 12:30 to 12:00 has an invalid interval with valid clock strings', async () => {
  const input = checked({ start: 750, end: 720 });
  expect(input).toMatchObject({ reasonCode: 'invalid_time', isAvailable: false });
  expect((await explainAvailability(input, mockAdapter)).source).toBe('generated');
});

test('E5 F1: 08:00 to 08:30 is past at 09:00', async () => {
  const input = checked({ start: 480, end: 510 });
  expect(input).toMatchObject({ reasonCode: 'past_time', isAvailable: false });
  expect((await explainAvailability(input, mockAdapter)).source).toBe('generated');
});

test('E6 F3: a blank room label is rejected before the adapter runs', async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...checked(), roomLabel: '   ' }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
});

test('E7 F3: a 500-character label is rejected before the adapter runs', async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...checked(), roomLabel: 'A'.repeat(500) }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
});

test('E8 F4: an unanswered explanation falls back at the timeout', async () => {
  vi.useFakeTimers();
  let settled = false;
  const pending = explainAvailability(checked(), () => new Promise<never>(() => {}), 50)
    .then((result) => { settled = true; return result; });
  await vi.advanceTimersByTimeAsync(49);
  expect(settled).toBe(false);
  await vi.advanceTimersByTimeAsync(1);
  expect(settled).toBe(true);
  expect(await pending).toMatchObject({ source: 'fallback', explanation: expect.stringMatching(/\bavailable\b/i) });
});

test('E9 F4: a throwing adapter returns the blocked-room fallback', async () => {
  const input = checked({ blocked: true });
  const result = await explainAvailability(input, () => { throw Error('Simulated failure'); });
  expect(result.source).toBe('fallback');
  expect(result.explanation).toMatch(/blocked/i);
  expect(input.isAvailable).toBe(false);
});

test('F3: a malformed clock or inconsistent decision never reaches the adapter', async () => {
  const adapter = vi.fn(mockAdapter);
  for (const invalid of [{ start: '9:00' }, { end: '12:60' }, { isAvailable: false }]) {
    await expect(explainAvailability({ ...checked(), ...invalid }, adapter)).rejects.toThrow();
  }
  expect(adapter).not.toHaveBeenCalled();
});

test('F2: the reason for a request over two hours comes from the checker', async () => {
  const input = checked({ start: 660, end: 781 });
  expect(input).toMatchObject({ reasonCode: 'too_long', isAvailable: false });
  expect((await explainAvailability(input, mockAdapter)).source).toBe('generated');
});

test('F2: unsafe adapter output falls back to the original decision', async () => {
  const input = checked();
  for (const explanation of ['', 'This room is unavailable.', 'This room is available at 19:30.',
    'This room is available. Another sentence. A third sentence.', 'A'.repeat(281)]) {
    expect((await explainAvailability(input, async () => ({ explanation }))).source).toBe('fallback');
  }
});

test('V2 F2: grounded paraphrases from the selected prompt are accepted', async () => {
  const examples = [
    [checked(), 'Demo Room is available from 11:00 to 12:00 because the room is free during that time.'],
    [checked({ start: 630, end: 690 }), 'The room is unavailable because the requested time overlaps an existing booking.'],
    [checked({ start: 630, end: 690 }), 'Demo Room is unavailable from 10:30 to 11:30 because the requested time overlaps another scheduled use.'],
    [checked({ blocked: true }), 'Demo Room is unavailable from 11:00 to 12:00 because the room is blocked during that time.'],
  ] as const;
  for (const [input, explanation] of examples) {
    expect(await explainAvailability(input, () => ({ explanation }))).toEqual({ source: 'generated', explanation });
  }
});

test('V2 F2: bare status, invented details and a mismatched reason use the fallback', async () => {
  for (const explanation of ['The room is available.',
    'Demo Room is available because the room is blocked during that time.',
    'Demo Room is available because the room is free during that time. A tutor will be there.']) {
    const result = await explainAvailability(checked(), () => ({ explanation }));
    expect(result.source).toBe('fallback');
    expect(result.explanation).toContain('meets the booking rules');
  }
});
