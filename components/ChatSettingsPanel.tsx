import React from 'react';
import { type Chat } from '../types';
import { CloseIcon, MutedIcon, TrashIcon } from './icons';

interface ChatSettingsPanelProps {
    chat: Chat;
    onClose: () => void;
    onToggleMute: () => void;
    onClearChat: () => void;
}

// Basic Toggle Switch Component
const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void; label: string }> = ({ checked, onChange, label }) => (
    <label htmlFor="toggle" className="flex items-center cursor-pointer">
        <div className="relative">
            <input id="toggle" type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
            <div className={`block w-14 h-8 rounded-full transition-colors ${checked ? 'bg-[var(--color-primary-500)]' : 'bg-gray-300'}`}></div>
            <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${checked ? 'transform translate-x-6' : ''}`}></div>
        </div>
    </label>
);


const ChatSettingsPanel: React.FC<ChatSettingsPanelProps> = ({ chat, onClose, onToggleMute, onClearChat }) => {
    return (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-20 flex justify-end" onClick={onClose}>
            <div className="w-full max-w-sm h-full bg-[var(--color-bg-main)] shadow-2xl flex flex-col transition-colors duration-500" onClick={(e) => e.stopPropagation()}>
                <header className="flex items-center justify-between p-4 border-b border-[var(--color-primary-100)]">
                    <h3 className="font-semibold text-lg text-[var(--color-text-primary)]">Conversation Info</h3>
                    <button onClick={onClose} className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors rounded-full" aria-label="Close settings">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>

                <div className="flex flex-col items-center p-6 border-b border-[var(--color-primary-100)]">
                    <img src={chat.user.avatarUrl} alt={chat.user.name} className="w-24 h-24 rounded-full shadow-lg shadow-pink-200/80" />
                    <h2 className="mt-4 text-2xl font-bold text-[var(--color-text-primary)]">{chat.user.name}</h2>
                    <p className="text-sm text-[var(--color-text-secondary)]">Offline</p>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                     <ul className="space-y-2">
                        <li>
                            <div className="w-full flex justify-between items-center p-3 rounded-lg hover:bg-[var(--color-primary-100)]/50 transition-colors">
                               <div className="flex items-center space-x-3">
                                   <div className="bg-[var(--color-primary-100)] p-2 rounded-full"><MutedIcon className="w-5 h-5 text-[var(--color-primary-500)]"/></div>
                                   <span className="font-medium text-[var(--color-text-primary)]">Mute Notifications</span>
                               </div>
                                <ToggleSwitch checked={!!chat.isMuted} onChange={onToggleMute} label="Mute Notifications"/>
                            </div>
                        </li>
                        <li>
                            <button 
                                onClick={onClearChat} 
                                className="w-full flex justify-between items-center p-3 rounded-lg hover:bg-red-100/50 transition-colors text-red-600"
                            >
                               <div className="flex items-center space-x-3">
                                   <div className="bg-red-100 p-2 rounded-full"><TrashIcon className="w-5 h-5 text-red-600"/></div>
                                   <span className="font-medium">Clear Chat</span>
                               </div>
                            </button>
                        </li>
                     </ul>
                </div>

            </div>
        </div>
    );
};

export default ChatSettingsPanel;