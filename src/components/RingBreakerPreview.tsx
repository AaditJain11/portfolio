import { useState } from 'react';

interface RingBreakerPreviewProps {
  placeholderNote?: string;
}

type RingTab = 'metrics' | 'pipeline';

const HELD_OUT_METRICS = [
  { label: 'Fraud recall (alert)', value: '73.7%' },
  { label: 'BLOCK precision', value: '95.7%' },
  { label: 'Ordinary FP rate', value: '0.18%' },
  { label: 'Look-alike FP rate', value: '0.0%' },
  { label: 'Sleeper lead time', value: '~123 hrs' },
  { label: 'Latency (p50 / p95)', value: '2.3 / 2.6 ms' },
] as const;

const SCORING_STEPS = [
  '1. Validate IDs, amount, and timestamp (reject out-of-order events to prevent future leakage).',
  '2. Compute 39 pair + 12 behavioural features as of payment time T.',
  '3. Score with XGBoost pair model (+ SHAP) & calibrated Extended Isolation Forest.',
  '4. Fuse 0.60·pair + 0.25·anomaly + 0.15·lockstep + network propagation risk.',
  '5. Decide ALLOW (<0.30), WARN_SENDER / HOLD_RECEIVER, or BLOCK (≥0.70) with case evidence.',
] as const;

export function RingBreakerPreview({ placeholderNote }: RingBreakerPreviewProps) {
  const [tab, setTab] = useState<RingTab>('metrics');

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text)]">
            RingBreaker Held-Out Benchmark &amp; Scoring
          </span>
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="RingBreaker views">
          {(
            [
              ['metrics', 'Held-out Results'],
              ['pipeline', 'Scoring Flow'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`rounded px-2 py-1 font-mono-tech text-[11px] transition-colors ${
                tab === id
                  ? 'bg-[var(--text)] text-[var(--bg)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {tab === 'metrics' ? (
          <div className="space-y-3">
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              Evaluated on a held-out stream of <strong className="text-[var(--text)]">11,199 payments</strong> (95
              fraudulent across 50+ planted rings, including unseen ring families). Recall rises to{' '}
              <strong className="text-[var(--text)]">77.9%</strong> after a single analyst verdict.
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {HELD_OUT_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
                >
                  <p className="font-serif-editorial text-xl text-[var(--text)]">{item.value}</p>
                  <p className="mt-1 font-mono-tech text-[11px] leading-snug text-[var(--text-muted)]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <ol className="space-y-2 text-xs leading-relaxed text-[var(--text-muted)]">
            {SCORING_STEPS.map((step) => (
              <li
                key={step}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text)]"
              >
                {step}
              </li>
            ))}
          </ol>
        )}
      </div>

      {placeholderNote && (
        <div className="border-t border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
          {placeholderNote}
        </div>
      )}
    </div>
  );
}
