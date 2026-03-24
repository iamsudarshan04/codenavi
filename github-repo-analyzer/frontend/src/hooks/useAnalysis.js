import { useState, useCallback } from 'react';
import { postAnalyze } from '../lib/api';

const CACHE_KEY = 'analysis_cache_v1';
const MAX_CACHE = 5;

function loadCache() {
  try {
    return JSON.parse(sessionStorage.getItem(CACHE_KEY)) || { order: [], map: {} };
  } catch (e) {
    return { order: [], map: {} };
  }
}

function saveCache(cache) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (e) {
    // ignore storage errors
  }
}

function getFromCache(url) {
  const cache = loadCache();
  return cache.map[url] || null;
}

function setCache(url, data) {
  const cache = loadCache();
  // remove if exists
  cache.order = cache.order.filter((k) => k !== url);
  cache.order.push(url);
  cache.map[url] = data;
  // evict oldest
  while (cache.order.length > MAX_CACHE) {
    const oldest = cache.order.shift();
    delete cache.map[oldest];
  }
  saveCache(cache);
}

export default function useAnalysis() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyze = useCallback(async (repoUrl) => {
    setError(null);
    setLoading(true);

    const cached = getFromCache(repoUrl);
    if (cached) {
      setData(cached);
      setLoading(false);
      return cached;
    }

    try {
      const result = await postAnalyze(repoUrl);
      setCache(repoUrl, result);
      setData(result);
      setLoading(false);
      return result;
    } catch (err) {
      setError(err);
      setLoading(false);
      throw err;
    }
  }, []);

  return { data, loading, error, analyze };
}
