# Smart Campus availability checker — Week 13

Fictional Room A-101, B1 10:00–11:00 and B2 14:00–15:00. This is a local classroom checker with no persistence.

Use Node 22.12+ or Node 24. From `week-13/app`:

```text
npm ci
npm test
npm run typecheck
npm run lint
npm run build
npm run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite. The form starts at 11:30, duration 60, current time 09:00, room blocked no. Enter 121 minutes and press Check availability for C3. The current time is an explicit simulation field; no query parameter is required.

Tests use Vitest. `src/contract.test.ts` checks the Week 12 reason codes and B1/B2 immutability. `src/checkAvailability.ts` renders their messages; `src/booking.ts`, `src/bookingRules.ts` and `src/validation.ts` own the unchanged booking rules. Read `AGENTS.md` before editing.

Never add secrets, real timetables, dependencies without approval, a database, login or deployment. Human review is required before merging.
