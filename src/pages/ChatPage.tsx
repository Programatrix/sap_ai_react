import { useParams } from 'react-router-dom';
import { ChatWindow } from '../components/Chat/ChatWindow.tsx';

export const ChatPage = () => {
    // Extract chatId from URL: /chat/:chatId
    const { chatId } = useParams<{ chatId: string }>();

    return (
        <div className="h-full w-full">
            <ChatWindow key={chatId} initialChatId={chatId} />
        </div>
    );
};
