import React from 'react';
import { type Chat, type User } from '../types';
import ChatListItem from './ChatListItem';
import { SearchIcon, CogIcon, PlusIcon, PaletteIcon, TrashIcon } from './icons';

interface HomeScreenProps {
  chats: Chat[];
  onSelectChat: (chat: Chat) => void;
  currentUser: User;
  onShowAdmin: () => void;
  onShowThemeSettings: () => void;
  onDeleteAllChats: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ chats, onSelectChat, currentUser, onShowAdmin, onShowThemeSettings, onDeleteAllChats }) => {
  
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete all conversations permanently? This action cannot be undone.')) {
        onDeleteAllChats();
    }
  };
  
  return (
    <div className="flex flex-col h-full bg-[var(--color-bg-main)] transition-colors duration-500">
      <header className="p-6 pb-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-secondary-500)] tracking-wider">
            MY LOVE FOREVER
          </h1>
          <div className="flex items-center space-x-4">
            <button className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors">
              <SearchIcon className="w-6 h-6" />
            </button>
            <button onClick={onShowThemeSettings} className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors" aria-label="Appearance Settings">
              <PaletteIcon className="w-6 h-6" />
            </button>
            <button onClick={handleDelete} className="text-[var(--color-text-secondary)] hover:text-red-500 transition-colors" aria-label="Delete all chats">
                <TrashIcon className="w-6 h-6" />
            </button>
            {currentUser.isAdmin && (
                <button onClick={onShowAdmin} className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors" aria-label="Admin Settings">
                  <CogIcon className="w-6 h-6" />
                </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-2">
        <div className="flex flex-col">
          {chats.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} onSelect={() => onSelectChat(chat)} currentUserId={currentUser.id} />
          ))}
        </div>
      </main>
      
      <div className="absolute bottom-6 right-6">
        <button className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-secondary-500)] text-white flex items-center justify-center shadow-lg shadow-pink-300/80 hover:scale-105 transform transition-transform duration-300">
            <PlusIcon className="w-8 h-8"/>
        </button>
      </div>

    </div>
  );
};

export default HomeScreen;