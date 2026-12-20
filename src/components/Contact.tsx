import { useState } from 'react';
import { SITE_CONFIG } from '../data/site';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              04 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-serif-editorial text-2xl font-normal tracking-tight text-[var(--text)] sm:text-3xl"
            >
              Get in Touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Open to conversations about ML engineering, NLP research, quantitative finance, and
              building applied software systems.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--surface-subtle)] text-[var(--accent-text)]">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.links.email}`}
                    className="text-sm font-medium text-[var(--text)] hover:text-[var(--accent-text)] sm:text-base"
                  >
                    {SITE_CONFIG.links.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <a
                href={SITE_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-[var(--text)]" />
                  <span className="text-sm font-medium text-[var(--text)]">GitHub</span>
                </div>
                <ArrowUpRightIcon className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-text)]" />
              </a>

              <a
                href={SITE_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 text-[var(--text)]" />
                  <span className="text-sm font-medium text-[var(--text)]">LinkedIn</span>
                </div>
                <ArrowUpRightIcon className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-text)]" />
              </a>

              <a
                href={SITE_CONFIG.links.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <span className="text-sm font-medium text-[var(--text)]">Medium</span>
                <ArrowUpRightIcon className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-text)]" />
              </a>
            </div>

            {SITE_CONFIG.resumeUrl ? (
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--text)]">Resume (PDF)</p>
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    View or download full CV
                  </p>
                </div>
                <ArrowUpRightIcon className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-text)]" />
              </a>
            ) : (
              <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/50 px-4 py-3 font-mono-tech text-xs text-[var(--text-muted)]">
                {SITE_CONFIG.resumePlaceholderNote}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
