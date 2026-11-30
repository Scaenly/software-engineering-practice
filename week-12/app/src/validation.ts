/** Contract boundary. No browser, clock or state access. */
export function parseClock(value: string): number | null {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
}

export type RawSlot = {
  start: string;
  durationMinutes: string | number;
  roomBlocked: boolean;
  now: string;
};

export function validateSlot(input: RawSlot) {
  const start = parseClock(input.start);
  const now = parseClock(input.now);
  const duration = typeof input.durationMinutes === 'string'
    ? (input.durationMinutes.trim() === '' ? NaN : Number(input.durationMinutes))
    : input.durationMinutes;
  if (start === null || now === null || !Number.isInteger(duration) || duration <= 0) return null;
  const end = start + duration;
  if (end > 1440) return null;
  return { start, end, now, duration };
}
