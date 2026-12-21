import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Cpu, ExternalLink, Search, SunMoon, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { BLOG_POSTS } from '../data/posts';
import { useTheme } from './ThemeContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteEntry {
  id: string;
  group: 'Projects' | 'Engineering Blog' | 'Live Sims' | 'Actions';
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
  external?: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const entries: PaletteEntry[] = useMemo(() => {
    const projectItems: PaletteEntry[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projects',
      title: p.title,
      subtitle: p.subtitle,
      keywords: `${p.title} ${p.category} ${p.tags.join(' ')}`,
      action: () => {
        navigate(`/projects/${p.slug}`);
        onClose();
      },
    }));

    const simItems: PaletteEntry[] = PROJECTS.filter((p) => p.liveSimUrl).map((p) => ({
      id: `sim-${p.slug}`,
      group: 'Live Sims',
      title: `${p.title} — MuJoCo WASM`,
      subtitle: p.liveSimUrl!,
      keywords: `simulation mujoco wasm ${p.title}`,
      external: true,
      action: () => {
        window.open(p.liveSimUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const postItems: PaletteEntry[] = BLOG_POSTS.map((b) => ({
      id: `post-${b.slug}`,
      group: 'Engineering Blog',
      title: b.title,
      subtitle: `${b.category} · ${b.readTime}`,
      keywords: `${b.title} ${b.category} ${b.tags.join(' ')}`,
      action: () => {
        navigate(`/blog/${b.slug}`);
        onClose();
      },
    }));

    const actionItems: PaletteEntry[] = [
      {
        id: 'action-theme',
        group: 'Actions',
        title: 'Toggle Dark / Light Theme',
        subtitle: 'Switch between Dark Telemetry Lab & Light Journal',
        keywords: 'theme dark light appearance toggle',
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'action-about',
        group: 'Actions',
        title: 'About & Contact',
        subtitle: 'Hardware stack, tools, and direct contact links',
        keywords: 'about contact email github linkedin',
        action: () => {
          navigate('/about');
          onClose();
        },
      },
    ];

    return [...projectItems, ...postItems, ...simItems, ...actionItems];
  }, [navigate, onClose, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.subtitle.toLowerCase().includes(q) ||
        e.keywords.toLowerCase().includes(q)
    );
  }, [entries, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, article, MuJoCo sim, or action..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            aria-label="Close palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No matching builds or notes found for “{query}”.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--accent-primary)]">
                    {item.group === 'Projects' && <Cpu className="h-4 w-4" />}
                    {item.group === 'Engineering Blog' && <BookOpen className="h-4 w-4" />}
                    {item.group === 'Live Sims' && <ExternalLink className="h-4 w-4 text-emerald-400" />}
                    {item.group === 'Actions' && <SunMoon className="h-4 w-4 text-amber-400" />}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                      {item.title}
                    </div>
                    <div className="truncate font-mono text-xs text-[var(--text-muted)]">
                      {item.group} · {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="ml-3 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
