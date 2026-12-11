import { useState } from 'react';
import { explainAvailability, mockAdapter, type ExplanationInput, type ExplanationResult } from '../explain';

function failingAdapter(): never {
  throw new Error('Simulated API failure');
}

export default function AvailabilityExplanation({ input }: { input: ExplanationInput }) {
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<ExplanationResult | null>(null);
  const [error, setError] = useState('');

  async function handleExplain() {
    setPending(true);
    setError('');
    setResult(null);
    try {
      setResult(await explainAvailability(input, simulateFailure ? failingAdapter : mockAdapter));
    } catch (failure) {
      setError(failure instanceof TypeError ? failure.message : 'Check the room and times again.');
    } finally {
      setPending(false);
    }
  }

  return (
    <section aria-label="Availability explanation" className="mt-4 border-t border-slate-200 pt-4">
      <button
        type="button"
        onClick={handleExplain}
        disabled={pending}
        className="rounded-lg border border-sky-700 px-3 py-2 text-sm font-semibold text-sky-800 hover:bg-sky-50 focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-60"
      >
        {pending ? 'Explaining…' : 'Explain availability'}
      </button>
      <label className="mt-2 flex items-center gap-2 text-xs text-slate-600">
        <input
          type="checkbox"
          checked={simulateFailure}
          disabled={pending}
          onChange={(event) => {
            setSimulateFailure(event.target.checked);
            setResult(null);
            setError('');
          }}
        />
        Simulate API failure
      </label>
      <div aria-live="polite">
        {result && (
          <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-800">
            <h3 className="font-semibold">
              {result.source === 'generated' ? 'Generated explanation (mock)' : 'Local fallback explanation'}
            </h3>
            <p className="mt-1">{result.explanation}</p>
          </div>
        )}
        {error && <p className="mt-2 text-sm text-rose-700">{error}</p>}
      </div>
    </section>
  );
}
