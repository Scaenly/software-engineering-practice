import { validate } from './validation.js';

export function decide(input) {
  if (!validate(input)) return 'INVALID';
  if (input.source === 'ERROR') return 'ERROR';
  return input.stock >= input.requested ? 'AVAILABLE' : 'INSUFFICIENT';
}
