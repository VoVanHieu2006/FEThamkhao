import axios from 'axios';

const API_URL = 'http://localhost:5119/api';

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true, // ← QUAN TRỌNG: Gửi cookie
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor để log request
api.interceptors.request.use(
    config => {
        console.log('Request:', config.method?.toUpperCase(), config.url);
        console.log('Data:', config.data);
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

// Interceptor để log response
api.interceptors.response.use(
    response => {
        console.log('Response:', response.status, response.data);
        return response;
    },
    error => {
        console.error('Error:', error.response?.status, error.response?.data);
        return Promise.reject(error);
    }
);

export default api;