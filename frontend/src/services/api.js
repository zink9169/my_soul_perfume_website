import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    // Get token from localStorage or Auth0 context
    const token = localStorage.getItem('auth0_access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('auth0_access_token');
      // Redirect to login or refresh token
    }
    return Promise.reject(error);
  }
);

// Helper function to set token (called from Auth0 context)
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('auth0_access_token', token);
  } else {
    localStorage.removeItem('auth0_access_token');
  }
};

// API methods
export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
};

export default api; 