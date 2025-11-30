import { useState, useEffect } from 'react';
import { fetchMovies } from '../utils/api';

export const useMovies = (searchTerm, page = 1) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    if (!searchTerm) return;

    setLoading(true);
    setError(null);

    const searchTimeout = setTimeout(async () => {
      try {
        const results = await fetchMovies(searchTerm, page);
        setMovies(prev => page === 1 ? results : [...prev, ...results]);
        setHasMore(results.length > 0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(searchTimeout);
  }, [searchTerm, page]);

  return { movies, loading, error, hasMore };
};