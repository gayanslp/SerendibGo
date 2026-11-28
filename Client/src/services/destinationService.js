import api from './api';

/**
 * Extract an array payload cleanly from standard REST response shapes
 * without fabricating or mutating records.
 */
function extractCollection(payload, preferredKey) {
  if (Array.isArray(payload)) return payload;
  if (payload && Array.isArray(payload[preferredKey])) return payload[preferredKey];
  if (payload && Array.isArray(payload.data)) return payload.data;
  if (payload?.data && Array.isArray(payload.data[preferredKey])) {
    return payload.data[preferredKey];
  }
  return [];
}

function extractEntity(payload, preferredKey) {
  if (!payload) return null;
  if (payload[preferredKey]) return payload[preferredKey];
  if (payload.data && typeof payload.data === 'object' && !Array.isArray(payload.data)) {
    return payload.data[preferredKey] || payload.data;
  }
  return payload;
}

export const destinationService = {
  async getDestinations(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== undefined && value !== null)
    );
    const response = await api.get('/destinations', { params: cleanParams });
    return extractCollection(response.data, 'destinations');
  },

  async getDestinationById(id) {
    const response = await api.get(`/destinations/${id}`);
    return extractEntity(response.data, 'destination');
  },

  async getDestinationAccessibility(id) {
    const response = await api.get(`/destinations/${id}/accessibility`);
    return extractEntity(response.data, 'accessibility');
  },

  async getServices(params = {}) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== undefined && value !== null)
    );
    const response = await api.get('/services', { params: cleanParams });
    return extractCollection(response.data, 'services');
  },
};
