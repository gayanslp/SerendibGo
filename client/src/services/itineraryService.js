import api from './api';

export const itineraryService = {
  async generateItinerary(payload) {
    const response = await api.post('/itineraries/generate', payload);
    return response.data?.itinerary || response.data?.data || response.data;
  },

  async getItineraryById(id) {
    const response = await api.get(`/itineraries/${id}`);
    return response.data?.itinerary || response.data?.data || response.data;
  },
};
