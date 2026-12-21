import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Eye, EyeOff, Github, Play } from 'lucide-react';
import { PROJECTS } from '../data/projects';

const SIM_PROJECTS = PROJECTS.filter((p) => Boolean(p.liveSimUrl));

export const SimulationsPage: React.FC = () => {
  const [embeddedSlug, setEmbeddedSlug] = useState<string | null>(null);

  return (
    <div className="bg-blueprint-grid min-h-[75vh] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-semibold text-[var(--accent-emerald)]">
            MUJOCO 4.2 + WEBASSEMBLY // ZERO INSTALL
          </div>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Live Browser Simulations
          </h1>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Every robotics build ships with a calibrated MuJoCo MJCF model compiled with Fusion 360
            mass properties and real control loops — runnable directly inside your browser.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {SIM_PROJECTS.map((sim) => {
            const isEmbedded = embeddedSlug === sim.slug;
            return (
              <section key={sim.slug} className="surface-card overflow-hidden rounded-2xl">
                <div className="grid lg:grid-cols-12">
                  <div className="relative aspect-[16/10] bg-black/95 lg:col-span-6 lg:aspect-auto">
                    {isEmbedded && sim.liveSimUrl ? (
                      <iframe
                        src={sim.liveSimUrl}
                        title={`${sim.title} Interactive MuJoCo Sim`}
                        className="h-full min-h-[340px] w-full border-0"
                        allow="cross-origin-isolated"
                      />
                    ) : (
                      <img
                        src={sim.previewGif || sim.coverImage}
                        alt={sim.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex flex-col justify-between p-6 lg:col-span-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-[var(--accent-emerald)]">● LIVE WASM DEPLOYMENT</span>
                        <span className="text-[var(--text-muted)]">{sim.year}</span>
                      </div>
                      <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
                        {sim.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[var(--accent-primary)]">
                        {sim.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {sim.summary}
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {sim.metrics.slice(0, 3).map((m) => (
                          <div
                            key={m.label}
                            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2.5"
                          >
                            <div className="truncate font-mono text-[10px] uppercase text-[var(--text-muted)]">
                              {m.label}
                            </div>
                            <div className="mt-0.5 truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                      {sim.liveSimUrl && (
                        <a
                          href={sim.liveSimUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-emerald)] px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:opacity-90"
                        >
                          <Play className="h-4 w-4 fill-current" />
                          Open Fullscreen Sim
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setEmbeddedSlug(isEmbedded ? null : sim.slug)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                      >
                        {isEmbedded ? (
                          <>
                            <EyeOff className="h-4 w-4" />
                            Show GIF Preview
                          </>
                        ) : (
                          <>
                            <Eye className="h-4 w-4" />
                            Interactive Embed
                          </>
                        )}
                      </button>

                      <Link
                        to={`/projects/${sim.slug}`}
                        className="font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                      >
                        Specs &amp; BOM →
                      </Link>

                      <a
                        href={sim.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repo
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
