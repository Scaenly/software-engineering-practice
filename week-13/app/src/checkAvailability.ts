import { availabilityReason, type ReasonCode } from './booking';
import type { BookingInterval } from './bookingRules';
import { validateSlot, type RawSlot } from './validation';

export type ContractResult = { isAvailable: boolean; reasonCode: ReasonCode; message: string };

export function checkAvailability(input: RawSlot, bookings: readonly BookingInterval[]): ContractResult {
  const slot = validateSlot(input);
  const reasonCode = slot === null ? 'invalid_time' : availabilityReason({ ...slot, blocked: input.roomBlocked, bookings });
  const messages: Record<ReasonCode, string> = {
    invalid_time: 'Enter valid HH:MM times and a positive whole duration ending by 24:00.',
    past_time: 'Choose a start time later than now.',
    too_long: 'A booking can last at most 120 minutes.',
    room_blocked: 'Room A-101 is blocked.',
    overlap: 'The requested interval overlaps an existing booking.',
    available: 'Room A-101 is available for the requested interval.',
  };
  return { isAvailable: reasonCode === 'available', reasonCode, message: messages[reasonCode] };
}
