import { useCallback, useEffect, useState } from 'react';
import { destinationService } from '../services/destinationService';

export function useDestinations(params = {}, { enabled = true } = {}) {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const paramsKey = JSON.stringify(params);

  const fetchDestinations = useCallback(async () => {
    if (!enabled) return;
    setLoading(true);
    setError(null);
    try {
      const parsedParams = JSON.parse(paramsKey);
      const data = await destinationService.getDestinations(parsedParams);
      setDestinations(data);
    } catch (err) {
      setError(err);
      setDestinations([]);
    } finally {
      setLoading(false);
    }
  }, [enabled, paramsKey]);

  useEffect(() => {
    fetchDestinations();
  }, [fetchDestinations]);

  return {
    destinations,
    loading,
    error,
    refetch: fetchDestinations,
  };
}
