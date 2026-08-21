const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function fetchStats() {
  const res = await fetch(`${API_BASE}/api/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}

export async function fetchPosts(params = {}, signal) {
  const searchParams = new URLSearchParams();
  
  if (params.category) searchParams.set('category', params.category);
  if (params.search) searchParams.set('search', params.search);
  if (params.sort) searchParams.set('sort', params.sort);
  if (params.limit) searchParams.set('limit', params.limit);
  if (params.offset !== undefined) searchParams.set('offset', params.offset);

  const url = `${API_BASE}/api/posts?${searchParams.toString()}`;
  
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}

export async function triggerScrape() {
  const res = await fetch(`${API_BASE}/api/scrape`, { method: 'POST' });
  if (!res.ok) {
    if (res.status === 429) {
      throw new Error('Scrape already triggered recently. Please wait a few minutes.');
    }
    throw new Error('Failed to trigger scrape');
  }
  return res.json();
}
