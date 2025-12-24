import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Add a response interceptor to handle token refresh (optional for now)
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        // Handle 401 errors (unauthorized)
        if (error.response && error.response.status === 401) {
            // Clear storage and redirect to login if needed
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            // window.location.href = '/login'; // Simple redirect
        }
        return Promise.reject(error);
    }
);

export default api;
