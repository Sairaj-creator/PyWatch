import React, { useState } from 'react';
import { Activity, RefreshCw } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { triggerScrape } from '../api';

export default function Header({ lastScraped, onScrapeComplete }) {
  const [isScraping, setIsScraping] = useState(false);
  const [error, setError] = useState(null);

  const handleScrape = async () => {
    setIsScraping(true);
    setError(null);
    try {
      await triggerScrape();
      // Wait a moment before refreshing stats to give the backend time
      setTimeout(() => {
        onScrapeComplete();
        setIsScraping(false);
      }, 3000);
    } catch (err) {
      setError(err.message);
      setIsScraping(false);
    }
  };

  let formattedTime = 'Never';
  if (lastScraped) {
    try {
      formattedTime = formatDistanceToNow(parseISO(lastScraped), { addSuffix: true });
    } catch (e) {
      formattedTime = 'Unknown';
    }
  }

  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-6 border-b border-slate-600">
      <div className="flex items-center space-x-3 mb-4 sm:mb-0">
        <div className="p-2 bg-slate-800 border border-slate-600 rounded-lg shadow-sm">
          <Activity className="w-6 h-6 text-sky-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-50">PyWatch</h1>
          <p className="text-sm text-slate-400">Python Blog Radar</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="text-xs text-slate-400 font-mono">LAST SCRAPED</p>
          <p className="text-sm text-slate-300 font-medium">{formattedTime}</p>
        </div>
        
        <button
          onClick={handleScrape}
          disabled={isScraping}
          className="flex items-center space-x-2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-900 font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-sky-500/20"
        >
          <RefreshCw className={`w-4 h-4 ${isScraping ? 'animate-spin' : ''}`} />
          <span>{isScraping ? 'Scraping...' : 'Refresh'}</span>
        </button>
      </div>
      
      {error && (
        <div className="absolute top-4 right-4 bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-2 rounded-lg text-sm shadow-lg backdrop-blur-sm">
          {error}
        </div>
      )}
    </header>
  );
}
