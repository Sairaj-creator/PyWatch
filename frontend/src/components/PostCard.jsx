import React from 'react';
import { Calendar, Tag, ExternalLink, ShieldAlert } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';

export default function PostCard({ post }) {
  const isSecurity = post.category === 'SECURITY';
  
  let formattedDate = 'Unknown date';
  if (post.published_date) {
    try {
      formattedDate = formatDistanceToNow(parseISO(post.published_date), { addSuffix: true });
    } catch (e) {
      formattedDate = post.published_date;
    }
  }

  return (
    <article className={`relative p-6 rounded-xl border bg-slate-800/40 backdrop-blur-sm transition-all hover:bg-slate-800 group ${
      isSecurity ? 'border-red-500/50 shadow-[inset_4px_0_0_0_rgba(239,68,68,1)]' : 'border-slate-700/80 hover:border-sky-500/50'
    }`}>
      
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        
        {/* Main Content */}
        <div className="flex-1 space-y-3">
          <div className="flex items-center space-x-3">
            <span className={`px-2.5 py-0.5 rounded text-xs font-bold tracking-wider ${
              isSecurity ? 'bg-red-500/20 text-red-400' : 
              post.category === 'RELEASE' ? 'bg-emerald-500/20 text-emerald-400' : 
              'bg-slate-700 text-slate-300'
            }`}>
              {post.category}
            </span>
            <span className="flex items-center text-xs text-slate-400">
              <Calendar className="w-3.5 h-3.5 mr-1" />
              {formattedDate}
            </span>
          </div>
          
          <h2 className="text-xl font-bold text-slate-100 leading-snug group-hover:text-sky-400 transition-colors">
            <a href={post.url} target="_blank" rel="noreferrer" className="focus:outline-none">
              {post.title}
              <span className="absolute inset-0" aria-hidden="true" />
            </a>
          </h2>
          
          <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          {/* Tags (Versions & CVEs) */}
          {(post.versions?.length > 0 || post.cves?.length > 0) && (
            <div className="flex flex-wrap gap-2 pt-2">
              {post.versions?.map(v => (
                <span key={`v-${v}`} className="inline-flex items-center px-2 py-1 rounded bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-300">
                  <Tag className="w-3 h-3 mr-1" />
                  v{v}
                </span>
              ))}
              {post.cves?.map(cve => (
                <span key={cve} className="inline-flex items-center px-2 py-1 rounded bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-300">
                  <ShieldAlert className="w-3 h-3 mr-1" />
                  {cve}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* External Link Icon (Desktop) */}
        <div className="hidden sm:block">
          <div className="p-2 rounded-full bg-slate-700/50 text-slate-400 group-hover:bg-sky-500/20 group-hover:text-sky-400 transition-colors">
            <ExternalLink className="w-4 h-4" />
          </div>
        </div>
      </div>
    </article>
  );
}
