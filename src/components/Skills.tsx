import { SITE_CONFIG } from '../data/site';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            03 / Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-serif-editorial text-2xl font-normal tracking-tight text-[var(--text)] sm:text-3xl"
          >
            Technical Stack
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.skills.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--accent-text)]">
                {group.category}
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
