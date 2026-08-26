import React, { useEffect, useState } from 'react';
import { Radar, RefreshCw, Radio, AlertCircle, Sun, Moon } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { triggerScrape } from '../api';

export default function Header({ lastScraped, onScrapeComplete }) {
  const [isScraping, setIsScraping] = useState(false);
  const [error, setError] = useState(null);
  const [justSettled, setJustSettled] = useState(false);
  
  // White mode is default; user can toggle dark mode if desired
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('pywatch_theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('pywatch_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('pywatch_theme', 'light');
    }
  }, [darkMode]);

  const handleScrape = async () => {
    setIsScraping(true);
    setError(null);
    try {
      await triggerScrape();
      // Wait a moment before refreshing stats to give the backend time
      setTimeout(() => {
        onScrapeComplete();
        setIsScraping(false);
        setJustSettled(true);
        setTimeout(() => setJustSettled(false), 900);
      }, 3000);
    } catch (err) {
      setError(err.message);
      setIsScraping(false);
    }
  };

  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(null), 6000);
    return () => clearTimeout(t);
  }, [error]);

  let formattedTime = 'never';
  if (lastScraped) {
    try {
      formattedTime = formatDistanceToNow(parseISO(lastScraped), { addSuffix: true });
    } catch {
      formattedTime = 'unknown';
    }
  }

  return (
    <header className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-b border-rule">
      {/* Brand Identity */}
      <div className="flex items-center gap-3.5">
        <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-blue-600 dark:bg-blue-500 text-white shadow-sm shadow-blue-500/20">
          <Radar className={`w-6 h-6 ${isScraping ? 'animate-spin' : ''}`} />
          {/* Live pulsing dot indicator */}
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className={`beacon-pulse absolute inline-flex h-full w-full rounded-full ${isScraping ? 'bg-amber-400' : 'bg-emerald-400'} opacity-75`} />
            <span className={`relative inline-flex rounded-full h-3 w-3 ${isScraping ? 'bg-amber-500' : 'bg-emerald-500'}`} />
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-ink">PyWatch</h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-accent-subtle text-accent border border-accent/20">
              v2.0
            </span>
          </div>
          <p className="text-xs font-medium text-ink-muted">Python Security &amp; Release Radar</p>
        </div>
      </div>

      {/* Actions & Status */}
      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end flex-wrap">
        <div className="text-left sm:text-right mr-1">
          <div className="flex items-center sm:justify-end gap-1.5 text-xs text-ink-muted">
            <Radio className="w-3 h-3 text-emerald-500" />
            <span className="font-medium">Last Sync</span>
          </div>
          <p className={`font-mono text-sm font-semibold text-ink px-1 -mx-1 transition-all ${justSettled ? 'timestamp-settle' : ''}`}>
            {formattedTime}
          </p>
        </div>

        {/* Theme Toggle Button */}
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? 'Switch to White mode' : 'Switch to Dark mode'}
          className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-rule bg-surface hover:bg-surface-subtle text-ink-muted hover:text-ink shadow-2xs transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
        </button>

        {/* Primary Action Button */}
        <button
          type="button"
          onClick={handleScrape}
          disabled={isScraping}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 shadow-sm hover:shadow active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <RefreshCw className={`w-4 h-4 ${isScraping ? 'animate-spin' : ''}`} />
          <span>{isScraping ? 'Scanning…' : 'Scan Feed'}</span>
        </button>
      </div>

      {/* Active Scan Linear Progress Bar */}
      {isScraping && (
        <div className="absolute left-0 right-0 -bottom-px h-0.5 overflow-hidden bg-rule" aria-hidden="true">
          <div className="h-full w-1/3 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500 scan-sweep" />
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="absolute top-full mt-3 right-0 z-10 max-w-sm flex items-start gap-2 border border-security/30 bg-security-subtle text-security px-4 py-3 rounded-lg text-sm shadow-sm"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold text-xs uppercase tracking-wider">Sync Error</p>
            <p className="text-xs mt-0.5">{error}</p>
          </div>
        </div>
      )}
    </header>
  );
}
