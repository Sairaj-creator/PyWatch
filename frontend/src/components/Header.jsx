import React, { useEffect, useState } from 'react';
import { Radar, RefreshCw } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { triggerScrape } from '../api';

export default function Header({ lastScraped, onScrapeComplete }) {
  const [isScraping, setIsScraping] = useState(false);
  const [error, setError] = useState(null);
  const [justSettled, setJustSettled] = useState(false);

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
      <div className="flex items-center gap-3">
        <div className="p-2 border border-rule rounded-lg text-accent">
          <Radar className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">PyWatch</h1>
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">Python Blog Radar</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">Last scanned</p>
          <p className={`font-mono text-sm text-ink px-1 -mx-1 ${justSettled ? 'timestamp-settle' : ''}`}>
            {formattedTime}
          </p>
        </div>

        <button
          onClick={handleScrape}
          disabled={isScraping}
          className="flex items-center gap-2 px-4 py-2 border border-ink text-ink font-medium rounded-lg transition-colors hover:bg-ink hover:text-paper disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <RefreshCw className={`w-4 h-4 ${isScraping ? 'animate-spin' : ''}`} />
          <span>{isScraping ? 'Scanning…' : 'Refresh'}</span>
        </button>
      </div>

      {isScraping && (
        <div className="absolute left-0 right-0 -bottom-px h-0.5 overflow-hidden" aria-hidden="true">
          <div className="h-full w-1/4 bg-accent scan-sweep" />
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="absolute top-full mt-2 right-0 max-w-sm border border-security/40 bg-security/10 text-security px-4 py-2 rounded-lg text-sm"
        >
          Couldn't start a scan — {error}
        </div>
      )}
    </header>
  );
}
