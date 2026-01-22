import { useState, useRef, useEffect, useCallback } from 'react';
import { assistantService, type ProgressEvent } from '../services/api/assistant.ts';
import { signalRService } from '../services/signalr.ts';

export interface ChatMessage {
    id: string; // generated locally or from backend
    role: 'user' | 'assistant' | 'system' | 'error';
    content: string; // text content
    isLoading?: boolean; // simplistic loading flag for the bubble
    metadata?: any; // for future expansion (charts, sql, etc)
    quickReplies?: string[];
}

export const useChat = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);

    // Map requestId (from backend) -> messageId (local)
    const activeRequests = useRef<Map<string, string>>(new Map());

    useEffect(() => {
        // Start SignalR connection
        signalRService.start();

        // Subscribe to progress events
        const cleanup = signalRService.onProgress((evt: ProgressEvent) => {
            handleProgress(evt);
        });

        return () => {
            cleanup();
        };
    }, []);

    const handleProgress = useCallback((evt: ProgressEvent) => {
        if (!evt || !evt.requestId) return;

        const msgId = activeRequests.current.get(evt.requestId);
        if (!msgId) return;

        // Update message based on event status
        if (evt.status === 'running') {
            updateMessageContent(msgId, evt.message || '🧠 Procesando...', true);
        } else if (evt.status === 'completed') {
            // Signal completion
            activeRequests.current.delete(evt.requestId);

            const resultPayload = evt.result;
            const finalContent = resultPayload?.mensaje || evt.message || 'Respuesta completada';

            setMessages((prev) =>
                prev.map((msg) =>
                    msg.id === msgId
                        ? {
                            ...msg,
                            content: finalContent,
                            isLoading: false,
                            metadata: resultPayload ? {
                                viewType: resultPayload.view,
                                data: resultPayload.data,
                                sql: resultPayload.sql,
                                type: resultPayload.tipo
                            } : undefined
                        }
                        : msg
                )
            );
            setIsProcessing(false);
        } else if (evt.status === 'failed') {
            activeRequests.current.delete(evt.requestId);
            const errorMsg = evt.error?.message || evt.message || "Error desconocido";
            updateMessageContent(msgId, `❌ Error: ${errorMsg}`, false);
            setIsProcessing(false);
        }
    }, []);

    const addMessage = (role: ChatMessage['role'], content: string) => {
        const newMsg: ChatMessage = {
            id: Date.now().toString() + Math.random().toString(), // Simple ID
            role,
            content,
        };
        setMessages((prev) => [...prev, newMsg]);
        return newMsg.id;
    };

    const updateMessageContent = (id: string, content: string, isLoading: boolean = false) => {
        setMessages((prev) =>
            prev.map((msg) =>
                msg.id === id ? { ...msg, content, isLoading } : msg
            )
        );
    };

    const sendMessage = async (text: string, chatId: string) => {
        if (!text.trim() || isProcessing) return;

        setIsProcessing(true);

        // 1. Add user message
        addMessage('user', text);

        // 2. Add placeholder assistant message
        const responseMsgId = addMessage('assistant', '🧠 Iniciando...');
        updateMessageContent(responseMsgId, '🧠 Iniciando...', true);

        try {
            // 3. Send to backend
            const result = await assistantService.enviarMensaje(text, chatId);

            if (!result.success || !result.data) {
                updateMessageContent(responseMsgId, result.message || 'Error al enviar mensaje', false);
                setIsProcessing(false);
                return;
            }

            const requestId = result.data;
            console.log('Message sent, tracking requestId:', requestId);

            // Map the request ID to the local message ID so SignalR can update it
            activeRequests.current.set(requestId, responseMsgId);

        } catch (error) {
            console.error(error);
            updateMessageContent(responseMsgId, 'Error interno', false);
            setIsProcessing(false);
        }
    };

    return {
        messages,
        isProcessing,
        sendMessage,
        setMessages // exposed for history loading
    };
};
