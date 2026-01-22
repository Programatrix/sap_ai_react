
interface QuickRepliesProps {
    replies: string[];
    onReply: (text: string) => void;
}

export const QuickReplies = ({ replies, onReply }: QuickRepliesProps) => {
    if (!replies || replies.length === 0) return null;

    return (
        <div className="flex flex-wrap justify-center gap-2 mt-4 px-2 mb-4">
            {replies.map((reply, idx) => (
                <button
                    key={idx}
                    onClick={() => onReply(reply)}
                    className="px-4 py-1.5 bg-white border border-slate-200 border-b-2 hover:border-t-2 hover:border-b hover:bg-slate-50 rounded-xl text-sm text-slate-700 transition-all active:scale-95 shadow-sm"
                >
                    {reply}
                </button>
            ))}
        </div>
    );
};
