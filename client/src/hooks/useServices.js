import { useCallback, useEffect, useState } from 'react';
import { destinationService } from '../services/destinationService';

export function useServices(params = {}, { enabled = true } = {}) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const paramsKey = JSON.stringify(params);

  const fetchServices = useCallback(async () => {
    if (!enabled) return;
    setLoading(true);
    setError(null);
    try {
      const parsedParams = JSON.parse(paramsKey);
      const data = await destinationService.getServices(parsedParams);
      setServices(data);
    } catch (err) {
      setError(err);
      setServices([]);
    } finally {
      setLoading(false);
    }
  }, [enabled, paramsKey]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return {
    services,
    loading,
    error,
    refetch: fetchServices,
  };
}
