import React, { useState } from 'react';

interface PasswordChangeFormProps {
    title: string;
    onSubmit: (oldPass: string, newPass: string) => boolean;
}

const PasswordChangeForm: React.FC<PasswordChangeFormProps> = ({ title, onSubmit }) => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPassword || !confirmPassword || !oldPassword) {
            alert('Please fill all password fields.');
            return;
        }
        if (newPassword !== confirmPassword) {
            alert('New passwords do not match.');
            return;
        }
        const success = onSubmit(oldPassword, newPassword);
        if (success) {
            setOldPassword('');
            setNewPassword('');
            setConfirmPassword('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-sm shadow-pink-100/50 space-y-3">
            <h4 className="font-semibold text-gray-700">{title}</h4>
            <div>
                <label className="text-sm font-medium text-gray-600" htmlFor={`old-pass-${title}`}>Old Password</label>
                <input
                    id={`old-pass-${title}`}
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="w-full mt-1 px-3 py-2 bg-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)]"
                    placeholder="Enter old password"
                    autoComplete="current-password"
                />
            </div>
            <div>
                <label className="text-sm font-medium text-gray-600" htmlFor={`new-pass-${title}`}>New Password</label>
                <input
                    id={`new-pass-${title}`}
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full mt-1 px-3 py-2 bg-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)]"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                />
            </div>
            <div>
                <label className="text-sm font-medium text-gray-600" htmlFor={`confirm-pass-${title}`}>Confirm New Password</label>
                <input
                    id={`confirm-pass-${title}`}
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full mt-1 px-3 py-2 bg-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)]"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                />
            </div>
            <button
                type="submit"
                className="w-full px-4 py-2 rounded-lg bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-secondary-500)] text-white font-semibold text-sm hover:scale-105 transform transition-transform"
            >
                Update Password
            </button>
        </form>
    );
};

export default PasswordChangeForm;
