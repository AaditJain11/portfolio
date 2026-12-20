import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/site';
import { MonitorIcon, MoonIcon, SunIcon } from './Icons';

type ThemePreference = 'system' | 'light' | 'dark';

const THEME_ORDER: ThemePreference[] = ['system', 'light', 'dark'];

export function Header() {
  const [theme, setTheme] = useState<ThemePreference>(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'system';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      delete root.dataset.theme;
      try {
        localStorage.removeItem('theme');
      } catch {
        // Ignore storage access errors
      }
    } else {
      root.dataset.theme = theme;
      try {
        localStorage.setItem('theme', theme);
      } catch {
        // Ignore storage access errors
      }
    }
  }, [theme]);

  const cycleTheme = () => {
    const next = THEME_ORDER[(THEME_ORDER.indexOf(theme) + 1) % THEME_ORDER.length];
    setTheme(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] font-mono-tech text-xs font-bold text-[var(--accent-text)]">
            {SITE_CONFIG.monogram}
          </span>
          <span className="hidden sm:inline">{SITE_CONFIG.name}</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <a
            href="#about"
            className="rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)] sm:text-sm"
          >
            About
          </a>
          <a
            href="#projects"
            className="rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)] sm:text-sm"
          >
            Projects
          </a>
          <a
            href="#skills"
            className="rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)] sm:text-sm"
          >
            Skills
          </a>
          <a
            href="#contact"
            className="rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)] sm:text-sm"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Color theme: ${theme}. Click to switch.`}
            title={`Theme: ${theme}`}
            className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--text-muted)] hover:text-[var(--text)]"
          >
            {theme === 'light' ? (
              <SunIcon className="h-3.5 w-3.5" />
            ) : theme === 'dark' ? (
              <MoonIcon className="h-3.5 w-3.5" />
            ) : (
              <MonitorIcon className="h-3.5 w-3.5" />
            )}
            <span className="hidden capitalize sm:inline">{theme}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
