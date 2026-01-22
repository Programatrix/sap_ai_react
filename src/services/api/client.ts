
import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';

// URL base
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL}/api/v1`
    : '/api/v1';

// Instancia principal
export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Flag para evitar loops infinitos de refresh
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

// Interceptor de Request: Adjuntar Token
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor de Response: Manejo de 401
api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // Si es 401 y no hemos reintentado aún
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // Si ya estamos refrescando, encolar
                return new Promise(function (resolve, reject) {
                    failedQueue.push({ resolve, reject });
                }).then(token => {
                    originalRequest.headers.Authorization = 'Bearer ' + token;
                    return api(originalRequest);
                }).catch(err => {
                    return Promise.reject(err);
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            const refreshToken = localStorage.getItem('refreshToken');

            if (!refreshToken) {
                // No hay refresh token, logout forzado
                processQueue(new Error("No refresh token"), null);
                localStorage.clear();
                window.location.href = '/login'; // O usar evento
                return Promise.reject(error);
            }

            try {
                // Llamada directa con axios limpio para evitar interceptors
                const response = await axios.post(`${API_BASE_URL}/users/refresh`, {
                    refresh_token: refreshToken
                });

                if (response.data && response.data.access_token) {
                    const { access_token, refresh_token } = response.data;

                    localStorage.setItem('accessToken', access_token);
                    localStorage.setItem('refreshToken', refresh_token);

                    api.defaults.headers.common['Authorization'] = 'Bearer ' + access_token;

                    processQueue(null, access_token);
                    isRefreshing = false;

                    return api(originalRequest);
                }
            } catch (refreshError) {
                processQueue(refreshError, null);
                isRefreshing = false;
                localStorage.clear();
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);
