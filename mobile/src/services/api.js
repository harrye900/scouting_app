import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  registerPlayer: (userData) => api.post('/auth/register/player', userData),
  registerScout: (userData) => api.post('/auth/register/scout', userData),
};

export const playerAPI = {
  getAllPlayers: () => api.get('/players'),
  getPlayerById: (id) => api.get(`/players/${id}`),
  searchPlayers: (filters) => api.get('/players/search', { params: filters }),
  updatePlayer: (id, playerData) => api.put(`/players/${id}`, playerData),
};

export default api;