import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cpu,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  Play,
  Sparkles,
} from 'lucide-react';
import { CAPABILITIES, PIPELINE_STAGES, SITE_CONFIG } from '../data/site';
import { PROJECTS, ProjectCategory } from '../data/projects';
import { BLOG_POSTS } from '../data/posts';
import { ProjectCard } from '../components/ProjectCard';

const SIM_PROJECTS = PROJECTS.filter((p) => p.liveSimUrl);

export const HomePage: React.FC = () => {
  const [activeSimIndex, setActiveSimIndex] = useState(0);
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const activeSim = SIM_PROJECTS[activeSimIndex] ?? PROJECTS[0];

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="bg-blueprint-grid">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--accent-primary)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent-emerald)]" />
              ROBOTICS · EMBEDDED C++20 · CAD &amp; SIMULATION
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:leading-[1.07]">
              Physical machines,{' '}
              <span className="text-[var(--accent-primary)]">verified in physics</span> before
              silicon.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Explore Builds
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/simulations"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <Play className="h-4 w-4 text-[var(--accent-emerald)]" />
                Live MuJoCo Sims
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                <BookOpen className="h-4 w-4" />
                Read Notes
              </Link>
            </div>

            {/* Quick Telemetry Counters */}
            <div className="mt-9 grid grid-cols-3 gap-3 border-t border-[var(--border-hairline)] pt-6">
              <div>
                <div className="font-mono text-xl font-bold text-[var(--text-primary)]">3</div>
                <div className="font-mono text-xs text-[var(--text-muted)]">WASM MuJoCo Sims</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[var(--text-primary)]">500 Hz</div>
                <div className="font-mono text-xs text-[var(--text-muted)]">ESP-IDF Control</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[var(--text-primary)]">0%</div>
                <div className="font-mono text-xs text-[var(--text-muted)]">CAD Print Supports</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Live Lab Switcher */}
          <div className="lg:col-span-6">
            <div className="surface-card relative overflow-hidden rounded-2xl">
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                  <span>LIVE PHYSICS WORKBENCH</span>
                </div>

                <div className="flex gap-1">
                  {SIM_PROJECTS.map((proj, idx) => (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => setActiveSimIndex(idx)}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                        idx === activeSimIndex
                          ? 'bg-[var(--accent-primary)] text-slate-950'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]'
                      }`}
                    >
                      {idx === 0 ? 'Balancer' : idx === 1 ? 'Quadcopter' : '4WD Rover'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full bg-black/95">
                <img
                  src={activeSim.previewGif || activeSim.coverImage}
                  alt={`${activeSim.title} MuJoCo Simulation`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <div className="font-mono text-[11px] text-emerald-400">
                        MUJOCO 4.2 · REAL-TIME WASM
                      </div>
                      <div className="text-base font-semibold text-white">{activeSim.title}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/projects/${activeSim.slug}`}
                        className="hidden rounded-lg border border-white/25 bg-black/50 px-2.5 py-1.5 font-mono text-xs text-white backdrop-blur-sm transition hover:border-white sm:inline-flex"
                      >
                        Specs
                      </Link>
                      {activeSim.liveSimUrl && (
                        <a
                          href={activeSim.liveSimUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
                        >
                          Launch Sim
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[var(--border-hairline)] bg-[var(--bg-surface)]">
                {activeSim.metrics.slice(0, 3).map((metric) => (
                  <div key={metric.label} className="px-3.5 py-3">
                    <div className="truncate font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware-to-Silicon Engineering Pipeline */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="surface-card rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
              <GitBranch className="h-3.5 w-3.5" />
              <span>END-TO-END ENGINEERING WORKFLOW</span>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              CAD → CAE → MuJoCo Twin → Embedded Silicon
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="relative rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4"
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-[var(--accent-primary)]">{stage.step}</span>
                  <span className="text-[var(--text-muted)]">{stage.artifact}</span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-[var(--text-primary)]">{stage.title}</h3>
                <div className="mt-0.5 font-mono text-[11px] text-[var(--accent-amber)]">
                  {stage.subtitle}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Strip */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap) => (
            <div key={cap.id} className="surface-card rounded-2xl p-5">
              <div className="font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                {cap.code}
              </div>
              <h2 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                {cap.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {cap.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cap.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Builds */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
              <Cpu className="h-3.5 w-3.5" />
              <span>HARDWARE &amp; SOFTWARE BUILDS</span>
            </div>
            <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Featured Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Robotics', 'CAD & Physics', 'Software'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  filter === cat
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Engineering Blog Preview */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-amber)]">
              <Layers className="h-3.5 w-3.5" />
              <span>FIELD NOTES &amp; DEEP DIVES</span>
            </div>
            <h2 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Latest Engineering Writing
            </h2>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
          >
            All articles
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="surface-card group flex flex-col justify-between rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <span className="text-[var(--accent-primary)]">{post.category}</span>
                  <span>
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {post.subtitle}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                  Read
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Open Source CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-4 pb-12 sm:px-6">
        <div
          className="surface-card flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-9"
          style={{
            background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-elevated) 100%)',
          }}
        >
          <div>
            <div className="font-mono text-xs font-semibold text-[var(--accent-emerald)]">
              MIT LICENSED HARDWARE &amp; CODE
            </div>
            <h2 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              Every CAD step file, PCB layout, and firmware loop is open-source.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Clone a repository, print parts support-free on any desktop FDM printer, or test
              the LQR and PID controllers straight in your browser.
            </p>
          </div>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
          >
            <Github className="h-4 w-4" />
            github.com/dhanushguduru
          </a>
        </div>
      </section>
    </div>
  );
};
