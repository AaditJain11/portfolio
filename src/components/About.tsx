import { SITE_CONFIG } from '../data/site';
import { ArrowUpRightIcon } from './Icons';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              01 / About
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-serif-editorial text-2xl font-normal tracking-tight text-[var(--text)] sm:text-3xl"
            >
              Background &amp; Writing
            </h2>

            <div className="mt-6">
              {SITE_CONFIG.photoUrl ? (
                <img
                  src={SITE_CONFIG.photoUrl}
                  alt={`Portrait of ${SITE_CONFIG.name}`}
                  loading="lazy"
                  decoding="async"
                  className="h-44 w-44 rounded-full border border-[var(--border)] object-cover shadow-sm"
                />
              ) : (
                <figure className="max-w-[260px] rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="flex aspect-square w-full flex-col items-center justify-center rounded-lg bg-[var(--surface-subtle)] text-center">
                    <span className="font-serif-editorial text-3xl text-[var(--text)]">
                      {SITE_CONFIG.monogram}
                    </span>
                    <span className="mt-2 px-3 font-mono-tech text-[11px] leading-snug text-[var(--text-muted)]">
                      Photo placeholder
                    </span>
                  </div>
                  <figcaption className="mt-2.5 font-mono-tech text-[11px] leading-relaxed text-[var(--text-muted)]">
                    {SITE_CONFIG.photoPlaceholderNote}
                  </figcaption>
                </figure>
              )}
            </div>

            <div className="mt-6 space-y-3">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Education
              </h3>
              {SITE_CONFIG.educationHistory.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <p className="text-sm font-semibold text-[var(--text)]">{edu.institution}</p>
                  <p className="mt-0.5 text-xs text-[var(--accent-text)]">{edu.degree}</p>
                  <p className="mt-1 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {edu.period} · {edu.location}
                  </p>
                  <p className="mt-1.5 text-xs text-[var(--text)]">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-[var(--text)]">
              {SITE_CONFIG.bioParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Experience
                </h3>
                <div className="mt-3 space-y-3">
                  {SITE_CONFIG.experience.map((exp) => (
                    <div key={exp.organization}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[var(--text)]">
                          {exp.organization} · {exp.role}
                        </p>
                        <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Extra-Curriculars
                </h3>
                <div className="mt-3 space-y-3">
                  {SITE_CONFIG.extracurriculars.map((item) => (
                    <div key={item.organization}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[var(--text)]">
                          {item.organization}
                        </p>
                        <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">{item.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Currently
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text)]">
                {SITE_CONFIG.currently.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Selected Writing
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {SITE_CONFIG.articles.map((article) => (
                  <a
                    key={article.url}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)]">
                          {article.title}
                        </span>
                        <ArrowUpRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]" />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {article.summary}
                      </p>
                    </div>
                    <span className="mt-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {article.platform}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
