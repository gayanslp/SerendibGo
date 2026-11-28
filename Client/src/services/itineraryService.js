import api from './api';

function derivePrimaryAccessibilityNeed(requirements = {}) {
  if (requirements.wheelchairAccess) return 'wheelchair-friendly';
  if (requirements.seniorFriendly || requirements.gentlePace) return 'senior-friendly';
  if (
    requirements.accessibleToilets ||
    requirements.rampsOrElevators ||
    requirements.accessibleParking
  ) {
    return 'wheelchair-friendly';
  }
  return 'all';
}

function extractItineraryData(data) {
  if (!data) return null;
  // If data wraps an itinerary in data.data as an object (and not an array)
  if (data.data && typeof data.data === 'object' && !Array.isArray(data.data)) {
    return data.data;
  }
  // If data.itinerary is an object (and not an array), unwrap it
  if (data.itinerary && typeof data.itinerary === 'object' && !Array.isArray(data.itinerary)) {
    return data.itinerary;
  }
  // Otherwise data is the full response object
  return data;
}

export const itineraryService = {
  async generateItinerary(payload) {
    try {
      const response = await api.post('/itineraries/generate', payload);
      return extractItineraryData(response.data);
    } catch (error) {
      // Support Express backend mounted at POST /api/plan when /api/itineraries/generate is not yet registered
      if (error?.status === 404) {
        const planPayload = {
          origin: payload.startingLocation,
          destination: payload.preferredDestination || '',
          budgetLKR: Number(payload.budgetLkr),
          days: Number(payload.durationDays),
          travellers: Number(payload.travellers),
          interests: payload.interests || [],
          transportMode: payload.transportMode || 'Private Car / Van',
          accessibilityNeed: derivePrimaryAccessibilityNeed(
            payload.accessibilityRequirements
          ),
          accessibilityRequirements: payload.accessibilityRequirements,
          language: payload.preferredLanguage || 'en',
        };
        const fallbackResponse = await api.post('/plan', planPayload);
        return extractItineraryData(fallbackResponse.data);
      }
      throw error;
    }
  },

  async getItineraryById(id) {
    const response = await api.get(`/itineraries/${encodeURIComponent(id)}`);
    return extractItineraryData(response.data);
  },
};
