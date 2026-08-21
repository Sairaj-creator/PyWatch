import React from 'react';
import { SearchX, AlertTriangle, RefreshCw } from 'lucide-react';

export function EmptyState({ message = 'Nothing matches these filters yet. Try a different category or clear the search.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-rule rounded-lg bg-surface/40">
      <div className="p-4 border border-rule rounded-full mb-4 text-ink-muted">
        <SearchX className="w-7 h-7" />
      </div>
      <h3 className="font-display text-lg font-medium text-ink mb-1">No matches</h3>
      <p className="text-sm text-ink-muted max-w-sm">{message}</p>
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-security/30 rounded-lg bg-security/5">
      <AlertTriangle className="w-9 h-9 text-security mb-3" />
      <h3 className="font-display text-lg font-medium text-ink mb-2">Couldn't load posts</h3>
      <p className="text-sm text-ink-muted mb-6 max-w-md">
        {error || 'The scraper API didn’t respond.'} Check that the backend is running and try again.
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 border border-ink text-ink rounded-lg transition-colors hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try again</span>
        </button>
      )}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="animate-pulse p-6 rounded-lg border border-rule border-l-4 border-l-rule bg-surface" aria-hidden="true">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-20 h-5 rounded border border-rule bg-rule/40" />
        <div className="w-24 h-4 rounded bg-rule/40" />
      </div>
      <div className="w-3/4 h-6 bg-rule/50 rounded mb-3" />
      <div className="w-full h-4 bg-rule/30 rounded mb-2" />
      <div className="w-5/6 h-4 bg-rule/30 rounded mb-4" />
      <div className="flex gap-2">
        <div className="w-16 h-6 rounded border border-rule bg-rule/30" />
        <div className="w-24 h-6 rounded border border-rule bg-rule/30" />
      </div>
    </div>
  );
}
