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

export const itineraryService = {
  async generateItinerary(payload) {
    try {
      const response = await api.post('/itineraries/generate', payload);
      return response.data?.itinerary || response.data?.data || response.data;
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
        return fallbackResponse.data?.data || fallbackResponse.data;
      }
      throw error;
    }
  },

  async getItineraryById(id) {
    const response = await api.get(`/itineraries/${encodeURIComponent(id)}`);
    return response.data?.itinerary || response.data?.data || response.data;
  },
};
