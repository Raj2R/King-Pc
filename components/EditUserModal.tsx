import React, { useState, useRef } from 'react';
import { type User } from '../types';
import { CloseIcon } from './icons';

interface EditUserModalProps {
    user: User;
    onClose: () => void;
    onSave: (updatedUser: User) => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({ user, onClose, onSave }) => {
    const [name, setName] = useState(user.name);
    const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            alert("Name cannot be empty.");
            return;
        }
        onSave({ ...user, name, avatarUrl });
        onClose();
    };

    return (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-xs p-6 relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-2 right-2 p-2 text-gray-400 hover:text-gray-600 rounded-full" aria-label="Close">
                    <CloseIcon className="w-5 h-5" />
                </button>
                <h3 className="text-lg font-bold text-center text-gray-800 mb-4">Edit User</h3>
                
                <form onSubmit={handleSave}>
                    <div className="flex flex-col items-center mb-4">
                        <img src={avatarUrl} alt="Avatar preview" className="w-24 h-24 rounded-full mb-2 shadow-md object-cover" />
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleAvatarChange}
                            className="hidden"
                            accept="image/*"
                        />
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-sm font-semibold text-[var(--color-primary-500)] hover:underline"
                        >
                            Change Picture
                        </button>
                    </div>

                    <label htmlFor="userName" className="text-sm font-medium text-gray-600">Name</label>
                    <input
                        id="userName"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full mt-1 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)]"
                        aria-label="User Name"
                    />
                    <button
                        type="submit"
                        className="w-full mt-6 px-4 py-2 rounded-lg bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-secondary-500)] text-white font-semibold hover:scale-105 transform transition-transform"
                    >
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditUserModal;
