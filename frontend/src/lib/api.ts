import axios from 'axios';

// Connect to the FastAPI backend (which should be running on localhost:8000 by default in development)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
