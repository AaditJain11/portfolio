import { SITE_CONFIG } from '../data/site';
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
      <div className="max-w-3xl">
        <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] sm:text-[13px]">
          {SITE_CONFIG.education}
        </p>

        <h1 className="mt-4 font-serif-editorial text-4xl font-normal tracking-tight text-[var(--text)] sm:text-6xl sm:leading-[1.08]">
          {SITE_CONFIG.name}
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-[var(--text)] sm:text-2xl sm:leading-snug">
          {SITE_CONFIG.positioning}
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Focused on {SITE_CONFIG.interests}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--text)] px-4 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            <span>Explore Projects</span>
            <span aria-hidden="true">↓</span>
          </a>

          <a
            href={SITE_CONFIG.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </a>

          <a
            href={SITE_CONFIG.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </a>

          <a
            href={`mailto:${SITE_CONFIG.links.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
          >
            <MailIcon className="h-4 w-4" />
            <span>Email</span>
          </a>

          {SITE_CONFIG.resumeUrl ? (
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--text-muted)]"
            >
              <span>Resume</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </a>
          ) : (
            <span
              className="inline-flex items-center rounded-lg border border-dashed border-[var(--border)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--text-muted)]"
              title={SITE_CONFIG.resumePlaceholderNote}
            >
              Resume PDF [placeholder]
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
