import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token only if it exists, but login route does not require it
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');

  // Only add token if it's present AND the request is NOT login
  if (token && !config.url?.includes('/auth/login')) {
    if (config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return config;
});

export default client;
