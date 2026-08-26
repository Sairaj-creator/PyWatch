import React from 'react';
import { Calendar, Tag, ExternalLink, ShieldAlert } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';

const CATEGORY_STYLES = {
  SECURITY: {
    rule: 'border-l-4 border-l-red-500',
    badge: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/60',
  },
  RELEASE: {
    rule: 'border-l-4 border-l-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60',
  },
  GENERAL: {
    rule: 'border-l-4 border-l-blue-500',
    badge: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60',
  },
};

export default function PostCard({ post, index = 0 }) {
  const style = CATEGORY_STYLES[post.category] || CATEGORY_STYLES.GENERAL;

  let formattedDate = 'unknown date';
  if (post.published_date) {
    try {
      formattedDate = formatDistanceToNow(parseISO(post.published_date), { addSuffix: true });
    } catch {
      formattedDate = post.published_date;
    }
  }

  return (
    <article
      className={`card-enter relative p-6 rounded-xl border border-rule ${style.rule} bg-surface shadow-xs hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 group`}
      style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        {/* Main Content */}
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <span className={`px-2.5 py-0.5 rounded-md border font-mono text-[11px] font-semibold tracking-wide ${style.badge}`}>
              {post.category}
            </span>
            <span className="flex items-center text-xs font-medium text-ink-muted">
              <Calendar className="w-3.5 h-3.5 mr-1.5 opacity-70" />
              {formattedDate}
            </span>
          </div>

          <h2 className="text-lg font-bold text-ink leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            <a href={post.url} target="_blank" rel="noreferrer" className="focus:outline-none">
              {post.title}
              <span className="absolute inset-0" aria-hidden="true" />
            </a>
          </h2>

          <p className="text-sm text-ink-muted leading-relaxed max-w-3xl line-clamp-3">{post.excerpt}</p>

          {/* Tags (Versions & CVEs) */}
          {(post.versions?.length > 0 || post.cves?.length > 0) && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {post.versions?.map((v) => (
                <span
                  key={`v-${v}`}
                  className="inline-flex items-center px-2.5 py-1 rounded-md border border-rule bg-surface-subtle text-xs font-mono font-medium text-ink-muted"
                >
                  <Tag className="w-3 h-3 mr-1 opacity-70" />
                  v{v}
                </span>
              ))}
              {post.cves?.map((cve) => (
                <span
                  key={cve}
                  className="inline-flex items-center px-2.5 py-1 rounded-md border border-red-200 bg-red-50 dark:bg-red-950/60 dark:border-red-900/60 text-xs font-mono font-semibold text-red-600 dark:text-red-400"
                >
                  <ShieldAlert className="w-3.5 h-3.5 mr-1" />
                  {cve}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Circular Action Button */}
        <div className="hidden sm:block self-start shrink-0">
          <div className="flex items-center justify-center w-9 h-9 rounded-full border border-rule bg-surface-subtle text-ink-muted group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:border-blue-500 dark:group-hover:bg-blue-600 transition-all duration-200 shadow-2xs">
            <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
          </div>
        </div>
      </div>
    </article>
  );
}
