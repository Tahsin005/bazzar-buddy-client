import { useEffect, useState } from 'react';
import { apiFetch } from './api';

/**
 * Fetch a DRF-paginated list endpoint with cancellation and stale-response protection.
 * `buildPath(page)` must return the API path (including query string).
 */
export const usePaginatedList = (buildPath, deps, pageSize, { auth = true } = {}) => {
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setIsLoading(true);
    setError('');

    apiFetch(buildPath(page), { auth, signal: controller.signal })
      .then((data) => {
        if (!active) return;
        const results = Array.isArray(data) ? data : (data.results ?? []);
        setItems(results);
        setTotalCount(Array.isArray(data) ? results.length : (data.count ?? results.length));
        setHasNext(Boolean(data.next));
        setHasPrevious(Boolean(data.previous));
      })
      .catch((err) => {
        if (err?.name === 'AbortError' || !active) return;
        setItems([]);
        setTotalCount(0);
        setHasNext(false);
        setHasPrevious(false);
        setError(err?.message || 'Failed to load data.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, page, auth]);

  return {
    page,
    setPage,
    items,
    totalCount,
    hasNext,
    hasPrevious,
    totalPages: Math.max(1, Math.ceil(totalCount / pageSize)),
    isLoading,
    error,
  };
};
