import React, { useState, useEffect, useRef } from 'react';
import { type Chat, type Message, type User, type ChatBackground } from '../types';
import MessageBubble from './MessageBubble';
import { BackIcon, SendIcon, MoreIcon } from './icons';
import ChatSettingsPanel from './ChatSettingsPanel';
import FloatingHearts from './FloatingHearts';

interface ChatScreenProps {
  chat: Chat;
  onBack: () => void;
  currentUser: User;
  onSendMessage: (chatId: string, message: Message) => void;
  onToggleMute: (chatId: string) => void;
  onClearChat: (chatId: string) => void;
  onMarkAsRead: (chatId: string) => void;
  chatBackground: ChatBackground;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ chat, onBack, currentUser, onSendMessage, onToggleMute, onClearChat, onMarkAsRead, chatBackground }) => {
  const [newMessage, setNewMessage] = useState('');
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    onMarkAsRead(chat.id);
    scrollToBottom('auto');
  }, [chat.id, onMarkAsRead]);
  
  useEffect(() => {
    scrollToBottom();
  }, [chat.messages.length]);
  
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const msg: Message = {
      id: `m-${Date.now()}`,
      text: newMessage,
      senderId: currentUser.id,
      timestamp: Date.now(),
      status: 'sent',
    };
    
    onSendMessage(chat.id, msg);
    setNewMessage('');
  };
  
  const renderMessagesWithDates = () => {
    const elements: React.ReactNode[] = [];
    let lastDate: string | null = null;
    const today = new Date().toLocaleDateString();
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString();

    chat.messages.forEach((msg) => {
      const messageDate = new Date(msg.timestamp);
      const messageDateString = messageDate.toLocaleDateString();
      let displayDate = '';

      if (messageDateString === today) {
        displayDate = 'Today';
      } else if (messageDateString === yesterday) {
        displayDate = 'Yesterday';
      } else {
        displayDate = messageDate.toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });
      }
      
      if (displayDate !== lastDate) {
        elements.push(
          <div key={`date-${displayDate}`} className="text-center my-3">
            <span className="bg-[var(--color-primary-100)] text-[var(--color-text-secondary)] text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
              {displayDate}
            </span>
          </div>
        );
        lastDate = displayDate;
      }

      elements.push(
        <MessageBubble key={msg.id} message={msg} isOutgoing={msg.senderId === currentUser.id} />
      );
    });
    return elements;
  };

  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
      <header className="flex items-center p-4 border-b border-[var(--color-primary-100)] shadow-sm bg-[var(--color-primary-50)]/50 backdrop-blur-lg z-10 transition-colors duration-500">
        <button onClick={onBack} className="p-2 -ml-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors rounded-full">
          <BackIcon className="w-6 h-6" />
        </button>
        <img src={chat.user.avatarUrl} alt={chat.user.name} className="w-10 h-10 rounded-full ml-2" />
        <h2 className="ml-3 font-semibold text-lg text-[var(--color-text-primary)] flex-1 truncate">{chat.user.name}</h2>
        <button onClick={() => setSettingsOpen(true)} className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors rounded-full">
            <MoreIcon className="w-6 h-6" />
        </button>
      </header>

      <main className="relative flex-1 overflow-y-auto p-4 space-y-2 bg-[var(--color-bg-main)] transition-colors duration-500">
        {chatBackground === 'hearts' && <FloatingHearts />}
        {renderMessagesWithDates()}
         <div ref={messagesEndRef} />
      </main>

      <footer className="p-4 bg-white border-t border-[var(--color-primary-100)] z-10">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 w-full px-4 py-3 bg-[var(--color-bg-input)] rounded-full text-[var(--color-text-primary)] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)] transition-all duration-300"
            aria-label="Type a message"
          />
          <button
            type="submit"
            className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-secondary-500)] text-white flex items-center justify-center shadow-md shadow-pink-200/80 hover:scale-105 transform transition-transform"
            aria-label="Send message"
          >
            <SendIcon className="w-6 h-6" />
          </button>
        </form>
      </footer>
      
      {isSettingsOpen && (
         <ChatSettingsPanel 
            chat={chat}
            onClose={() => setSettingsOpen(false)}
            onToggleMute={() => onToggleMute(chat.id)}
            onClearChat={() => {
                if(window.confirm('Are you sure you want to delete all messages in this chat? This action cannot be undone.')) {
                    onClearChat(chat.id);
                }
            }}
         />
      )}
    </div>
  );
};

export default ChatScreen;