import React, { useState } from 'react';

interface SitePasswordModalProps {
    onSubmit: (password: string) => void;
    error: string | null;
}

const SitePasswordModal: React.FC<SitePasswordModalProps> = ({ onSubmit, error }) => {
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(password);
    };

    return (
        <div className="absolute inset-0 bg-gray-100 z-50 flex items-center justify-center p-4 font-['Poppins']">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-xs p-8 relative">
                <p className="text-center text-gray-500 mb-6 text-sm">Please enter the password to continue.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className={`w-full px-4 py-3 bg-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 transition-shadow ${error ? 'ring-red-400 focus:ring-red-400' : 'focus:ring-pink-300'}`}
                        aria-label="Site Password"
                        autoFocus
                    />
                    {error && <p className="text-red-500 text-xs mt-2 text-center">{error}</p>}
                    <button
                        type="submit"
                        className="w-full mt-5 px-4 py-3 rounded-lg bg-gradient-to-br from-pink-400 to-fuchsia-500 text-white font-semibold hover:scale-105 transform transition-transform"
                    >
                        Unlock
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SitePasswordModal;
