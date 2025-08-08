import React, { useState, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import ChatScreen from './components/ChatScreen';
import AdminPanel from './components/AdminPanel';
import AdminPasswordModal from './components/AdminPasswordModal';
import SitePasswordModal from './components/SitePasswordModal';
import ThemeSettingsPanel from './components/ThemeSettingsPanel';
import { type Chat, type User, type Message, type Theme, type ChatBackground } from './types';
import { chatsUser1, chatsUser2, allUsersData, themes, fonts, createNewUser } from './data/mockData';

const App: React.FC = () => {
  type View = 'app' | 'admin' | 'theme_settings';

  const [allUsers, setAllUsers] = useState<User[]>(allUsersData);
  
  const user1 = allUsers.find(u => u.id === 'user1')!;
  const user2 = allUsers.find(u => u.id === 'user2')!;
  
  const [currentUser, setCurrentUser] = useState<User>(user1);
  const [allChats, setAllChats] = useState(() => {
    const savedChats = localStorage.getItem('allChats');
    return savedChats ? JSON.parse(savedChats) : {
      'user1': chatsUser1,
      'user2': chatsUser2,
    };
  });
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [currentView, setCurrentView] = useState<View>('app');
  const [isPasswordModalOpen, setPasswordModalOpen] = useState(false);
  
  // Theme and Font State
  const [currentTheme, setCurrentTheme] = useState<string>('pink');
  const [currentFont, setCurrentFont] = useState<string>('Poppins');
  const [chatBackground, setChatBackground] = useState<ChatBackground>('solid');

  // New state for passwords and site lock
  const [websitePassword, setWebsitePassword] = useState(() => localStorage.getItem('websitePassword') || 'Rajs@55');
  const [adminPassword, setAdminPassword] = useState(() => localStorage.getItem('adminPassword') || 'Raj');
  const [isSiteLocked, setSiteLocked] = useState(true);
  const [siteLoginError, setSiteLoginError] = useState<string | null>(null);


  useEffect(() => {
    const root = document.documentElement;
    const theme = themes[currentTheme];
    
    for (const [key, value] of Object.entries(theme)) {
      root.style.setProperty(key, value);
    }
    
    document.body.style.fontFamily = `'${currentFont}', sans-serif`;

  }, [currentTheme, currentFont]);
  
  useEffect(() => {
    localStorage.setItem('allChats', JSON.stringify(allChats));
  }, [allChats]);

  useEffect(() => {
    localStorage.setItem('websitePassword', websitePassword);
  }, [websitePassword]);

  useEffect(() => {
    localStorage.setItem('adminPassword', adminPassword);
  }, [adminPassword]);


  const switchUser = (user: User) => {
    if (currentUser.id === user.id) return;
    setCurrentUser(user);
    setActiveChat(null); 
    setCurrentView('app');
  };
  
  const handleSelectChat = (chat: Chat) => {
    // Clear unread count when opening a chat
    const newAllChats = { ...allChats };
    const currentUserChatList = newAllChats[currentUser.id].map(c => 
      c.id === chat.id ? { ...c, unreadCount: 0 } : c
    );
    newAllChats[currentUser.id] = currentUserChatList;
    setAllChats(newAllChats);

    const updatedChat = currentUserChatList.find(c => c.id === chat.id) || null;
    setActiveChat(updatedChat);
  };

  const handleBack = () => {
    setActiveChat(null);
    setCurrentView('app');
  };

  const handleSendMessage = (chatId: string, message: Message) => {
    const recipient = allChats[currentUser.id].find(c => c.id === chatId)?.user;
    if (!recipient) return;

    const newAllChats = JSON.parse(JSON.stringify(allChats));

    const currentUserChatList = newAllChats[currentUser.id];
    const currentUserChat = currentUserChatList.find((c: Chat) => c.id === chatId);
    if (currentUserChat) {
      currentUserChat.messages.push(message);
    }
    
    // Increment unread count for recipient and add message
    const recipientChatList = newAllChats[recipient.id];
    if (recipientChatList) {
      const recipientChat = recipientChatList.find((c: Chat) => c.user.id === currentUser.id);
      if (recipientChat) {
        // Create a delivered version for the recipient
        const deliveredMessage = { ...message, status: 'delivered' as const };
        recipientChat.messages.push(deliveredMessage);
        recipientChat.unreadCount += 1;
      }
    }

    setAllChats(newAllChats);
    setActiveChat(currentUserChat);
  };
  
  const handleMarkAsRead = (chatId: string) => {
    const newAllChats = JSON.parse(JSON.stringify(allChats));
    const currentUserChatList = newAllChats[currentUser.id];
    const chat = currentUserChatList.find((c: Chat) => c.id === chatId);

    if (!chat) return;

    const otherUserId = chat.user.id;
    const messagesToUpdateIds: string[] = [];

    // Mark messages as read in current user's view
    chat.messages.forEach((message: Message) => {
        if (message.senderId !== currentUser.id && message.status !== 'read') {
            message.status = 'read';
            messagesToUpdateIds.push(message.id);
        }
    });

    // If no messages were updated, no need to proceed
    if (messagesToUpdateIds.length === 0) return;

    // Update the same messages in the other user's chat view so they see the 'read' status
    const otherUserChatList = newAllChats[otherUserId];
    if (otherUserChatList) {
        const otherUserChat = otherUserChatList.find((c: Chat) => c.user.id === currentUser.id);
        if (otherUserChat) {
            otherUserChat.messages.forEach((message: Message) => {
                if (messagesToUpdateIds.includes(message.id)) {
                    message.status = 'read';
                }
            });
        }
    }
    setAllChats(newAllChats);
  };

  const handleToggleMute = (chatId: string) => {
    const newAllChats = { ...allChats };
    const currentUserChatList = newAllChats[currentUser.id].map(c => 
      c.id === chatId ? { ...c, isMuted: !c.isMuted } : c
    );
    newAllChats[currentUser.id] = currentUserChatList;
    setAllChats(newAllChats);

    if (activeChat?.id === chatId) {
        setActiveChat(prev => prev ? {...prev, isMuted: !prev.isMuted} : null);
    }
  };
  
  const handleClearChat = (chatId: string) => {
    const newAllChats = JSON.parse(JSON.stringify(allChats));
    const chatToClear = allChats[currentUser.id].find(c => c.id === chatId);
    if (!chatToClear) return;
    
    // Clear for current user
    const currentUserChat = newAllChats[currentUser.id].find((c: Chat) => c.id === chatId);
    if(currentUserChat) currentUserChat.messages = [];

    // Clear for the other user in the conversation
    const otherUserId = chatToClear.user.id;
    if(newAllChats[otherUserId]) {
        const otherUserChat = newAllChats[otherUserId].find((c: Chat) => c.user.id === currentUser.id);
        if(otherUserChat) otherUserChat.messages = [];
    }

    setAllChats(newAllChats);
    setActiveChat(prev => prev ? {...prev, messages: []} : null);
  };

  const handleSiteUnlock = (password: string) => {
    if (password === websitePassword) {
      setSiteLocked(false);
      setSiteLoginError(null);
    } else {
      setSiteLoginError('Incorrect password. Please try again.');
    }
  };

  const handleAdminLogin = (password: string) => {
    if (password === adminPassword) {
      setPasswordModalOpen(false);
      setCurrentView('admin');
    } else {
      alert('Incorrect password.');
    }
  };

  const handleChangePassword = (type: 'website' | 'admin', oldPass: string, newPass: string): boolean => {
    if (type === 'website') {
      if (oldPass !== websitePassword) {
        alert('Incorrect old website password.');
        return false;
      }
      setWebsitePassword(newPass);
      alert('Website password updated successfully.');
      return true;
    }
    if (type === 'admin') {
      if (oldPass !== adminPassword) {
        alert('Incorrect old admin password.');
        return false;
      }
      setAdminPassword(newPass);
      alert('Admin password updated successfully.');
      return true;
    }
    return false;
  };
  
  const handleDeleteAllChats = () => {
      const newAllChats = JSON.parse(JSON.stringify(allChats));
      for (const userId in newAllChats) {
          if (Array.isArray(newAllChats[userId])) {
              newAllChats[userId].forEach((chat: Chat) => {
                  chat.messages = [];
                  chat.unreadCount = 0;
              });
          }
      }
      setAllChats(newAllChats);
      setActiveChat(null); // Return to home screen
      alert('All conversations have been permanently deleted.');
  };

  const handleAddNewUser = () => {
    const newUser = createNewUser();
    setAllUsers(prev => [...prev, newUser]);
  };
  
  const handleUpdateUser = (updatedUser: User) => {
    // Update all users list
    const newAllUsers = allUsers.map(u => u.id === updatedUser.id ? updatedUser : u);
    setAllUsers(newAllUsers);

    // Update user object within chats
    const newAllChats = JSON.parse(JSON.stringify(allChats));
    for (const userId in newAllChats) {
        newAllChats[userId] = newAllChats[userId].map((chat: Chat) => {
            if (chat.user.id === updatedUser.id) {
                return { ...chat, user: updatedUser };
            }
            return chat;
        });
    }
    setAllChats(newAllChats);

    // Update active chat if it's with the edited user
    if (activeChat && activeChat.user.id === updatedUser.id) {
        setActiveChat(prev => prev ? { ...prev, user: updatedUser } : null);
    }
    
    // Update current user if it is the one being edited
    if (currentUser.id === updatedUser.id) {
        setCurrentUser(updatedUser);
    }
  };


  const handleRemoveUser = (userIdToRemove: string) => {
    if (userIdToRemove === 'user1' || userIdToRemove === 'user2') {
        alert("Cannot remove main user accounts.");
        return;
    }

    if (activeChat && activeChat.user.id === userIdToRemove) {
      setActiveChat(null);
      setCurrentView('app');
    }
    
    setAllUsers(prevUsers => prevUsers.filter(u => u.id !== userIdToRemove));
    const newAllChats = JSON.parse(JSON.stringify(allChats));
    // Remove user from all chat lists
    for (const userId in newAllChats) {
        newAllChats[userId] = newAllChats[userId].filter((chat: Chat) => chat.user.id !== userIdToRemove);
    }
    // Remove the chat list of the deleted user
    delete newAllChats[userIdToRemove];
    setAllChats(newAllChats);
  };

  const activeButtonStyle = "bg-[var(--color-primary-500)] text-white shadow-md shadow-pink-200/80";
  const inactiveButtonStyle = "bg-white/50 text-[var(--color-text-secondary)]";

  const renderContent = () => {
    if (currentView === 'admin') {
        return <AdminPanel 
            users={allUsers} 
            onRemoveUser={handleRemoveUser} 
            onBack={() => setCurrentView('app')} 
            onAddNewUser={handleAddNewUser} 
            onUpdateUser={handleUpdateUser} 
            onChangePassword={handleChangePassword}
        />;
    }
    
    if (currentView === 'theme_settings') {
        return <ThemeSettingsPanel 
            themes={themes}
            fonts={fonts}
            currentTheme={currentTheme}
            currentFont={currentFont}
            currentBackground={chatBackground}
            onThemeChange={setCurrentTheme}
            onFontChange={setCurrentFont}
            onBackgroundChange={setChatBackground}
            onBack={() => setCurrentView('app')}
        />
    }

    if (activeChat) {
        return (
            <ChatScreen 
              chat={activeChat} 
              onBack={handleBack} 
              currentUser={currentUser}
              onSendMessage={handleSendMessage}
              onToggleMute={handleToggleMute}
              onClearChat={handleClearChat}
              onMarkAsRead={handleMarkAsRead}
              chatBackground={chatBackground}
            />
        );
    }

    return (
        <HomeScreen 
            chats={allChats[currentUser.id] || []} 
            onSelectChat={handleSelectChat}
            currentUser={currentUser}
            onShowAdmin={() => setPasswordModalOpen(true)}
            onShowThemeSettings={() => setCurrentView('theme_settings')}
            onDeleteAllChats={handleDeleteAllChats}
        />
    );
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4 font-['Poppins']">
      {isSiteLocked ? (
        <SitePasswordModal onSubmit={handleSiteUnlock} error={siteLoginError} />
      ) : (
        <div className="w-full max-w-sm h-[800px] max-h-[90vh] bg-[var(--color-bg-main)] rounded-3xl shadow-2xl shadow-pink-200/50 overflow-hidden flex flex-col relative transition-colors duration-500">
          {isPasswordModalOpen && (
              <AdminPasswordModal 
                  onClose={() => setPasswordModalOpen(false)}
                  onSubmit={handleAdminLogin}
              />
          )}
          {user1 && user2 && (
            <div className="p-3 bg-[var(--color-primary-100)]/60 flex justify-center items-center space-x-2 border-b border-pink-200/50">
              <button onClick={() => switchUser(user1)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${currentUser.id === user1.id ? activeButtonStyle : inactiveButtonStyle}`}>
                {user1.name}
              </button>
              <button onClick={() => switchUser(user2)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${currentUser.id === user2.id ? activeButtonStyle : inactiveButtonStyle}`}>
                {user2.name}
              </button>
            </div>
          )}

          <div className="flex-1 min-h-0">
            {renderContent()}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;