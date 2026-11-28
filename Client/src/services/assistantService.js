import api from './api';

export const assistantService = {
  async sendChatMessage({ message, language = 'en', conversationHistory = [] }) {
    const response = await api.post('/assistant/chat', {
      message,
      language,
      conversationHistory,
    });
    return response.data?.reply || response.data?.message || response.data;
  },

  async getSurvivalCard() {
    const response = await api.get('/survival-card');
    return response.data;
  },

  async checkFairFare(payload) {
    const response = await api.post('/fare-check', payload);
    return response.data;
  },
};
