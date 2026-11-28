import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export function normalizeApiError(error) {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return {
        message: 'Unable to reach the CeylonCompass server. Please ensure the backend service is running.',
        status: 0,
        isNetworkError: true,
      };
    }

    const serverMessage =
      error.response.data?.message ||
      error.response.data?.error ||
      `Request failed with status ${error.response.status}`;

    return {
      message: serverMessage,
      status: error.response.status,
      isNetworkError: false,
      details: error.response.data?.details || null,
    };
  }

  return {
    message: error?.message || 'An unexpected error occurred.',
    status: 0,
    isNetworkError: false,
  };
}

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error))
);

export default api;
