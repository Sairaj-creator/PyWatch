import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Header from './components/Header';
import StatsStrip from './components/StatsStrip';
import FilterBar from './components/FilterBar';
import PostCard from './components/PostCard';
import { EmptyState, ErrorState, SkeletonCard } from './components/States';
import { fetchStats, fetchPosts } from './api';
import { Loader2 } from 'lucide-react';

const PAGE_SIZE = 20;

export default function App() {
  const [stats, setStats] = useState(null);
  
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  // Filters & State
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [offset, setOffset] = useState(0);

  const abortControllerRef = useRef(null);
  const debounceTimeoutRef = useRef(null);

  const loadStats = async () => {
    try {
      const data = await fetchStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const loadPosts = async (reset = false) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      if (reset) {
        setLoading(true);
        setError(null);
      } else {
        setLoadingMore(true);
      }

      const currentOffset = reset ? 0 : offset;
      
      const data = await fetchPosts({
        category: category || undefined,
        search: search || undefined,
        sort,
        limit: PAGE_SIZE,
        offset: currentOffset
      }, controller.signal);

      if (reset) {
        setPosts(data);
        setOffset(PAGE_SIZE);
      } else {
        setPosts(prev => [...prev, ...data]);
        setOffset(prev => prev + PAGE_SIZE);
      }

      setHasMore(data.length === PAGE_SIZE);
      setError(null);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Initial load of stats
  useEffect(() => {
    loadStats();
  }, []);

  // Effect for fetching posts when filters change (debounced for search)
  useEffect(() => {
    if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
    
    debounceTimeoutRef.current = setTimeout(() => {
      loadPosts(true);
    }, 300);

    return () => clearTimeout(debounceTimeoutRef.current);
  }, [category, search, sort]);

  const handleLoadMore = () => {
    loadPosts(false);
  };

  return (
    <div className="min-h-screen bg-paper selection:bg-blue-500/20 text-ink antialiased">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <Header 
          lastScraped={stats?.last_scraped} 
          onScrapeComplete={() => {
            loadStats();
            loadPosts(true);
          }} 
        />
        
        <StatsStrip stats={stats} />
        
        <FilterBar 
          category={category} setCategory={setCategory}
          search={search} setSearch={setSearch}
          sort={sort} setSort={setSort}
        />

        <main className="space-y-4">
          {error && !posts.length ? (
            <ErrorState error={error} onRetry={() => loadPosts(true)} />
          ) : loading ? (
            // Loading Skeletons
            [...Array(3)].map((_, i) => <SkeletonCard key={i} />)
          ) : posts.length === 0 ? (
            <EmptyState />
          ) : (
            // Post Feed
            <div className="space-y-4">
              {posts.map((post, i) => (
                <PostCard key={post.id} post={post} index={i} />
              ))}

              {hasMore && (
                <div className="pt-6 pb-12 flex justify-center">
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-rule bg-surface hover:bg-surface-subtle text-ink font-semibold text-sm rounded-xl shadow-xs hover:shadow-sm hover:border-slate-300 dark:hover:border-slate-600 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {loadingMore ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                        <span>Loading more advisories…</span>
                      </>
                    ) : (
                      <span>Load More Advisories</span>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
        
      </div>
    </div>
  );
}
