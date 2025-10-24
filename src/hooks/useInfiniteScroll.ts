import { useState, useEffect, useCallback, useRef } from 'react';

interface UseInfiniteScrollReturn {
  isLoading: boolean;
  isError: boolean;
  error: string | null;
  hasNextPage: boolean;
  loadMore: () => void;
}

interface FetchResponse<T> {
  data: {
    data: T[];
    hasNext: boolean;
  };
}

export const useInfiniteScroll = <T,>(
  fetchFunction: (page: number) => Promise<FetchResponse<T>>,
  initialPage: number = 1
): UseInfiniteScrollReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [page, setPage] = useState(initialPage);
  const initialPageRef = useRef(initialPage);

  const loadMore = useCallback(() => {
    if (isLoading || isError || !hasNextPage) return;

    setIsLoading(true);
    setIsError(false);
    setError(null);

    fetchFunction(page)
      .then((response) => {
        // Assuming the response has a data property with items and a hasNextPage property
        const { data, hasNext } = response.data;
        
        if (!hasNext) {
          setHasNextPage(false);
        } else {
          setPage(prev => prev + 1);
        }
      })
      .catch((err) => {
        setIsError(true);
        setError(err.response?.data?.message || err.message || 'Failed to load more data');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [fetchFunction, page, isLoading, isError, hasNextPage]);

  // Reset pagination when fetch function changes
  useEffect(() => {
    setPage(initialPageRef.current);
    setHasNextPage(true);
    setIsError(false);
    setError(null);
  }, [fetchFunction]); // Only depend on fetchFunction, not initialPage

  return {
    isLoading,
    isError,
    error,
    hasNextPage,
    loadMore,
  };
};