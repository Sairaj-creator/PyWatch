import React from 'react';
import { SearchX, AlertTriangle, RefreshCw } from 'lucide-react';

export function EmptyState({ message = 'Nothing matches these filters yet. Try a different category or clear the search.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-rule rounded-xl bg-surface/50 shadow-2xs">
      <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-surface-subtle border border-rule mb-4 text-ink-muted shadow-2xs">
        <SearchX className="w-7 h-7" />
      </div>
      <h3 className="text-base font-bold text-ink mb-1.5">No matching advisories found</h3>
      <p className="text-sm text-ink-muted max-w-sm">{message}</p>
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-red-200 dark:border-red-900/50 rounded-xl bg-red-50/50 dark:bg-red-950/20 shadow-xs">
      <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 mb-4">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h3 className="text-base font-bold text-ink mb-1.5">Unable to load Python advisories</h3>
      <p className="text-sm text-ink-muted mb-6 max-w-md">
        {error || 'The backend API service is currently unavailable.'} Please ensure the backend server is running and try again.
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 shadow-sm transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retry Connection</span>
        </button>
      )}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="animate-pulse p-6 rounded-xl border border-rule bg-surface shadow-xs" aria-hidden="true">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-20 h-5 rounded-md bg-rule" />
        <div className="w-24 h-4 rounded-md bg-rule/70" />
      </div>
      <div className="w-3/4 h-6 bg-rule rounded-md mb-3" />
      <div className="w-full h-4 bg-rule/60 rounded-md mb-2" />
      <div className="w-5/6 h-4 bg-rule/60 rounded-md mb-4" />
      <div className="flex gap-2">
        <div className="w-16 h-6 rounded-md bg-rule/50" />
        <div className="w-24 h-6 rounded-md bg-rule/50" />
      </div>
    </div>
  );
}
