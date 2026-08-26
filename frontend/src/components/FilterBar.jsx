import React from 'react';
import { Search, ArrowUpDown } from 'lucide-react';

export default function FilterBar({ category, setCategory, search, setSearch, sort, setSort }) {
  const categories = [
    { id: '', label: 'All Posts' },
    { id: 'SECURITY', label: 'Security' },
    { id: 'RELEASE', label: 'Releases' },
    { id: 'GENERAL', label: 'General' },
  ];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 mb-6 border-b border-rule">
      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
        {categories.map((c) => {
          const isActive = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              aria-pressed={isActive}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white shadow-xs'
                  : 'bg-surface text-ink-muted border border-rule hover:border-slate-300 dark:hover:border-slate-600 hover:text-ink hover:bg-surface-subtle'
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-muted">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search titles & CVEs…"
            className="block w-full pl-10 pr-3.5 py-2 border border-rule rounded-lg bg-surface text-ink text-sm placeholder-ink-muted focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-2xs"
          />
        </div>

        {/* Sort Select */}
        <div className="relative shrink-0">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-muted">
            <ArrowUpDown className="h-4 w-4" />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="block w-full pl-9 pr-9 py-2 border border-rule rounded-lg bg-surface text-ink text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-2xs appearance-none cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-ink-muted">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
