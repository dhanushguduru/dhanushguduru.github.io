import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Wrench } from 'lucide-react';
import { CAPABILITIES, SITE_CONFIG } from '../data/site';
import { PROJECTS } from '../data/projects';

export const AboutPage: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="bg-blueprint-grid py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="surface-card rounded-2xl p-7 sm:p-10">
          <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
            ENGINEER PROFILE // {SITE_CONFIG.brand}
          </div>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {SITE_CONFIG.fullName}
          </h1>
          <p className="mt-2 text-base font-medium text-[var(--accent-primary)]">
            {SITE_CONFIG.role}
          </p>

          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
            I build end-to-end robotics and software systems — from parametric Autodesk Fusion 360
            and FreeCAD enclosures designed for support-free 3D printing, through finite-element
            and CFD validation, to real-time C++20 firmware on ESP32 microcontrollers and
            browser-runnable MuJoCo WebAssembly digital twins.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <Mail className="h-4 w-4" />
              {SITE_CONFIG.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Email
                </>
              )}
            </button>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <span className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {SITE_CONFIG.location}
            </span>
          </div>
        </div>

        {/* Core Toolchain */}
        <h2 className="mt-12 flex items-center gap-2 text-xl font-bold text-[var(--text-primary)]">
          <Wrench className="h-5 w-5 text-[var(--accent-primary)]" />
          Engineering Stack &amp; Disciplines
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {CAPABILITIES.map((cap) => (
            <div key={cap.id} className="surface-card rounded-2xl p-5">
              <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                {cap.code}
              </div>
              <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {cap.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cap.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-xs text-[var(--text-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Open Source Index */}
        <div className="surface-card mt-12 overflow-hidden rounded-2xl">
          <div className="border-b px-6 py-4" style={{ borderColor: 'var(--border-hairline)' }}>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Featured Open-Source Repositories
            </h2>
          </div>
          <div className="divide-y divide-[var(--border-hairline)]">
            {PROJECTS.map((p) => (
              <a
                key={p.slug}
                href={p.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col justify-between gap-2 px-6 py-4 transition-colors hover:bg-[var(--bg-elevated)] sm:flex-row sm:items-center"
              >
                <div>
                  <div className="font-mono text-sm font-semibold text-[var(--accent-primary)]">
                    dhanushguduru/{p.repoUrl.split('/').pop()}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--text-secondary)]">{p.subtitle}</div>
                </div>
                <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                  {p.category} ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
