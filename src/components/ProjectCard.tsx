import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="surface-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]">
      {/* Media Banner */}
      <Link
        to={`/projects/${project.slug}`}
        className="relative aspect-[16/9] w-full overflow-hidden border-b bg-[var(--bg-elevated)]"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="bg-blueprint-grid flex h-full w-full flex-col items-center justify-center gap-4 px-6">
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px]">
              <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--text-primary)]">
                Natural Language
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span className="rounded-lg border border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] px-3 py-1.5 font-semibold text-[var(--accent-primary)]">
                Schema-Aware SQL
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--accent-emerald)]">
                Tabular Result
              </span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {project.tags.join(' · ')}
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium backdrop-blur-md"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 82%, transparent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            {project.category}
          </span>
          {project.liveSimUrl && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/90 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-950 shadow-sm">
              <Play className="h-2.5 w-2.5 fill-current" />
              WASM SIM
            </span>
          )}
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/projects/${project.slug}`} className="group-hover:text-[var(--accent-primary)]">
            <h3 className="text-lg font-semibold leading-snug text-[var(--text-primary)]">
              {project.title}
            </h3>
          </Link>
          <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">{project.year}</span>
        </div>

        <p className="mt-1.5 text-xs font-medium text-[var(--accent-primary)]">{project.subtitle}</p>
        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        {/* Key Specs */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {project.metrics.slice(0, 2).map((m) => (
            <div
              key={m.label}
              className="rounded-lg border px-2.5 py-2"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {m.label}
              </div>
              <div className="mt-0.5 truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer Actions */}
        <div
          className="mt-5 flex items-center justify-between border-t pt-4 text-xs font-medium"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
          >
            Specs, CAD &amp; Verification
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center gap-3">
            {project.liveSimUrl && (
              <a
                href={project.liveSimUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[var(--accent-emerald)] hover:underline"
              >
                Run Sim
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              Repo ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
