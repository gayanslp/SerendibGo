import { useCallback, useEffect, useState } from 'react';
import { destinationService } from '../services/destinationService';

export function useDestinationDetails(id) {
  const [destination, setDestination] = useState(null);
  const [accessibility, setAccessibility] = useState(null);
  const [nearbyServices, setNearbyServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [accessibilityError, setAccessibilityError] = useState(null);
  const [servicesError, setServicesError] = useState(null);

  const fetchAll = useCallback(async () => {
    if (!id) {
      setLoading(false);
      setError({ message: 'Invalid destination identifier.', status: 400 });
      return;
    }

    setLoading(true);
    setError(null);
    setAccessibilityError(null);
    setServicesError(null);

    try {
      const [destResult, accessResult, servicesResult] = await Promise.allSettled([
        destinationService.getDestinationById(id),
        destinationService.getDestinationAccessibility(id),
        destinationService.getServices({ destination_id: id }),
      ]);

      if (destResult.status === 'rejected') {
        setError(destResult.reason);
        setDestination(null);
        setAccessibility(null);
        setNearbyServices([]);
        return;
      }

      const destData = destResult.value;
      setDestination(destData);

      if (accessResult.status === 'fulfilled') {
        setAccessibility(accessResult.value);
      } else {
        setAccessibility(null);
        setAccessibilityError(accessResult.reason);
      }

      if (servicesResult.status === 'fulfilled') {
        const list = servicesResult.value || [];
        // If destination-specific query returned empty and district is known, try district-level services
        if (list.length === 0 && destData?.district) {
          try {
            const districtServices = await destinationService.getServices({
              district: destData.district,
            });
            setNearbyServices(districtServices);
          } catch {
            setNearbyServices([]);
          }
        } else {
          setNearbyServices(list);
        }
      } else {
        setNearbyServices([]);
        setServicesError(servicesResult.reason);
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return {
    destination,
    accessibility,
    nearbyServices,
    loading,
    error,
    accessibilityError,
    servicesError,
    refetch: fetchAll,
  };
}
