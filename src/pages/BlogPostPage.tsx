import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Info,
  List,
  Share2,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/posts';
import { PROJECTS } from '../data/projects';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const postIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : undefined;
  const [progress, setProgress] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Article not found</h1>
        <Link
          to="/blog"
          className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--accent-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to blog
        </Link>
      </div>
    );
  }

  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : undefined;
  const nextPost = postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : undefined;

  const relatedProject = post.relatedProjectSlug
    ? PROJECTS.find((p) => p.slug === post.relatedProjectSlug)
    : undefined;

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-16 right-0 left-0 z-30 h-0.5 bg-transparent">
        <div
          className="h-full bg-[var(--accent-primary)] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-10 xl:grid-cols-12">
            {/* Main Column */}
            <div className="xl:col-span-8">
              <div className="flex items-center justify-between gap-4">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  ALL ENGINEERING NOTES
                </Link>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-primary)]"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--accent-emerald)]" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3 w-3" />
                      Share
                    </>
                  )}
                </button>
              </div>

              <header className="mt-6 border-b border-[var(--border-hairline)] pb-8">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="rounded-md bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent-primary)]">
                    {post.category}
                  </span>
                  <span className="text-[var(--text-muted)]">{post.date}</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-muted)]">{post.readTime}</span>
                </div>

                <h1 className="mt-4 text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl">
                  {post.title}
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
                  {post.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-muted)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </header>

              {/* Sections */}
              <div className="mt-10 space-y-10">
                {post.sections.map((section, idx) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24">
                    <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {section.heading}
                    </h2>
                    <div className="mt-3 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                      {section.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    {section.table && (
                      <div className="surface-card mt-6 overflow-hidden rounded-xl">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead
                              className="border-b font-mono uppercase text-[var(--text-muted)]"
                              style={{
                                backgroundColor: 'var(--bg-elevated)',
                                borderColor: 'var(--border-hairline)',
                              }}
                            >
                              <tr>
                                {section.table.headers.map((h) => (
                                  <th key={h} className="px-4 py-2.5 font-semibold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border-hairline)]">
                              {section.table.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-4 py-2.5 ${
                                        cIdx === 0
                                          ? 'font-mono font-semibold text-[var(--accent-primary)]'
                                          : 'text-[var(--text-secondary)]'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {section.callout && (
                      <div
                        className="mt-6 rounded-xl border p-4"
                        style={{
                          backgroundColor: 'var(--accent-primary-soft)',
                          borderColor: 'color-mix(in srgb, var(--accent-primary) 35%, transparent)',
                        }}
                      >
                        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                          <Info className="h-4 w-4" />
                          <span>{section.callout.title}</span>
                        </div>
                        <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                          {section.callout.body}
                        </p>
                      </div>
                    )}

                    {section.code && (
                      <div
                        className="mt-6 overflow-hidden rounded-xl border"
                        style={{
                          backgroundColor: 'var(--bg-code)',
                          borderColor: 'var(--border-strong)',
                        }}
                      >
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-slate-400">
                          <span className="font-mono">
                            {section.code.filename || section.code.language}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(`code-${idx}`, section.code!.snippet)}
                            className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] text-slate-300 hover:bg-white/10"
                          >
                            {copiedKey === `code-${idx}` ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-400" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                          <code>{section.code.snippet}</code>
                        </pre>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Related Project Card */}
              {relatedProject && (
                <div className="surface-card mt-14 flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                      <Cpu className="h-3.5 w-3.5" />
                      <span>FEATURED BUILD IN THIS ARTICLE</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
                      {relatedProject.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {relatedProject.subtitle}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Link
                      to={`/projects/${relatedProject.slug}`}
                      className="rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-slate-950"
                    >
                      View Build Specs
                    </Link>
                    {relatedProject.liveSimUrl && (
                      <a
                        href={relatedProject.liveSimUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                      >
                        Live Sim
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Prev / Next Article */}
              <nav
                className="mt-10 grid gap-4 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2"
                aria-label="Article navigation"
              >
                {prevPost ? (
                  <Link
                    to={`/blog/${prevPost.slug}`}
                    className="surface-card group rounded-2xl p-4 transition hover:border-[var(--accent-primary)]"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      <ArrowLeft className="h-3 w-3" />
                      PREVIOUS NOTE
                    </div>
                    <div className="mt-1 line-clamp-2 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                      {prevPost.title}
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextPost && (
                  <Link
                    to={`/blog/${nextPost.slug}`}
                    className="surface-card group rounded-2xl p-4 text-right transition hover:border-[var(--accent-primary)]"
                  >
                    <div className="flex items-center justify-end gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      NEXT NOTE
                      <ArrowRight className="h-3 w-3" />
                    </div>
                    <div className="mt-1 line-clamp-2 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                      {nextPost.title}
                    </div>
                  </Link>
                )}
              </nav>
            </div>

            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden xl:col-span-4 xl:block">
              <div className="sticky top-24 space-y-5">
                <div className="surface-card rounded-2xl p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <List className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    <span>On This Page</span>
                  </div>
                  <ul className="mt-3 space-y-2 border-l border-[var(--border-hairline)] pl-3">
                    {post.sections.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${post.slug}-${s.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="block text-xs leading-snug text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                        >
                          {s.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {relatedProject && (
                  <div className="surface-card rounded-2xl p-5">
                    <div className="font-mono text-[11px] font-semibold text-[var(--accent-emerald)]">
                      SOURCE REPOSITORY
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      {relatedProject.title}
                    </div>
                    <a
                      href={relatedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-primary)] hover:underline"
                    >
                      Open on GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
};
