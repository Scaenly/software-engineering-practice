import { describe, expect, test } from 'vitest';
import { checkAvailability } from './checkAvailability';
import { SAMPLE_BOOKINGS } from './sampleData';

const cases = [
  ['T1', '11:30', 60, false, 'available'],
  ['T2', '10:30', 60, false, 'overlap'],
  ['T3', '11:30', 60, true, 'room_blocked'],
  ['T4', '11:30', 0, false, 'invalid_time'],
  ['T5', '11:30', 121, false, 'too_long'],
  ['T6', '08:00', 30, false, 'past_time'],
  ['T7', '13:00', 60, false, 'available'],
] as const;

describe('fixed Week 12 contract', () => {
  test.each(cases)('%s returns the contract decision', (_, start, durationMinutes, roomBlocked, expected) => {
    const result = checkAvailability({ start, durationMinutes, roomBlocked, now: '09:00' }, SAMPLE_BOOKINGS);
    expect(result.reasonCode).toBe(expected);
    expect(result.isAvailable).toBe(expected === 'available');
    expect(result.message.length).toBeGreaterThan(10);
  });
  test('T8 checks preserve the entire B1/B2 data', () => {
    const bookings = structuredClone(SAMPLE_BOOKINGS);
    const before = JSON.stringify(bookings);
    bookings.forEach(Object.freeze);
    Object.freeze(bookings);
    for (const [, start, durationMinutes, roomBlocked] of cases) {
      checkAvailability({ start, durationMinutes, roomBlocked, now: '09:00' }, bookings);
    }
    expect(JSON.stringify(bookings)).toBe(before);
    expect(bookings.map(b => [b.id, b.start, b.end])).toEqual([['B1', 600, 660], ['B2', 840, 900]]);
  });
  test.each(['abc', '-5', '<img src=x onerror=alert(1)>', '', '1.5', 'Infinity'])('rejects hostile/invalid duration %s', durationMinutes => {
    expect(checkAvailability({ start: '11:30', durationMinutes, roomBlocked: false, now: '09:00' }, SAMPLE_BOOKINGS).reasonCode).toBe('invalid_time');
  });
  test.each([
    ['23:00', 60, '09:00', false, 'available'],
    ['23:00', 61, '09:00', false, 'invalid_time'],
    ['09:00', 60, '09:00', false, 'past_time'],
    ['08:00', 121, '09:00', true, 'past_time'],
    ['11:30', 121, '09:00', true, 'too_long'],
    ['10:30', 60, '09:00', true, 'room_blocked'],
    ['8:00', 30, '09:00', false, 'invalid_time'],
    ['11:30', 60, 'abc', false, 'invalid_time'],
  ])('boundary and precedence: %s, %s, %s, %s', (start, durationMinutes, now, roomBlocked, expected) => {
    expect(checkAvailability({ start, durationMinutes, now, roomBlocked }, SAMPLE_BOOKINGS).reasonCode).toBe(expected);
  });
});


describe('Week 13 duration feedback', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const result = checkAvailability({ start: '11:30', durationMinutes: 121, roomBlocked: false, now: '09:00' }, SAMPLE_BOOKINGS);
    expect(result.reasonCode).toBe('too_long');
    expect(result.isAvailable).toBe(false);
    expect(result.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.');
  });
  test('C2: 120 minutes remains available', () => {
    const result = checkAvailability({ start: '11:30', durationMinutes: 120, roomBlocked: false, now: '09:00' }, SAMPLE_BOOKINGS);
    expect(result.reasonCode).toBe('available');
    expect(result.isAvailable).toBe(true);
  });
});
