import { useState } from 'react';
import type { ProjectMediaImage } from '../types/project';

interface AageBataoGalleryProps {
  items: ProjectMediaImage[];
  placeholderNote?: string;
}

export function AageBataoGallery({ items, placeholderNote }: AageBataoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  if (!current) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5">
        <span className="font-mono-tech text-[11px] font-medium text-[var(--text-muted)]">
          AageBatao Evaluation Figures (HingMix v0.1)
        </span>
        {items.length > 1 && (
          <div className="flex items-center gap-1" role="tablist" aria-label="Evaluation figures">
            {items.map((item, index) => (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                onClick={() => setActiveIndex(index)}
                className={`rounded px-2 py-1 font-mono-tech text-[11px] transition-colors ${
                  index === activeIndex
                    ? 'bg-[var(--text)] text-[var(--bg)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {index === 0 ? 'Scaling' : 'Buckets'}
              </button>
            ))}
          </div>
        )}
      </div>

      <figure className="p-3 sm:p-4">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-white p-2">
          <img
            src={current.src}
            alt={current.alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </div>
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
          {current.caption}
        </figcaption>
      </figure>

      {placeholderNote && (
        <div className="border-t border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
          {placeholderNote}
        </div>
      )}
    </div>
  );
}
