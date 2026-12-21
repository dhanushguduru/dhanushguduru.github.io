import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Github,
  Play,
  Wrench,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { BLOG_POSTS } from '../data/posts';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);
  const [selectedMediaIdx, setSelectedMediaIdx] = useState(0);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Project not found</h1>
        <Link
          to="/projects"
          className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--accent-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all projects
        </Link>
      </div>
    );
  }

  const relatedPost = project.relatedPostSlug
    ? BLOG_POSTS.find((b) => b.slug === project.relatedPostSlug)
    : undefined;

  const activeMedia = project.gallery[selectedMediaIdx];

  return (
    <div className="bg-blueprint-grid py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          ALL PROJECTS
        </Link>

        {/* Title Header */}
        <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-md bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent-primary)]">
                {project.category}
              </span>
              <span className="text-[var(--text-muted)]">{project.year}</span>
              <span className="text-[var(--accent-emerald)]">● {project.status}</span>
            </div>
            <h1 className="mt-2.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-2 max-w-2xl text-base text-[var(--text-secondary)]">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.liveSimUrl && (
              <a
                href={project.liveSimUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-emerald)] px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:opacity-90"
              >
                <Play className="h-4 w-4 fill-current" />
                Launch Live MuJoCo Sim
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" />
              Source &amp; CAD Files
            </a>
          </div>
        </div>

        {/* Media Switcher */}
        {project.gallery.length > 0 && (
          <div className="surface-card mt-8 overflow-hidden rounded-2xl">
            <div className="aspect-[16/9] w-full bg-black/95">
              <img
                src={activeMedia.url}
                alt={activeMedia.label}
                className="h-full w-full object-contain"
              />
            </div>

            <div
              className="flex flex-col gap-3 border-t p-4 sm:flex-row sm:items-center sm:justify-between"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <p className="text-xs text-[var(--text-secondary)]">{activeMedia.caption}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.gallery.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedMediaIdx(idx)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      idx === selectedMediaIdx
                        ? 'bg-[var(--accent-primary)] text-slate-950'
                        : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Overview + Specs */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="surface-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Overview</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Engineering Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {project.architecture.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Hardware / Architecture BOM Table */}
            <section className="surface-card overflow-hidden rounded-2xl">
              <div
                className="flex items-center gap-2 border-b px-6 py-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <Wrench className="h-4 w-4 text-[var(--accent-primary)]" />
                <h2 className="text-base font-semibold text-[var(--text-primary)]">
                  Hardware &amp; Stack Breakdown
                </h2>
              </div>
              <div className="divide-y divide-[var(--border-hairline)]">
                {project.bom.map((row) => (
                  <div
                    key={row.subsystem}
                    className="grid gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="font-mono text-xs font-semibold text-[var(--accent-primary)] sm:col-span-3">
                      {row.subsystem}
                    </div>
                    <div className="text-sm font-medium text-[var(--text-primary)] sm:col-span-4">
                      {row.component}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] sm:col-span-5">
                      {row.details}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar: Key Specs + Related Post */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Measured Specifications
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5"
                  >
                    <span className="font-mono text-xs text-[var(--text-muted)]">{m.label}</span>
                    <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {relatedPost && (
              <Link
                to={`/blog/${relatedPost.slug}`}
                className="surface-card group block rounded-2xl p-6 transition hover:border-[var(--accent-primary)]"
              >
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-amber)]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>RELATED ENGINEERING NOTE</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                  {relatedPost.title}
                </h3>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                  {relatedPost.readTime} · {relatedPost.category}
                </p>
              </Link>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};
