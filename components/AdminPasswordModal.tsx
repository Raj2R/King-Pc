import React, { useState } from 'react';
import { CloseIcon } from './icons';

interface AdminPasswordModalProps {
    onClose: () => void;
    onSubmit: (password: string) => void;
}

const AdminPasswordModal: React.FC<AdminPasswordModalProps> = ({ onClose, onSubmit }) => {
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(password);
    };

    return (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-xs p-6 relative"  onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-2 right-2 p-2 text-gray-400 hover:text-gray-600 rounded-full" aria-label="Close">
                    <CloseIcon className="w-5 h-5"/>
                </button>
                <h3 className="text-lg font-bold text-center text-gray-800 mb-4">Admin Access</h3>
                <form onSubmit={handleSubmit}>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full px-4 py-2 bg-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)]"
                        aria-label="Admin Password"
                        autoFocus
                    />
                    <button
                        type="submit"
                        className="w-full mt-4 px-4 py-2 rounded-lg bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-secondary-500)] text-white font-semibold hover:scale-105 transform transition-transform"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminPasswordModal;
