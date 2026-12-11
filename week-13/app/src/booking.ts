import {
  exceedsDuration,
  isFutureStart,
  isValidInterval,
  overlaps,
  type BookingRequest,
} from './bookingRules';

export { MINUTES_PER_DAY, MAX_BOOKING_MINUTES } from './bookingRules';

export type ReasonCode =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export function availabilityReason({ start, end, now, blocked, bookings }: BookingRequest): ReasonCode {
  if (!isValidInterval(start, end)) return 'invalid_time';
  if (!isFutureStart(start, now)) return 'past_time';
  if (exceedsDuration(start, end)) return 'too_long';
  if (blocked) return 'room_blocked';
  for (const b of bookings) {
    if (overlaps(start, end, b.start, b.end)) return 'overlap';
  }
  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}
