import { useEffect, useState, useRef } from 'react';
import { useChat } from '../../hooks/useChat.ts';
import { assistantService } from '../../services/api/assistant.ts';
import { Bot, AlertCircle } from 'lucide-react';
import { SearchBar } from './SearchBar.tsx';
import { ChatMessage } from './ChatMessage.tsx';
import { QuickInputs } from './QuickInputs.tsx';
import { QuickReplies } from './QuickReplies.tsx';

interface ChatWindowProps {
    initialChatId?: string;
}

export const ChatWindow = ({ initialChatId }: ChatWindowProps = {}) => {
    const { messages, isProcessing, sendMessage } = useChat();
    const [chatId, setChatId] = useState<string | null>(initialChatId || null);
    const [initError, setInitError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Filter valid messages for display
    const displayMessages = messages.filter(m => m.role !== 'system');

    // Initial scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Initialize Chat
    useEffect(() => {
        const init = async () => {
            if (chatId) return;

            try {
                const result = await assistantService.iniciarChat();
                if (result.success && result.data) {
                    setChatId(result.data.chatId);
                } else {
                    setInitError(result.message || 'Error al iniciar chat');
                }
            } catch (e) {
                setInitError('Error de conexión');
            }
        };
        init();
    }, [chatId]);

    const handleSend = (text: string) => {
        if (!chatId) return;
        sendMessage(text, chatId);
    };

    return (
        <div className="flex flex-col h-full bg-slate-50">

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                {displayMessages.length === 0 && !initError && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
                        <Bot size={64} className="mb-4" />
                        <p className="text-lg font-medium">¿En qué puedo ayudarte hoy?</p>
                        <div className="w-full max-w-md mt-6 opacity-100">
                            <QuickInputs onSend={handleSend} />
                        </div>
                    </div>
                )}

                {displayMessages.map((msg) => (
                    <ChatMessage
                        key={msg.id}
                        message={msg}
                        onRate={(positive) => console.log(`Rated ${msg.id}: ${positive}`)}
                        onReplyClick={handleSend}
                    />
                ))}

                {/* Quick Replies for the last message if available */}
                {displayMessages.length > 0 && displayMessages[displayMessages.length - 1].role === 'assistant' && (
                    <QuickReplies
                        replies={displayMessages[displayMessages.length - 1].quickReplies || []}
                        onReply={handleSend}
                    />
                )}

                {initError && (
                    <div className="flex justify-center my-4">
                        <div className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm">
                            <AlertCircle size={16} /> {initError}
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="flex-none p-4 bg-white border-t border-slate-200">
                <div className="max-w-4xl mx-auto">
                    <SearchBar
                        onSend={handleSend}
                        disabled={isProcessing}
                        isConnected={!!chatId && !initError}
                    />
                    <div className="text-center mt-2">
                        <p className="text-xs text-slate-400">
                            Velmind AI puede cometer errores. Verifica la información importante.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

