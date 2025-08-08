import React, { useState, useEffect } from 'react';
import { type Chat, type Message } from '../types';
import { MutedIcon, CheckIcon, DoubleCheckIcon } from './icons';

interface ChatListItemProps {
  chat: Chat;
  onSelect: () => void;
  currentUserId: string;
}

const ChatListItem: React.FC<ChatListItemProps> = ({ chat, onSelect, currentUserId }) => {
  const [animate, setAnimate] = useState(false);
  const lastMessage = chat.messages[chat.messages.length - 1];

  const formatTimestamp = (timestamp: number) => {
    const messageDate = new Date(timestamp);
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfYesterday = new Date(startOfToday);
    startOfYesterday.setDate(startOfYesterday.getDate() - 1);

    if (messageDate >= startOfToday) {
        return messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    if (messageDate >= startOfYesterday) {
        return 'Yesterday';
    }
    return messageDate.toLocaleDateString([], { month: '2-digit', day: '2-digit', year: 'numeric' });
  };
  
  const messagePreview = lastMessage
    ? lastMessage.senderId === currentUserId
      ? `You: ${lastMessage.text}`
      : lastMessage.text
    : 'No messages yet';
    
  const timestamp = lastMessage ? formatTimestamp(lastMessage.timestamp) : '';

  useEffect(() => {
    if (chat.unreadCount > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 500); // Animation duration
      return () => clearTimeout(timer);
    }
  }, [chat.unreadCount]);

  const StatusIcon = () => {
    if (!lastMessage || lastMessage.senderId !== currentUserId || !lastMessage.status) return null;
    
    if (lastMessage.status === 'read') {
        return <DoubleCheckIcon className="w-5 h-5 text-blue-500" />;
    }
    if (lastMessage.status === 'sent' || lastMessage.status === 'delivered') {
        return <DoubleCheckIcon className="w-5 h-5 text-gray-400" />;
    }
    return null;
  };

  return (
    <div
      onClick={onSelect}
      className="flex items-center p-4 space-x-4 hover:bg-[var(--color-primary-100)]/50 rounded-2xl cursor-pointer transition-colors duration-200"
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && onSelect()}
      aria-label={`Chat with ${chat.user.name}`}
    >
      <div className="relative">
        <img src={chat.user.avatarUrl} alt={chat.user.name} className="w-14 h-14 rounded-full" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <p className="font-semibold text-[var(--color-text-primary)] truncate">{chat.user.name}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">{timestamp}</p>
        </div>
        <div className="flex justify-between items-start mt-1">
          <div className="flex items-center min-w-0">
             {lastMessage?.senderId === currentUserId && <div className="mr-1.5 flex-shrink-0"><StatusIcon/></div>}
             <p className="text-sm text-[var(--color-text-secondary)] truncate">
                {messagePreview.replace('You: ', '')}
             </p>
          </div>
          <div className="flex items-center space-x-2 ml-2 flex-shrink-0">
             {chat.isMuted && <MutedIcon className="w-4 h-4 text-gray-400" />}
             {chat.unreadCount > 0 && (
                <span className={`flex-shrink-0 w-5 h-5 bg-[var(--color-primary-500)] text-white text-xs font-bold flex items-center justify-center rounded-full ${animate ? 'animate-pulse' : ''}`} aria-label={`${chat.unreadCount} unread messages`}>
                  {chat.unreadCount}
                </span>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatListItem;