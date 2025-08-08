import React from 'react';
import { type Message } from '../types';
import { CheckIcon, DoubleCheckIcon } from './icons';

interface MessageBubbleProps {
  message: Message;
  isOutgoing: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOutgoing }) => {
  const bubbleAlignment = isOutgoing ? 'justify-end' : 'justify-start';
  const bubbleStyles = isOutgoing
    ? 'bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-secondary-500)] text-white rounded-t-2xl rounded-bl-2xl'
    : 'bg-white text-gray-700 rounded-t-2xl rounded-br-2xl';
    
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const StatusIcon = () => {
    if (!isOutgoing || !message.status) return null;
    
    const iconColor = isOutgoing ? 'text-white/80' : 'text-gray-500';
    const readIconColor = isOutgoing ? 'text-cyan-300' : 'text-blue-500';

    if (message.status === 'read') {
        return <DoubleCheckIcon className={`w-4 h-4 ${readIconColor}`} />;
    }
    // Using DoubleCheck for delivered as well for a cleaner look
    if (message.status === 'delivered') {
        return <DoubleCheckIcon className={`w-4 h-4 ${iconColor}`} />;
    }
    if (message.status === 'sent') {
        return <CheckIcon className={`w-4 h-4 ${iconColor}`} />;
    }
    return null;
  };

  return (
    <div className={`flex ${bubbleAlignment}`}>
      <div
        className={`max-w-xs md:max-w-md px-4 py-2 shadow-md ${bubbleStyles} flex flex-col`}
      >
        <p className="text-base break-words pb-2">{message.text}</p>
        <div className="flex items-center justify-end space-x-1 self-end -mr-1 -mb-1">
            <span className={`text-xs ${isOutgoing ? 'text-white/70' : 'text-gray-400'}`}>{time}</span>
            <StatusIcon />
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;