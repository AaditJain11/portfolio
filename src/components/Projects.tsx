import { Suspense, lazy } from 'react';
import projectsData from '../data/projects.json';
import type { ProjectItem } from '../types/project';
import { AageBataoGallery } from './AageBataoGallery';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import { RingBreakerPreview } from './RingBreakerPreview';
import { ScripPreview } from './ScripPreview';

const SpidyCanvasDemo = lazy(() => import('./SpidyCanvasDemo'));

const projects = projectsData as ProjectItem[];

const BADGE_CLASSES: Record<ProjectItem['badgeTone'], string> = {
  amber: 'bg-[var(--amber-soft)] text-[var(--amber-text)]',
  teal: 'bg-[var(--accent-soft)] text-[var(--accent-text)]',
  slate: 'bg-[var(--slate-soft)] text-[var(--slate-text)]',
};

function ProjectMediaSlot({ project }: { project: ProjectItem }) {
  if (project.media.type === 'images') {
    return (
      <AageBataoGallery
        items={project.media.items}
        placeholderNote={project.media.placeholderNote}
      />
    );
  }

  if (project.media.type === 'scrip-preview') {
    return <ScripPreview placeholderNote={project.media.placeholderNote} />;
  }

  if (project.media.type === 'ringbreaker-preview') {
    return <RingBreakerPreview placeholderNote={project.media.placeholderNote} />;
  }

  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] font-mono-tech text-xs text-[var(--text-muted)]">
          Loading interactive canvas demo…
        </div>
      }
    >
      <SpidyCanvasDemo placeholderNote={project.media.placeholderNote} />
    </Suspense>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            02 / Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-serif-editorial text-2xl font-normal tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Selected Systems &amp; Research
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Four end-to-end projects spanning NLP modeling, GitHub-native automation,
            real-time browser graphics, and fraud-ring detection.
          </p>
        </div>

        <div className="mt-12 space-y-16 sm:space-y-20">
          {projects.map((project, index) => (
            <article
              key={project.id}
              aria-labelledby={`project-${project.id}`}
              className="grid gap-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-5 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10"
            >
              <div className="space-y-5 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    0{index + 1}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-medium ${BADGE_CLASSES[project.badgeTone]}`}
                  >
                    {project.badge}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3
                    id={`project-${project.id}`}
                    className="font-serif-editorial text-2xl font-normal tracking-tight text-[var(--text)] sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--accent-text)]">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text)] sm:text-[15px]">
                  {project.description}
                </p>

                <div>
                  <h4 className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    What I built / why it&apos;s interesting
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[var(--surface-subtle)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        link.primary
                          ? 'inline-flex items-center gap-1.5 rounded-lg bg-[var(--text)] px-3.5 py-2 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90 sm:text-sm'
                          : 'inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--text-muted)] sm:text-sm'
                      }
                    >
                      {link.label.toLowerCase().includes('github') && (
                        <GitHubIcon className="h-3.5 w-3.5" />
                      )}
                      <span>{link.label}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>

                {project.subLinks && project.subLinks.length > 0 && (
                  <div className="border-t border-[var(--border)] pt-4">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Repositories in this system
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.subLinks.map((sub) => (
                        <a
                          key={sub.url}
                          href={sub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs transition-colors hover:border-[var(--accent)]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                          <span className="font-mono-tech font-medium text-[var(--text)]">
                            {sub.label}
                          </span>
                          <span className="text-[var(--text-muted)]">· {sub.detail}</span>
                          <ArrowUpRightIcon className="h-3 w-3 text-[var(--text-muted)]" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6">
                <ProjectMediaSlot project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
