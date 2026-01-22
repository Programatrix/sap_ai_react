import { useState, useRef, useEffect } from 'react';
import { Send, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

interface SearchBarProps {
    onSend: (message: string) => void;
    disabled?: boolean;
    isConnected?: boolean;
    placeholder?: string;
}

export const SearchBar = ({ onSend, disabled = false, isConnected = true, placeholder }: SearchBarProps) => {
    const [text, setText] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [text]);

    const handleSubmit = () => {
        const content = text.trim();
        if (!content || disabled || !isConnected) return;

        onSend(content);
        setText('');
        // Reset height
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    const isDisabled = disabled || !isConnected;

    return (
        <div className="flex flex-col gap-2 w-full px-2 sm:px-4">
            <div className="flex items-end gap-2 w-full">
                <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder || (isConnected ? "Escribe un mensaje..." : "Sesión desconectada")}
                    disabled={isDisabled}
                    rows={1}
                    className={clsx(
                        "flex-1 min-w-0 max-h-[200px] rounded-2xl px-4 py-3 text-base",
                        "resize-none shadow-sm transition focus:outline-none focus:ring-2",
                        "scrollbar-hide", // Custom class or utility needed for hiding scrollbar if desired
                        isConnected
                            ? "bg-white border border-slate-300 text-slate-800 placeholder-slate-400 focus:ring-blue-500 focus:border-blue-500"
                            : "bg-red-50 border border-red-300 text-red-800 placeholder-red-400 focus:ring-red-400"
                    )}
                />

                <button
                    onClick={handleSubmit}
                    disabled={isDisabled || !text.trim()}
                    className={clsx(
                        "flex items-center justify-center w-12 h-12 flex-shrink-0", // Fixed size circle
                        "rounded-full transition shadow-sm",
                        isDisabled || !text.trim()
                            ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                    )}
                >
                    <Send size={20} className={!text.trim() ? "ml-0" : "ml-0.5" /* Visual centering tweak */} />
                </button>
            </div>

            {/* Offline Warning */}
            {!isConnected && (
                <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    <AlertCircle size={20} className="flex-shrink-0" />
                    <span>
                        La sesión se ha perdido. <strong>Cierra sesión</strong> y vuelve a conectarte.
                    </span>
                </div>
            )}
        </div>
    );
};
