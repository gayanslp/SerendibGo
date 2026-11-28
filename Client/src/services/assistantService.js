import api from './api';

export const assistantService = {
  async sendChatMessage({ message, language = 'en', conversationHistory = [] }) {
    const response = await api.post('/assistant/chat', {
      message,
      language,
      conversationHistory,
    });
    return response.data?.data || response.data;
  },
};
