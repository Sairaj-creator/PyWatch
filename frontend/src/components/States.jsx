import React from 'react';
import { Ghost, AlertTriangle, RefreshCw } from 'lucide-react';

export function EmptyState({ message = "No posts found matching your criteria." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-slate-700 rounded-xl bg-slate-800/20">
      <div className="p-4 bg-slate-800 rounded-full mb-4">
        <Ghost className="w-8 h-8 text-slate-500" />
      </div>
      <h3 className="text-lg font-medium text-slate-200 mb-1">Nothing to see here</h3>
      <p className="text-sm text-slate-400 max-w-sm">{message}</p>
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-red-500/20 rounded-xl bg-red-500/5">
      <AlertTriangle className="w-10 h-10 text-red-400 mb-3" />
      <h3 className="text-lg font-medium text-slate-200 mb-2">Something went wrong</h3>
      <p className="text-sm text-slate-400 mb-6 max-w-md">{error}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg transition-colors shadow-sm"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="p-6 rounded-xl border border-slate-700/50 bg-slate-800/20 animate-pulse">
      <div className="flex space-x-3 mb-4">
        <div className="w-20 h-5 bg-slate-700/50 rounded"></div>
        <div className="w-24 h-5 bg-slate-700/50 rounded"></div>
      </div>
      <div className="w-3/4 h-7 bg-slate-700/50 rounded mb-3"></div>
      <div className="w-full h-4 bg-slate-700/30 rounded mb-2"></div>
      <div className="w-5/6 h-4 bg-slate-700/30 rounded mb-4"></div>
      <div className="flex space-x-2">
        <div className="w-16 h-6 bg-slate-700/40 rounded"></div>
        <div className="w-16 h-6 bg-slate-700/40 rounded"></div>
      </div>
    </div>
  );
}
