import { useCallback, useEffect, useRef, useState } from 'react';
import { Spider } from './spidy/Spider';

interface SpidyCanvasDemoProps {
  placeholderNote?: string;
}

type WordKind = 'normal' | 'meaningful' | 'metric' | 'model';

interface DemoToken {
  text: string;
  kind: WordKind;
}

const PAPER_PARAGRAPHS: DemoToken[][] = [
  [
    { text: 'We', kind: 'normal' },
    { text: 'propose', kind: 'normal' },
    { text: 'a', kind: 'normal' },
    { text: 'new', kind: 'normal' },
    { text: 'simple', kind: 'normal' },
    { text: 'network', kind: 'meaningful' },
    { text: 'architecture,', kind: 'meaningful' },
    { text: 'the', kind: 'normal' },
    { text: 'Transformer,', kind: 'model' },
    { text: 'based', kind: 'normal' },
    { text: 'solely', kind: 'normal' },
    { text: 'on', kind: 'normal' },
    { text: 'attention', kind: 'meaningful' },
    { text: 'mechanisms,', kind: 'meaningful' },
    { text: 'dispensing', kind: 'normal' },
    { text: 'with', kind: 'normal' },
    { text: 'recurrence', kind: 'meaningful' },
    { text: 'and', kind: 'normal' },
    { text: 'convolutions', kind: 'meaningful' },
    { text: 'entirely.', kind: 'normal' },
  ],
  [
    { text: 'Experiments', kind: 'meaningful' },
    { text: 'on', kind: 'normal' },
    { text: 'WMT', kind: 'normal' },
    { text: '2014', kind: 'normal' },
    { text: 'English-to-German', kind: 'meaningful' },
    { text: 'translation', kind: 'meaningful' },
    { text: 'reach', kind: 'normal' },
    { text: '28.4 BLEU,', kind: 'metric' },
    { text: 'training', kind: 'normal' },
    { text: 'in', kind: 'normal' },
    { text: '3.5 days', kind: 'metric' },
    { text: 'on', kind: 'normal' },
    { text: '8 GPUs', kind: 'metric' },
    { text: 'at', kind: 'normal' },
    { text: 'a', kind: 'normal' },
    { text: 'fraction', kind: 'normal' },
    { text: 'of', kind: 'normal' },
    { text: 'prior', kind: 'normal' },
    { text: 'compute.', kind: 'meaningful' },
  ],
];

interface CachedWordBox {
  index: number;
  cx: number;
  cy: number;
  kind: WordKind;
}

export default function SpidyCanvasDemo({ placeholderNote }: SpidyCanvasDemoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wordElsRef = useRef<Map<number, HTMLSpanElement>>(new Map());
  const wordBoxesRef = useRef<CachedWordBox[]>([]);
  const markedRef = useRef<Set<number>>(new Set());
  const spiderRef = useRef<Spider | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const phaseRef = useRef(0);

  const [paused, setPaused] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
  const [hideSpider, setHideSpider] = useState(false);
  const [followingCursor, setFollowingCursor] = useState(false);
  const [markedSet, setMarkedSet] = useState<Set<number>>(() => new Set());
  const [isVisible, setIsVisible] = useState(false);

  const measureWords = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const boxes: CachedWordBox[] = [];
    wordElsRef.current.forEach((el, index) => {
      const r = el.getBoundingClientRect();
      const kind = (el.dataset.kind as WordKind) || 'normal';
      boxes.push({
        index,
        cx: r.left - cRect.left + r.width * 0.5,
        cy: r.top - cRect.top + r.height * 0.5,
        kind,
      });
    });
    wordBoxesRef.current = boxes;
  }, []);

  const resetMarks = useCallback(() => {
    markedRef.current = new Set();
    setMarkedSet(new Set());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    measureWords();
    const ro = new ResizeObserver(() => measureWords());
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [measureWords]);

  useEffect(() => {
    if (!isVisible) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const cssW = container.clientWidth;
      const cssH = container.clientHeight;
      if (cssW > 0 && cssH > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.round(cssW * dpr);
        const targetH = Math.round(cssH * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }

        if (!spiderRef.current) {
          spiderRef.current = new Spider(cssW * 0.25, cssH * 0.58, 22, 0x170603);
        }

        const spider = spiderRef.current;
        let target: { x: number; y: number } | null = null;

        if (!paused) {
          if (pointerRef.current) {
            target = pointerRef.current;
          } else {
            phaseRef.current += dt * 0.95;
            const p = phaseRef.current;
            target = {
              x: cssW * 0.5 + cssW * 0.34 * Math.sin(p),
              y: cssH * 0.62 + cssH * 0.19 * Math.sin(2 * p + 0.5),
            };
          }
        }

        spider.update(dt, target, 0.55);

        // Annotate words near the spider (mirroring Spidy's reach ellipse)
        if (!paused) {
          const rx = 56;
          const ry = 32;
          let changed = false;
          for (const box of wordBoxesRef.current) {
            if (box.kind === 'normal' || markedRef.current.has(box.index)) continue;
            const nx = (box.cx - spider.x) / rx;
            const ny = (box.cy - spider.y) / ry;
            if (nx * nx + ny * ny <= 1) {
              markedRef.current.add(box.index);
              changed = true;
            }
          }
          if (changed) {
            setMarkedSet(new Set(markedRef.current));
          }
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, cssW, cssH);
          if (!hideSpider) {
            spider.draw(ctx, 0, 0, 0);
          }
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hideSpider, isVisible, paused]);

  let globalWordIdx = 0;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text)]">
            Interactive 60 fps Canvas ({followingCursor ? 'Cursor follow' : 'Auto-crawl'})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono-tech text-[11px] text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
          >
            {paused ? 'Play' : 'Pause'}
          </button>
          <button
            type="button"
            onClick={() => setHideSpider((h) => !h)}
            className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono-tech text-[11px] text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
          >
            {hideSpider ? 'Show spider' : 'Hide spider'}
          </button>
          <button
            type="button"
            onClick={resetMarks}
            className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono-tech text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            Clear marks
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        onPointerMove={(e) => {
          const rect = containerRef.current?.getBoundingClientRect();
          if (!rect) return;
          pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
          setFollowingCursor(true);
        }}
        onPointerLeave={() => {
          pointerRef.current = null;
          setFollowingCursor(false);
        }}
        className="relative select-none overflow-hidden bg-[var(--paper-bg)] px-5 py-6 text-[var(--paper-ink)] sm:px-7 sm:py-7"
      >
        <div className="relative z-0 font-serif-editorial">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--paper-muted)]">
            arXiv:1706.03762 [cs.CL] · Sample Typeset Sheet
          </p>
          <h4 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--paper-ink)]">
            Attention Is All You Need
          </h4>
          <div className="mt-3 space-y-2.5 text-[14px] leading-[1.7] text-[var(--paper-ink)] sm:text-[15px]">
            {PAPER_PARAGRAPHS.map((tokens, pIdx) => (
              <p key={pIdx}>
                {tokens.map((token) => {
                  const idx = globalWordIdx++;
                  const isMarked = markedSet.has(idx);
                  let cls = 'inline-block px-[2px] rounded-sm transition-all duration-300 ';
                  if (isMarked && token.kind === 'model') {
                    cls += 'bg-emerald-600/18 text-emerald-900 font-semibold ring-1 ring-emerald-700/35';
                  } else if (isMarked && token.kind === 'metric') {
                    cls += 'bg-amber-400/30 text-amber-950 font-semibold';
                  } else if (isMarked && token.kind === 'meaningful') {
                    cls += 'underline decoration-teal-700/60 decoration-2 underline-offset-2 bg-teal-500/10';
                  }
                  return (
                    <span key={idx}>
                      <span
                        ref={(el) => {
                          if (el) wordElsRef.current.set(idx, el);
                          else wordElsRef.current.delete(idx);
                        }}
                        data-kind={token.kind}
                        className={cls}
                      >
                        {token.text}
                      </span>{' '}
                    </span>
                  );
                })}
              </p>
            ))}
          </div>
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      </div>

      {placeholderNote && (
        <div className="border-t border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
          {placeholderNote}
        </div>
      )}
    </div>
  );
}
