import { useState, useCallback } from 'react';
import { postAnalyze } from '../lib/api';

export default function useCompare() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const compare = useCallback(async (repoA, repoB) => {
    setLoading(true);
    setError(null);

    const p1 = postAnalyze(repoA);
    const p2 = postAnalyze(repoB);

    const results = await Promise.allSettled([p1, p2]);
    const out = { repo1: null, repo2: null, errors: [] };

    if (results[0].status === 'fulfilled') out.repo1 = results[0].value;
    else out.errors.push({ repo: repoA, error: results[0].reason });

    if (results[1].status === 'fulfilled') out.repo2 = results[1].value;
    else out.errors.push({ repo: repoB, error: results[1].reason });

    setData(out);
    setLoading(false);
    if (out.errors.length) setError(out.errors);
    return out;
  }, []);

  return { data, loading, error, compare };
}
