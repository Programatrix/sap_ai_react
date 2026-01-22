
// ============================================================
// 🔹 TIPOS Y MODELOS
// ============================================================

export interface ServiceResult<T> {
    success: boolean;
    message?: string;
    data?: T;
    errorCode?: string;
}

export interface ProgressError {
    code?: string;
    message?: string;
    retryable?: boolean;
}

export interface MessageResponse {
    request_id: string;
    tipo: string; // 'consulta', 'result', 'sql_query', etc
    view: string; // 'grid', 'chart', 'text'
    mensaje: string;
    sql?: string;
    data: Record<string, any>[];
    meta?: any;
    error?: any;
}

export interface ProgressEvent {
    requestId: string;
    phase?: string;
    status: 'running' | 'completed' | 'failed';
    message?: string;
    result?: MessageResponse; // Payload final estructurado
    result_type?: string;
    error?: ProgressError;
    percentage?: number;
}


export interface InitChatResponse {
    chatId: string;
    welcomeMessage: string;
}

// ============================================================
// 🔹 CONFIGURACIÓN AXIOS
// ============================================================

import { pythonApi } from './pythonClient.ts';

const handleError = (error: any): ServiceResult<any> => {
    const msg = error.response?.data?.message || error.message || 'Error desconocido';
    const code = error.response?.data?.errorCode || 'CLIENT_ERROR';
    return { success: false, message: msg, errorCode: code };
};


// ============================================================
// 🔹 SERVICIO ASSISTANT
// ============================================================

export const assistantService = {

    // 🔹 INICIALIZAR CHAT
    async iniciarChat(greeting?: string): Promise<ServiceResult<InitChatResponse>> {
        try {
            const response = await pythonApi.post<ServiceResult<InitChatResponse>>('/assistant/chats/init', {
                greeting,
                connection_id: "default", // Contexto aún hardcodeado, pendiente de parametrizar
                db_type: "HANA",
            });
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    },

    // 🔹 OBTENER CHAT ACTIVO
    async getActiveChat(): Promise<ServiceResult<InitChatResponse>> {
        try {
            const response = await pythonApi.get<ServiceResult<InitChatResponse>>('/assistant/chats/active');
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    },

    // 🔹 ENVIAR MENSAJE
    async enviarMensaje(mensaje: string, chatId: string): Promise<ServiceResult<string>> {
        try {
            const response = await pythonApi.post('/assistant/messages', {
                mensaje,
                chat_id: chatId,
                connection_id: "default",
                db_type: "HANA"
            });

            const data = response.data;
            if (data?.data?.request_id) {
                return { success: true, data: data.data.request_id };
            }
            return { success: false, message: 'Respuesta inválida', errorCode: 'INVALID_RESPONSE' };

        } catch (error) {
            return handleError(error);
        }
    },

    // 🔹 CONSULTAR ESTADO DE PROGRESO
    async getProgressStatus(requestId: string): Promise<ServiceResult<ProgressEvent>> {
        try {
            const response = await pythonApi.get<ServiceResult<ProgressEvent>>(`/progress/status/${requestId}`);
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    }

};
