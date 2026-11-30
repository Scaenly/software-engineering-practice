import { useState } from 'react';
import { DoorClosed } from 'lucide-react';
import { SAMPLE_BOOKINGS } from './sampleData';
import { minutesToTime } from './availability';
import { checkAvailability } from './checkAvailability';
import type { ContractResult } from './checkAvailability';

export default function App() {
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDuration] = useState('60');
  const [roomBlocked, setBlocked] = useState(false);
  const [now, setNow] = useState('09:00');
  const [result, setResult] = useState<ContractResult | null>(null);
  function edit(change: () => void) { change(); setResult(null); }
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-7">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-sky-700"><DoorClosed size={18} /> Campus Facilities</p>
          <h1 className="mt-3 text-3xl font-bold">Smart Campus availability</h1>
          <p className="mt-2 text-base text-slate-600">Check a slot for fictional Room A-101. Touching endpoints are allowed.</p>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6" aria-label="Existing bookings">
            <h2 className="text-xl font-semibold">Room A-101</h2>
            <p className="mt-2 text-sm text-slate-600">Existing bookings · same day</p>
            <ul data-testid="bookings" className="mt-4 space-y-3">
              {SAMPLE_BOOKINGS.map(b => <li key={b.id} className="rounded-lg bg-slate-50 p-3"><strong>{b.id}</strong> <span className="ml-3 font-mono">{minutesToTime(b.start)}–{minutesToTime(b.end)}</span></li>)}
            </ul>
            <p className="mt-5 text-sm text-slate-600">Checks only read this schedule. They do not create bookings.</p>
          </section>
          <form noValidate onSubmit={e => { e.preventDefault(); setResult(checkAvailability({ start, durationMinutes, roomBlocked, now }, SAMPLE_BOOKINGS)); }} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold">Check a time slot</h2>
            <div className="mt-5 grid gap-4">
              <label className="grid gap-1 text-sm font-medium">Start time (HH:MM)<input aria-label="Start time" type="text" value={start} onChange={e => edit(() => setStart(e.target.value))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base" /></label>
              <label className="grid gap-1 text-sm font-medium">Duration (whole minutes)<input aria-label="Duration minutes" type="text" inputMode="numeric" value={durationMinutes} onChange={e => edit(() => setDuration(e.target.value))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base" /></label>
              <label className="grid gap-1 text-sm font-medium">Room blocked?<select aria-label="Room blocked" value={roomBlocked ? 'yes' : 'no'} onChange={e => edit(() => setBlocked(e.target.value === 'yes'))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base"><option value="no">no</option><option value="yes">yes</option></select></label>
              <label className="grid gap-1 text-sm font-medium">Current time (HH:MM)<input aria-label="Current time" type="text" value={now} onChange={e => edit(() => setNow(e.target.value))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base" /></label>
            </div>
            <p className="mt-3 text-sm text-slate-600">Maximum 120 minutes. The slot must end by 24:00.</p>
            <button type="submit" className="mt-5 w-full rounded-lg bg-sky-700 px-4 py-3 text-base font-semibold text-white hover:bg-sky-800">Check availability</button>
            {result && <div role="status" className={`mt-5 break-words rounded-xl border p-4 ${result.isAvailable ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50'}`}>
              <p className="text-lg font-semibold">{result.isAvailable ? 'Available' : 'Unavailable'}</p>
              <p className="mt-2 text-sm">isAvailable: <strong data-testid="isAvailable">{String(result.isAvailable)}</strong></p>
              <p className="text-sm">reasonCode: <code data-testid="reasonCode">{result.reasonCode}</code></p>
              <p data-testid="message" className="mt-3 text-base">{result.message}</p>
            </div>}
          </form>
        </div>
        <footer className="mt-7 text-sm text-slate-500">Fictional data · Deterministic rules · No account or database</footer>
      </div>
    </main>
  );
}
