import { type User, type Chat, type Message, type Theme } from '../types';

// The two switchable user accounts
export const user1: User = { id: 'user1', name: 'Me', avatarUrl: 'https://i.pravatar.cc/150?u=user1', isAdmin: true };
export const user2: User = { id: 'user2', name: 'Other Me', avatarUrl: 'https://i.pravatar.cc/150?u=user2' };

// Other users in the app
const sophie: User = { id: 'u1', name: 'Sophie', avatarUrl: 'https://picsum.photos/id/1027/200/200' };
const isabella: User = { id: 'u2', name: 'Isabella', avatarUrl: 'https://picsum.photos/id/1011/200/200' };
const chloe: User = { id: 'u3', name: 'Chloe', avatarUrl: 'https://picsum.photos/id/237/200/200' };

export const allUsersData: User[] = [user1, user2, sophie, isabella, chloe];

const now = Date.now();
const oneMin = 60 * 1000;
const oneHour = 60 * oneMin;
const oneDay = 24 * oneHour;

// --- CONVERSATION HISTORIES ---

const conversationWithSophie: Message[] = [
  { id: 'm1-1', text: 'Hey! How are you?', senderId: sophie.id, timestamp: now - oneDay * 2 - 5 * oneMin, status: 'read' },
  { id: 'm1-2', text: 'I\'m great, thanks! Just getting coffee. You?', senderId: user1.id, timestamp: now - oneDay * 2 - 4 * oneMin, status: 'read' },
  { id: 'm1-3', text: 'Nice! I\'m just chilling. We should catch up soon!', senderId: sophie.id, timestamp: now - oneDay * 2 - 3 * oneMin, status: 'read' },
  { id: 'm1-4', text: 'Totally! How about this weekend?', senderId: user1.id, timestamp: now - 5 * oneMin, status: 'delivered' },
  { id: 'm1-5', text: 'Sounds good to me!', senderId: sophie.id, timestamp: now - 4 * oneMin, status: 'delivered' },
];

const conversationWithIsabella: Message[] = [
  { id: 'm2-1', text: 'Did you see that new collection drop?', senderId: isabella.id, timestamp: now - oneHour * 3, status: 'read' },
  { id: 'm2-2', text: 'OMG yes! I want everything 😍', senderId: user2.id, timestamp: now - oneHour * 3 + oneMin, status: 'read' },
];

const conversationBetweenUsers: Message[] = [
    { id: 'm3-1', text: 'Hey, are you free to test the chat switching?', senderId: user1.id, timestamp: now - oneDay - oneHour, status: 'read' },
    { id: 'm3-2', text: 'Yep! On it now. Looks cool!', senderId: user2.id, timestamp: now - oneDay, status: 'read' },
    { id: 'm3-3', text: 'Perfect, send a message back when you can.', senderId: user1.id, timestamp: now - 10 * oneMin, status: 'delivered' },
];

const conversationWithChloe: Message[] = [
    { id: 'm4-1', text: 'Puppy pics incoming!', senderId: chloe.id, timestamp: now - oneDay * 3, status: 'read' },
];


// --- CHAT LISTS FOR EACH USER ---

export const chatsUser1: Chat[] = [
  { id: 'c1', user: sophie, messages: JSON.parse(JSON.stringify(conversationWithSophie)), unreadCount: 1, isMuted: true },
  { id: 'c2', user: user2, messages: JSON.parse(JSON.stringify(conversationBetweenUsers)), unreadCount: 0, isMuted: false },
  { id: 'c3', user: chloe, messages: JSON.parse(JSON.stringify(conversationWithChloe)), unreadCount: 0, isMuted: false },
];

export const chatsUser2: Chat[] = [
  { id: 'c4', user: user1, messages: JSON.parse(JSON.stringify(conversationBetweenUsers)).map(m => m.senderId === 'user1' ? {...m, status: 'read'} : m), unreadCount: 1, isMuted: false },
  { id: 'c5', user: isabella, messages: JSON.parse(JSON.stringify(conversationWithIsabella)), unreadCount: 0, isMuted: false },
];

// --- THEME AND FONT DEFINITIONS ---

export const themes: { [key: string]: Theme } = {
  pink: {
    '--color-primary-50': '#fdf2f8',
    '--color-primary-100': '#fce7f3',
    '--color-primary-200': '#fbcfe8',
    '--color-primary-300': '#f9a8d4',
    '--color-primary-400': '#f472b6',
    '--color-primary-500': '#ec4899',
    '--color-primary-600': '#db2777',
    '--color-secondary-500': '#d946ef',
    '--color-text-primary': '#1f2937',
    '--color-text-secondary': '#6b7280',
    '--color-text-accent': '#ec4899',
    '--color-bg-main': '#fdf2f8',
    '--color-bg-input': '#fce7f380',
  },
  blue: {
    '--color-primary-50': '#eff6ff',
    '--color-primary-100': '#dbeafe',
    '--color-primary-200': '#bfdbfe',
    '--color-primary-300': '#93c5fd',
    '--color-primary-400': '#60a5fa',
    '--color-primary-500': '#3b82f6',
    '--color-primary-600': '#2563eb',
    '--color-secondary-500': '#6366f1',
    '--color-text-primary': '#1f2937',
    '--color-text-secondary': '#6b7280',
    '--color-text-accent': '#3b82f6',
    '--color-bg-main': '#eff6ff',
    '--color-bg-input': '#dbeafe80',
  },
  green: {
    '--color-primary-50': '#f0fdf4',
    '--color-primary-100': '#dcfce7',
    '--color-primary-200': '#bbf7d0',
    '--color-primary-300': '#86efac',
    '--color-primary-400': '#4ade80',
    '--color-primary-500': '#22c55e',
    '--color-primary-600': '#16a34a',
    '--color-secondary-500': '#14b8a6',
    '--color-text-primary': '#1f2937',
    '--color-text-secondary': '#6b7280',
    '--color-text-accent': '#22c55e',
    '--color-bg-main': '#f0fdf4',
    '--color-bg-input': '#dcfce780',
  }
};

export const fonts: string[] = ['Poppins', 'Montserrat', 'Lato'];


// --- HELPER FUNCTIONS ---
const randomNames = ['Leo', 'Mia', 'Kai', 'Zoe', 'Jax'];
export const createNewUser = (): User => {
    const randomId = `user-${Date.now()}`;
    const name = randomNames[Math.floor(Math.random() * randomNames.length)];
    return {
        id: randomId,
        name: `${name} ${Math.floor(Math.random() * 100)}`,
        avatarUrl: `https://i.pravatar.cc/150?u=${randomId}`,
        isAdmin: false,
    };
};