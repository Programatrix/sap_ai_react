import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy, ThumbsUp, ThumbsDown, Check, Database, ChevronDown, ChevronUp } from 'lucide-react';
import type { ChatMessage as IChatMessage } from '../../hooks/useChat';
import { ResultChart } from './ResultChart.tsx';
import { ResultGrid } from './ResultGrid.tsx';
import { ResultCardList } from './ResultCardList.tsx';
import clsx from 'clsx';

interface ChatMessageProps {
    message: IChatMessage;
    onRate?: (positive: boolean) => void;
    onReplyClick?: (reply: string) => void;
}

export const ChatMessage = ({ message, onRate, onReplyClick }: ChatMessageProps) => {
    const isUser = message.role === 'user';
    const [copied, setCopied] = useState(false);
    const [showSql, setShowSql] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(message.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const hasData = message.metadata?.data && message.metadata.data.length > 0;
    const viewType = message.metadata?.viewType || 'text';
    const hasSql = !!message.metadata?.sql;

    return (
        <div className={clsx("flex flex-col mb-6", isUser ? "items-end" : "items-start")}>
            <div className={clsx(
                "group relative max-w-[95%] md:max-w-[85%] px-5 py-4 text-[0.95rem] leading-relaxed shadow-sm transition-all duration-200",
                isUser
                    ? "rounded-2xl rounded-br-sm bg-gradient-to-br from-blue-600 to-blue-500 text-white shadow-blue-100"
                    : "rounded-2xl rounded-bl-sm bg-white border border-slate-100 text-slate-800 shadow-slate-200"
            )}>
                {/* Content */}
                <div className="markdown-body pr-4">
                    {/* Render simplistic loading or markdown */}
                    {message.isLoading ? (
                        <div className="flex items-center gap-2 text-slate-400">
                            <span className="animate-pulse">●</span>
                            <span className="animate-pulse delay-75">●</span>
                            <span className="animate-pulse delay-150">●</span>
                        </div>
                    ) : (
                        <>
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    code({ node, inline, className, children, ...props }: any) {
                                        const match = /language-(\w+)/.exec(className || '')
                                        return !inline && match ? (
                                            <div className="rounded-md bg-slate-900 p-3 my-2 font-mono text-xs overflow-x-auto text-slate-100">
                                                <code className={className} {...props}>
                                                    {children}
                                                </code>
                                            </div>
                                        ) : (
                                            <code className="bg-slate-100 rounded px-1 py-0.5 font-mono text-xs text-pink-600" {...props}>
                                                {children}
                                            </code>
                                        )
                                    },
                                    table: ({ node, ...props }) => <div className="overflow-x-auto my-2 rounded-lg border border-slate-200"><table className="min-w-full text-sm" {...props} /></div>,
                                    th: ({ node, ...props }) => <th className="bg-slate-50 px-3 py-2 text-left font-semibold text-slate-700 border-b border-slate-200" {...props} />,
                                    td: ({ node, ...props }) => <td className="px-3 py-2 border-b border-slate-100 text-slate-600" {...props} />,
                                    a: ({ node, ...props }) => <a className="text-blue-600 underline underline-offset-2 hover:text-blue-800" {...props} />,
                                    ul: ({ node, ...props }) => <ul className="list-disc pl-4 space-y-1 my-2" {...props} />,
                                    ol: ({ node, ...props }) => <ol className="list-decimal pl-4 space-y-1 my-2" {...props} />
                                }}
                            >
                                {message.content}
                            </ReactMarkdown>

                            {/* Rich Components */}
                            {hasData && (
                                <div className="mt-4">
                                    {/* Default to Grid if type is grid or null, Chart if chart */}
                                    {viewType === 'chart' ? (
                                        <ResultChart
                                            data={message.metadata.data}
                                            initialType="bar"
                                            title="Análisis de Datos"
                                        />
                                    ) : (viewType === 'cards' || viewType === 'kpi') ? (
                                        <ResultCardList
                                            data={message.metadata.data}
                                            displayMode={viewType === 'kpi' ? 'kpi' : 'cards'}
                                        />
                                    ) : (viewType === 'grid' || viewType === 'table') ? (
                                        <ResultGrid
                                            data={message.metadata.data}
                                        />
                                    ) : null}
                                </div>
                            )}

                            {/* SQL Toggle */}
                            {hasSql && (
                                <div className="mt-3 border-t border-slate-100 pt-2">
                                    <button
                                        onClick={() => setShowSql(!showSql)}
                                        className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-600 transition"
                                    >
                                        <Database size={14} />
                                        {showSql ? 'Ocultar SQL' : 'Ver SQL Generado'}
                                        {showSql ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                    </button>

                                    {showSql && (
                                        <div className="mt-2 p-3 bg-slate-50 rounded-lg border border-slate-200 overflow-x-auto">
                                            <pre className="text-xs font-mono text-slate-600 whitespace-pre-wrap">
                                                {message.metadata.sql}
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Actions (Hover) */}
                {!isUser && !message.isLoading && (
                    <div className="flex justify-end gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button onClick={handleCopy} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition" title="Copiar">
                            {copied ? <Check size={14} /> : <Copy size={14} />}
                        </button>
                        {onRate && (
                            <>
                                <button onClick={() => onRate(true)} className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-md transition" title="Útil">
                                    <ThumbsUp size={14} />
                                </button>
                                <button onClick={() => onRate(false)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition" title="No útil">
                                    <ThumbsDown size={14} />
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* Quick Replies */}
            {!isUser && message.metadata?.quickReplies && (
                <div className="mt-2 ml-4 flex flex-wrap gap-2">
                    {message.metadata.quickReplies.map((reply: string, i: number) => (
                        <button
                            key={i}
                            onClick={() => onReplyClick?.(reply)}
                            className="px-3 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-xs font-medium text-blue-700 hover:bg-blue-100 hover:border-blue-200 transition-colors"
                        >
                            {reply}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
