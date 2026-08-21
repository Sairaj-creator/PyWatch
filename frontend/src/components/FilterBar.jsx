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
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            aria-pressed={category === c.id}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              category === c.id
                ? 'bg-accent text-paper'
                : 'border border-rule text-ink-muted hover:border-accent hover:text-accent'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
        {/* Search */}
        <div className="relative w-full md:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-ink-muted" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search titles…"
            className="block w-full pl-10 pr-3 py-2 border border-rule rounded-lg bg-surface text-ink placeholder-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors sm:text-sm"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="relative shrink-0">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <ArrowUpDown className="h-4 w-4 text-ink-muted" />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="block w-full pl-9 pr-8 py-2 border border-rule rounded-lg bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors sm:text-sm appearance-none cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>
    </div>
  );
}
