import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';

export const Footer: React.FC = () => {
  return (
    <footer
      className="mt-20 border-t"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
            <Terminal className="h-3.5 w-3.5" />
            <span>{SITE_CONFIG.brand}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[var(--accent-emerald)]">GITHUB PAGES LIVE</span>
          </div>
          <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
            {SITE_CONFIG.fullName} — Open-source robotics, support-free CAD, ESP32 firmware, and
            browser-runnable physics simulations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <nav className="flex flex-wrap gap-5 text-[var(--text-secondary)]">
            <Link to="/projects" className="hover:text-[var(--accent-primary)]">
              Projects
            </Link>
            <Link to="/blog" className="hover:text-[var(--accent-primary)]">
              Blog
            </Link>
            <Link to="/simulations" className="hover:text-[var(--accent-primary)]">
              Live Sims
            </Link>
            <Link to="/about" className="hover:text-[var(--accent-primary)]">
              About
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
