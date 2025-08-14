import axios from 'axios';

// Create axios instance with base URL
const instance = axios.create({
    baseURL: 'http://localhost:5000',
    timeout: 5000
});

// Add a request interceptor to add auth token and handle content type
instance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        
        // Add auth token if it exists
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Don't set Content-Type for FormData (let browser set it with boundary)
        if (!(config.data instanceof FormData)) {
            config.headers['Content-Type'] = 'application/json';
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default instance; 