import React from 'react';
import { Calendar, Tag, ExternalLink, ShieldAlert } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';

const CATEGORY_STYLES = {
  SECURITY: { rule: 'border-l-security', badge: 'bg-security/10 text-security border-security/30' },
  RELEASE: { rule: 'border-l-release', badge: 'bg-release/10 text-release border-release/30' },
  GENERAL: { rule: 'border-l-rule', badge: 'text-ink-muted border-rule' },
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
      className={`card-enter relative p-6 rounded-lg border border-rule border-l-4 ${style.rule} bg-surface hover:border-accent/40 transition-colors group`}
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        {/* Main Content */}
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <span className={`px-2.5 py-0.5 rounded border font-mono text-[11px] font-semibold tracking-wider ${style.badge}`}>
              {post.category}
            </span>
            <span className="flex items-center font-mono text-xs text-ink-muted">
              <Calendar className="w-3.5 h-3.5 mr-1" />
              {formattedDate}
            </span>
          </div>

          <h2 className="font-display text-xl font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
            <a href={post.url} target="_blank" rel="noreferrer" className="focus:outline-none">
              {post.title}
              <span className="absolute inset-0" aria-hidden="true" />
            </a>
          </h2>

          <p className="text-sm text-ink-muted leading-relaxed max-w-3xl">{post.excerpt}</p>

          {/* Tags (Versions & CVEs) */}
          {(post.versions?.length > 0 || post.cves?.length > 0) && (
            <div className="flex flex-wrap gap-2 pt-2">
              {post.versions?.map((v) => (
                <span
                  key={`v-${v}`}
                  className="inline-flex items-center px-2 py-1 rounded border border-rule text-xs font-mono text-ink-muted"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  v{v}
                </span>
              ))}
              {post.cves?.map((cve) => (
                <span
                  key={cve}
                  className="inline-flex items-center px-2 py-1 rounded border border-security/30 bg-security/10 text-xs font-mono text-security"
                >
                  <ShieldAlert className="w-3 h-3 mr-1" />
                  {cve}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* External Link Icon (Desktop) */}
        <div className="hidden sm:block">
          <div className="p-2 rounded-full border border-rule text-ink-muted group-hover:border-accent group-hover:text-accent transition-colors">
            <ExternalLink className="w-4 h-4" />
          </div>
        </div>
      </div>
    </article>
  );
}
