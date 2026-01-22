import { api } from './client.ts';
import type { ServiceResult } from './assistant.ts';

// Types based on Blazor models (aligned with JSON snake_case response)
export interface User {
    id: number; // Blazor uses int for ID
    email: string;
    full_name: string; // JSON: full_name
    role: string;
}

export interface LoginResponse {
    access_token: string; // JSON: access_token
    refresh_token: string; // JSON: refresh_token
    expires_in: number;
    user: User;
    active_connection_id?: string; // JSON: active_connection_id
    db_type?: string; // JSON: db_type
}

export interface LoginRequest {
    email: string;
    password: string;
    rememberMe: boolean;
}

export const authService = {
    async login(request: LoginRequest): Promise<ServiceResult<LoginResponse>> {
        try {
            // Login no necesita token, el interceptor lo ignora si no hay
            const response = await api.post<ServiceResult<LoginResponse>>('/users/login', request);
            return response.data;
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Error al iniciar sesión',
                errorCode: error.response?.data?.errorCode || 'LOGIN_ERROR'
            };
        }
    },

    async logout(refreshToken: string): Promise<void> {
        try {
            await api.post('/users/logout', { refresh_token: refreshToken });
        } catch (error) {
            console.error('Logout failed', error);
        }
    }
};
