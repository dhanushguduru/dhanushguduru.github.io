import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PROJECTS, ProjectCategory } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Robotics',
  'CAD & Physics',
  'Firmware',
  'Software',
];

export const ProjectsPage: React.FC = () => {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [category, query]);

  return (
    <div className="bg-blueprint-grid min-h-[75vh] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
            ARCHIVE // HARDWARE, CAD, SIMULATION &amp; SOFTWARE
          </div>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Projects &amp; Builds
          </h1>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Complete open-source engineering builds with Fusion 360 / FreeCAD mechanical files,
            ESP-IDF / C++ firmware, CAE validation, and live MuJoCo WebAssembly simulators.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  category === cat
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by stack, MCU, solver..."
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 pr-3 pl-9 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="surface-card mt-10 rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
            No projects match that filter. Try clearing the search query.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
