import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { SITE_CONFIG } from '../data/site';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/simulations', label: 'Live Sims' },
  { to: '/about', label: 'About' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPalette }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 84%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight"
          onClick={() => setMobileOpen(false)}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg border transition-transform group-hover:scale-105"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path
                d="M14 20H28C34.6274 20 40 25.3726 40 32C40 38.6274 34.6274 44 28 44H14V20Z"
                stroke="var(--accent-primary)"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <circle cx="49" cy="20" r="5" fill="var(--accent-amber)" />
              <path
                d="M49 31V45"
                stroke="var(--text-primary)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)]">
              {SITE_CONFIG.brand}
            </span>
            <span className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
              {SITE_CONFIG.fullName}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-[var(--accent-primary)] sm:flex"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-muted)',
            }}
            aria-label="Open quick command palette"
          >
            <Command className="h-3.5 w-3.5" />
            <span>Search</span>
            <kbd className="rounded border border-[var(--border-hairline)] px-1 py-0.5 text-[10px]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent-primary)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light Journal Mode' : 'Dark Telemetry Mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border md:hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-3 md:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="mt-1 flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] px-3 py-2 text-left font-mono text-xs text-[var(--text-muted)]"
            >
              <Command className="h-3.5 w-3.5" />
              Quick Search (Ctrl+K)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
