import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { PROJECTS } from '../data/projects';

const SIM_LINKS = PROJECTS.filter((p) => Boolean(p.liveSimUrl));

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <footer
      className="mt-20 border-t"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
              <Terminal className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.brand}</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-[var(--accent-emerald)]">MIT OPEN HARDWARE</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {SITE_CONFIG.fullName} — Support-free CAD hardware, real-time ESP-IDF firmware,
              CalculiX/OpenFOAM CAE, and MuJoCo WebAssembly simulations.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                title={`Copy ${SITE_CONFIG.email}`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/" className="hover:text-[var(--accent-primary)]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[var(--accent-primary)]">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[var(--accent-primary)]">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link to="/simulations" className="hover:text-[var(--accent-primary)]">
                  Live Simulations
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[var(--accent-primary)]">
                  About &amp; Stack
                </Link>
              </li>
            </ul>
          </div>

          {/* Flagship Builds */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Flagship Builds
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              {PROJECTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/projects/${p.slug}`} className="hover:text-[var(--accent-primary)]">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Live WASM Simulators */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              WASM Simulators
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              {SIM_LINKS.map((s) => (
                <li key={s.slug}>
                  <a
                    href={s.liveSimUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent-emerald)]"
                  >
                    <span className="truncate">{s.title.replace('ESP32 ', '')}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                >
                  <Mail className="h-3 w-3" />
                  Direct Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.fullName} · {SITE_CONFIG.location}
          </span>
          <span>React 19 · TypeScript · Tailwind v4 · Deployed via GitHub Actions</span>
        </div>
      </div>
    </footer>
  );
};
