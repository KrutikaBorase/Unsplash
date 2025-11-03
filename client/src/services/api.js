import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authAPI = {
  getCurrentUser: () => api.get('/auth/current-user'),
  logout: () => api.get('/auth/logout'),
};

// Search API
export const searchAPI = {
  getTopSearches: () => api.get('/api/top-searches'),
  search: (term, page = 1, perPage = 20) => 
    api.post('/api/search', { term, page, perPage }),
  getHistory: (page = 1, limit = 50) => 
    api.get('/api/history', { params: { page, limit } }),
};

export default api;
