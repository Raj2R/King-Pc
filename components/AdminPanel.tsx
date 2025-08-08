import React, { useState } from 'react';
import { type User } from '../types';
import { BackIcon, TrashIcon, UserPlusIcon, PencilIcon, ShieldCheckIcon } from './icons';
import EditUserModal from './EditUserModal';
import PasswordChangeForm from './PasswordChangeForm';

interface AdminPanelProps {
  users: User[];
  onRemoveUser: (userId: string) => void;
  onAddNewUser: () => void;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
  onChangePassword: (type: 'website' | 'admin', oldPass: string, newPass: string) => boolean;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ users, onRemoveUser, onBack, onAddNewUser, onUpdateUser, onChangePassword }) => {
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleEditClick = (user: User) => {
    setEditingUser(user);
  };

  const handleCloseModal = () => {
    setEditingUser(null);
  };

  const handleSaveUser = (updatedUser: User) => {
    onUpdateUser(updatedUser);
    handleCloseModal();
  };

  return (
    <div className="flex flex-col h-full bg-[var(--color-bg-main)] transition-colors duration-500">
      <header className="flex items-center p-4 border-b border-[var(--color-primary-100)] shadow-sm bg-[var(--color-primary-50)]/50">
        <button onClick={onBack} className="p-2 -ml-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors rounded-full">
          <BackIcon className="w-6 h-6" />
        </button>
        <h2 className="ml-3 font-semibold text-lg text-[var(--color-text-primary)] flex-1">Admin Panel</h2>
        <button
          onClick={onAddNewUser}
          className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary-500)] transition-colors rounded-full"
          aria-label="Add New User"
        >
          <UserPlusIcon className="w-6 h-6" />
        </button>
      </header>
      
      <main className="flex-1 overflow-y-auto p-4 space-y-8">
        <div>
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-secondary-500)] mb-4">
            Manage Users
          </h3>
          <ul className="space-y-3">
            {users.map(user => (
              <li key={user.id} className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm shadow-pink-100/50">
                <div className="flex items-center space-x-3 min-w-0">
                  <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full flex-shrink-0" />
                  <span className="font-medium text-gray-700 truncate">{user.name} {user.isAdmin && '(Admin)'}</span>
                </div>
                <div className="flex items-center space-x-1 flex-shrink-0">
                  <button
                    onClick={() => handleEditClick(user)}
                    className="p-2 text-gray-500 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label={`Edit ${user.name}`}
                  >
                    <PencilIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => onRemoveUser(user.id)}
                    className="p-2 text-red-500 rounded-full hover:bg-red-100 transition-colors"
                    aria-label={`Remove ${user.name}`}
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-secondary-500)] mb-4 flex items-center">
            <ShieldCheckIcon className="w-6 h-6 mr-2 text-[var(--color-primary-500)]" /> Security Settings
          </h3>
          <div className="space-y-4">
              <PasswordChangeForm 
                title="Change Website Password"
                onSubmit={(oldPass, newPass) => onChangePassword('website', oldPass, newPass)}
              />
              <PasswordChangeForm 
                title="Change Admin Panel Password"
                onSubmit={(oldPass, newPass) => onChangePassword('admin', oldPass, newPass)}
              />
          </div>
        </div>
      </main>

      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={handleCloseModal}
          onSave={handleSaveUser}
        />
      )}
    </div>
  );
};

export default AdminPanel;