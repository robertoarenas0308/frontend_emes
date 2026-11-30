import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_URL_API,
  withCredentials: true,
});

// 1. INTERCEPTOR DE PETICIONES (Request)
api.interceptors.request.use(
  (config) => {
    if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    } else if (!config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json';
    }
    config.headers.Accept = 'application/json';
    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
