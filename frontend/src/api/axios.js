import axios from 'axios';

const API = axios.create({
  baseURL: 'https://jam-backend-ic9n.onrender.com/api', // ✅ UPDATED URL
});

// This interceptor runs before EVERY request.
// It reads the token from localStorage and adds it to the Authorization header.
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;