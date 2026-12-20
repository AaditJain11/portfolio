import { useState } from 'react';

interface ScripPreviewProps {
  placeholderNote?: string;
}

type ScripTab = 'pick' | 'note' | 'architecture';

export function ScripPreview({ placeholderNote }: ScripPreviewProps) {
  const [tab, setTab] = useState<ScripTab>('pick');

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text)]">
            Scrip Workflow Preview
          </span>
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="Scrip workflow views">
          {(
            [
              ['pick', '1. Issue Pick'],
              ['note', '2. Saved Note'],
              ['architecture', '3. Architecture'],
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
        {tab === 'pick' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--accent-text)]">
                  deep read
                </span>
                <span className="rounded bg-[var(--surface-subtle)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                  thread lane
                </span>
                <span className="rounded bg-[var(--surface-subtle)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                  arXiv · q-fin
                </span>
              </div>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                Daily run · 1 deep + 2 skims
              </span>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <p className="text-sm font-semibold text-[var(--text)]">
                USS Valuations 2014–2023: Gilt Yield Dependence &amp; Metrics
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                <strong className="text-[var(--text)]">Why picked:</strong> Matches your open
                curiosity thread <code className="font-mono-tech">t_1</code> (sovereign bond yield
                dependence) from earlier reading notes.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                7-Day Rolling Track Balance (Example 70 / 30 split)
              </p>
              <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <div className="h-full bg-[var(--accent)]" style={{ width: '70%' }} />
                <div className="h-full bg-amber-500/80" style={{ width: '30%' }} />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono-tech text-[11px] text-[var(--text-muted)]">
                <span>AI &amp; ML · 70%</span>
                <span>Finance &amp; Markets · 30%</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'note' && (
          <div className="space-y-3">
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              Replying to the GitHub Issue with <strong className="text-[var(--text)]">Understood</strong>{' '}
              and <strong className="text-[var(--text)]">Gaps</strong> triggers{' '}
              <code className="font-mono-tech">on-comment.yml</code>, commits a frontmatter Markdown
              note to your private repo, and extracts open questions into tomorrow&apos;s curiosity
              threads.
            </p>
            <pre className="whitespace-pre-wrap break-words rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono-tech text-xs leading-relaxed text-[var(--text)]">
{`---
title: Sample sovereign bond article
topics: [fixed-income-credit]
lane: fresh
threads_created: [t_1]
---

## Understood
Higher gilt yields lowered discounted pension liabilities.

## Gaps
- How does bond market liquidity affect rapid rebalancing?`}
            </pre>
          </div>
        )}

        {tab === 'architecture' && (
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
              <p className="font-mono-tech text-xs font-semibold text-[var(--accent-text)]">
                scrip-core
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                Pinned Python 3.11+ package (<code className="font-mono-tech">v1.2.7</code>). 1
                classify + 1 rank Gemini call/day, private-repo guard, schema migrations.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
              <p className="font-mono-tech text-xs font-semibold text-[var(--accent-text)]">
                scrip-template
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                User-owned private repo with Actions for morning picks, reply parsing, setup
                checks, and version updates.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
              <p className="font-mono-tech text-xs font-semibold text-[var(--accent-text)]">
                scrip-web
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                Zero-backend GitHub Pages UI: strict CSP, ETag caching, 6-step wizard, WebCrypto
                device hand-off.
              </p>
            </div>
          </div>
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
