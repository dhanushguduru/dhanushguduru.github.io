import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, Star } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/posts';

const CATEGORIES: Array<'All' | BlogPost['category']> = [
  'All',
  'Control Theory',
  'CAD & DFM',
  'MuJoCo & CAE',
  'Software',
];

export const BlogPage: React.FC = () => {
  const [category, setCategory] = useState<'All' | BlogPost['category']>('All');
  const [query, setQuery] = useState('');

  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catMatch = category === 'All' || post.category === category;
      const qMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [category, query]);

  return (
    <div className="bg-blueprint-grid min-h-[75vh] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="font-mono text-xs font-semibold text-[var(--accent-amber)]">
          TECHNICAL JOURNAL // CONTROL, DFM &amp; SIMULATION
        </div>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Engineering Blog
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)]">
          Deep dives into real hardware builds, ESP-IDF C++ firmware, support-free 3D printing, and
          physics verification.
        </p>

        {/* Featured Essay Spotlight */}
        {category === 'All' && !query && featuredPost && (
          <Link
            to={`/blog/${featuredPost.slug}`}
            className="surface-card group mt-8 block rounded-2xl p-6 transition hover:border-[var(--accent-primary)] sm:p-7"
            style={{
              background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-elevated) 100%)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-amber)]">
                <Star className="h-3.5 w-3.5 fill-current" />
                FEATURED DEEP DIVE · {featuredPost.category.toUpperCase()}
              </span>
              <span className="text-[var(--text-muted)]">
                {featuredPost.date} · {featuredPost.readTime}
              </span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] sm:text-2xl">
              {featuredPost.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {featuredPost.subtitle}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
              <BookOpen className="h-3.5 w-3.5" />
              Read full breakdown
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        )}

        {/* Controls */}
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

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 pr-3 pl-9 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
            />
          </div>
        </div>

        {/* Articles List */}
        {posts.length === 0 ? (
          <div className="surface-card mt-8 rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
            No articles match “{query}”. Try clearing the search filter.
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="surface-card group block rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-semibold text-[var(--accent-primary)]">{post.category}</span>
                  <span className="text-[var(--text-muted)]">
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {post.subtitle}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
