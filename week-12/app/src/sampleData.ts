import type { Booking, Room } from './types';

export const SAMPLE_ROOMS: Room[] = [
  { id: 'r1', name: 'Room A-101', building: 'Fictional Campus', capacity: 12, blocked: false },
];

export const SAMPLE_BOOKINGS: Booking[] = [
  { id: 'B1', roomId: 'r1', title: 'B1', start: 600, end: 660 },
  { id: 'B2', roomId: 'r1', title: 'B2', start: 840, end: 900 },
];
