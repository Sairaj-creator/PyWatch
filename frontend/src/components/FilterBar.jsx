import React from 'react';
import { Search, Filter } from 'lucide-react';

export default function FilterBar({ category, setCategory, search, setSearch, sort, setSort }) {
  const categories = [
    { id: '', label: 'All Posts' },
    { id: 'SECURITY', label: 'Security' },
    { id: 'RELEASE', label: 'Releases' },
    { id: 'GENERAL', label: 'General' }
  ];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 mb-6 border-b border-slate-700/50">
      
      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
        {categories.map(c => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
              category === c.id 
                ? 'bg-sky-500 text-slate-900 shadow-sm shadow-sky-500/20' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-600'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="flex items-center space-x-3 w-full md:w-auto">
        {/* Search */}
        <div className="relative w-full md:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts..."
            className="block w-full pl-10 pr-3 py-2 border border-slate-600 rounded-lg bg-slate-800/80 text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all sm:text-sm"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-4 w-4 text-slate-400" />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="block w-full pl-9 pr-8 py-2 border border-slate-600 rounded-lg bg-slate-800/80 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all sm:text-sm appearance-none cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>
      
    </div>
  );
}
