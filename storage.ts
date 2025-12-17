
import { PdfDocument, Notification, UserSettings, UserStats, ChatMessage, CalendarEvent, User, Badge, FriendRequest } from '../types';

const PDF_KEY = 'zennotes_pdfs';
const NOTIF_KEY = 'zennotes_notifications';
const SETTINGS_KEY = 'zennotes_settings';
const STATS_KEY = 'zennotes_stats';
const CHAT_KEY = 'zennotes_chat';
const CALENDAR_KEY = 'zennotes_calendar';
const USERS_KEY = 'zennotes_users'; 
const FRIENDS_REQ_KEY = 'zennotes_friend_requests';

const triggerUpdate = () => {
  window.dispatchEvent(new Event('local-storage-update'));
};

const DEFAULT_SETTINGS: UserSettings = {
  themeColor: '#4318FF',
  darkMode: false,
  compactMode: false,
  uiScale: 1,
  reduceMotion: false,
  chatWallpaper: '#F8F9FE',
  notificationsEnabled: true,
  emailNotifications: false,
  soundEnabled: true,
  privacyMode: false,
  onlineStatus: true,
  readReceipts: true,
  language: 'English',
  autoLockMinutes: 15,
};

// Expanded Badge List (30 Items)
export const BADGES: Badge[] = [
  // Newbie
  { id: 'newbie', name: 'Freshman', description: 'Joined ZenNotes community', icon: '🎓', color: 'bg-blue-500', condition: 'Join App' },
  // Social
  { id: 'social_1', name: 'Friendly Face', description: 'Added 1 Friend', icon: '👋', color: 'bg-pink-400', condition: '1 Friend' },
  { id: 'social_5', name: 'Popular', description: 'Added 5 Friends', icon: '🌟', color: 'bg-pink-500', condition: '5 Friends' },
  { id: 'social_10', name: 'Influencer', description: 'Added 10 Friends', icon: '👑', color: 'bg-pink-600', condition: '10 Friends' },
  // Uploads
  { id: 'upload_1', name: 'Contributor', description: 'Uploaded 1 File', icon: 'cloud_upload', color: 'bg-green-400', condition: '1 Upload' },
  { id: 'upload_5', name: 'Helper', description: 'Uploaded 5 Files', icon: 'folder', color: 'bg-green-500', condition: '5 Uploads' },
  { id: 'upload_10', name: 'Scholar', description: 'Uploaded 10 Files', icon: 'library_books', color: 'bg-green-600', condition: '10 Uploads' },
  { id: 'upload_25', name: 'Professor', description: 'Uploaded 25 Files', icon: 'school', color: 'bg-green-700', condition: '25 Uploads' },
  { id: 'upload_50', name: 'Archivist', description: 'Uploaded 50 Files', icon: 'archive', color: 'bg-green-800', condition: '50 Uploads' },
  // Screen Time
  { id: 'time_1h', name: 'Focused', description: '1 Hour Screen Time', icon: 'clock', color: 'bg-yellow-400', condition: '1 Hour' },
  { id: 'time_5h', name: 'Dedication', description: '5 Hours Screen Time', icon: 'timer', color: 'bg-yellow-500', condition: '5 Hours' },
  { id: 'time_10h', name: 'Marathoner', description: '10 Hours Screen Time', icon: 'hourglass_full', color: 'bg-yellow-600', condition: '10 Hours' },
  { id: 'time_24h', name: 'Day Tripper', description: '24 Hours Total', icon: 'sun', color: 'bg-orange-500', condition: '24 Hours' },
  { id: 'time_100h', name: 'Centurion', description: '100 Hours Total', icon: 'diamond', color: 'bg-orange-600', condition: '100 Hours' },
  // Streak
  { id: 'streak_3', name: 'Heating Up', description: '3 Day Streak', icon: 'fire', color: 'bg-red-400', condition: '3 Days' },
  { id: 'streak_7', name: 'On Fire', description: '7 Day Streak', icon: '🔥', color: 'bg-red-500', condition: '7 Days' },
  { id: 'streak_14', name: 'Unstoppable', description: '2 Week Streak', icon: '🚀', color: 'bg-red-600', condition: '14 Days' },
  { id: 'streak_30', name: 'Monthly Master', description: '30 Day Streak', icon: '📅', color: 'bg-red-700', condition: '30 Days' },
  // Misc
  { id: 'settings_pro', name: 'Tinkerer', description: 'Changed Settings', icon: 'settings', color: 'bg-gray-500', condition: 'Edit Settings' },
  { id: 'profile_pic', name: 'Photogenic', description: 'Updated Avatar', icon: 'camera', color: 'bg-purple-500', condition: 'Change Avatar' },
  { id: 'night_owl', name: 'Night Owl', description: 'Login after 10 PM', icon: 'moon', color: 'bg-indigo-500', condition: 'Late Login' },
  { id: 'early_bird', name: 'Early Bird', description: 'Login before 7 AM', icon: 'coffee', color: 'bg-orange-300', condition: 'Early Login' },
  { id: 'python_1', name: 'Coder', description: 'Ran Python Code', icon: 'code', color: 'bg-blue-600', condition: 'Run Code' },
  { id: 'calendar_1', name: 'Planner', description: 'Added 1 Event', icon: 'event', color: 'bg-teal-500', condition: 'Add Event' },
  { id: 'calendar_5', name: 'Organized', description: 'Added 5 Events', icon: 'list', color: 'bg-teal-600', condition: '5 Events' },
  { id: 'reader', name: 'Reader', description: 'Opened 5 PDFs', icon: 'book_open', color: 'bg-blue-400', condition: 'Open 5 PDFs' },
  { id: 'weekend', name: 'Weekend Warrior', description: 'Login on Saturday', icon: 'glass', color: 'bg-purple-400', condition: 'Sat Login' },
  { id: 'search', name: 'Detective', description: 'Used Search', icon: 'search', color: 'bg-gray-600', condition: 'Search' },
  { id: 'chat_1', name: 'Talkative', description: 'Sent a message', icon: 'chat', color: 'bg-green-300', condition: 'Chat' },
  { id: 'dark_mode', name: 'Dark Side', description: 'Enabled Dark Mode', icon: 'crescent_moon', color: 'bg-gray-800', condition: 'Dark Mode' },
];

export const Storage = {
  getPdfs: (): PdfDocument[] => JSON.parse(localStorage.getItem(PDF_KEY) || '[]'),
  
  addPdf: (pdf: PdfDocument, user: User) => {
    const current = Storage.getPdfs();
    localStorage.setItem(PDF_KEY, JSON.stringify([pdf, ...current]));
    
    // Update Stats & Badges
    const stats = Storage.getStats();
    stats.uploadsCount = (stats.uploadsCount || 0) + 1;
    Storage.saveStats(stats);
    
    // Update User XP
    const users = Storage.getUsers();
    const uIndex = users.findIndex(u => u.id === user.id);
    if (uIndex > -1) {
        users[uIndex].xp = (users[uIndex].xp || 0) + 50; // 50 XP per upload
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        Storage.checkBadges(users[uIndex]);
    }

    Storage.addNotification({
      id: Date.now().toString(),
      title: `${pdf.uploadedBy} uploaded ${pdf.name}`,
      description: `New ${pdf.subject || 'resource'} available for ${pdf.class || 'all classes'}.`,
      time: 'Just now',
      type: 'info',
      read: false
    });
    triggerUpdate();
  },
  
  deletePdf: (id: string) => {
    const current = Storage.getPdfs();
    localStorage.setItem(PDF_KEY, JSON.stringify(current.filter(p => p.id !== id)));
    triggerUpdate();
  },

  getNotifications: (): Notification[] => JSON.parse(localStorage.getItem(NOTIF_KEY) || '[]'),
  
  addNotification: (notif: Notification) => {
    const current = Storage.getNotifications();
    localStorage.setItem(NOTIF_KEY, JSON.stringify([notif, ...current].slice(0, 50)));
    triggerUpdate();
  },
  
  clearNotifications: () => {
    localStorage.setItem(NOTIF_KEY, JSON.stringify([]));
    triggerUpdate();
  },

  getSettings: (): UserSettings => {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
  },

  saveSettings: (settings: UserSettings) => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    triggerUpdate();
  },

  getStats: (): UserStats => {
      const stats = JSON.parse(localStorage.getItem(STATS_KEY) || JSON.stringify({
        screenTimeMinutes: 0, 
        dailyHistory: {}, // { '2023-10-27': 45 }
        streakDays: 1, 
        lastLoginDate: new Date().toLocaleDateString(), 
        activeStudents: 0, 
        uploadsCount: 0,
        categoryUsage: {},
        deviceUsage: { mobile: 0, desktop: 0 },
        solvedQuestionIds: []
      }));
      stats.activeStudents = Storage.getUsers().length || 1; 
      return stats;
  },

  saveStats: (stats: UserStats) => localStorage.setItem(STATS_KEY, JSON.stringify(stats)),

  updateStreak: () => {
    const stats = Storage.getStats();
    const today = new Date().toLocaleDateString();
    
    // Streak Logic
    if (stats.lastLoginDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (stats.lastLoginDate === yesterday.toLocaleDateString()) {
        stats.streakDays += 1;
      } else {
        stats.streakDays = 1;
      }
      stats.lastLoginDate = today;
    }
    
    Storage.saveStats(stats);
  },

  getMessages: (): ChatMessage[] => {
    const data = localStorage.getItem(CHAT_KEY);
    return data ? JSON.parse(data) : [];
  },

  addMessage: (msg: ChatMessage) => {
    const current = Storage.getMessages();
    localStorage.setItem(CHAT_KEY, JSON.stringify([...current, msg]));
    triggerUpdate();
  },

  getEvents: (): CalendarEvent[] => JSON.parse(localStorage.getItem(CALENDAR_KEY) || '[]'),

  addEvent: (event: CalendarEvent) => {
    const current = Storage.getEvents();
    localStorage.setItem(CALENDAR_KEY, JSON.stringify([...current, event]));
    triggerUpdate();
  },
  
  deleteEvent: (id: string) => {
      const current = Storage.getEvents();
      localStorage.setItem(CALENDAR_KEY, JSON.stringify(current.filter(e => e.id !== id)));
      triggerUpdate();
  },

  // User Management
  getUsers: (): User[] => {
      const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      // Randomize online status for demo if not set
      return users.map((u: User) => ({ ...u, isOnline: u.isOnline ?? Math.random() > 0.5 }));
  },
  
  getUser: (id: string): User | undefined => {
      return Storage.getUsers().find(u => u.id === id);
  },

  registerUser: (user: User) => {
      const users = Storage.getUsers();
      const idx = users.findIndex(u => u.email === user.email);
      
      const userWithExtras = {
          ...user,
          joinedDate: user.joinedDate || new Date().toLocaleDateString(),
          badges: user.badges || ['newbie'],
          friends: user.friends || [],
          isOnline: true,
          xp: user.xp || 100
      };

      if (idx >= 0) {
          users[idx] = { ...users[idx], ...userWithExtras, isOnline: true }; // Update existing
      } else {
          users.push(userWithExtras); // Add new
      }
      
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      triggerUpdate();
  },

  // Friends System
  getFriendRequests: (): FriendRequest[] => JSON.parse(localStorage.getItem(FRIENDS_REQ_KEY) || '[]'),

  sendFriendRequest: (fromId: string, toId: string) => {
      const reqs = Storage.getFriendRequests();
      if(reqs.find(r => r.fromUserId === fromId && r.toUserId === toId)) return; // Already sent
      
      const users = Storage.getUsers();
      const fromUser = users.find(u => u.id === fromId);
      const toUser = users.find(u => u.id === toId);

      const newReq: FriendRequest = {
          id: Date.now().toString(),
          fromUserId: fromId,
          toUserId: toId,
          status: 'pending',
          timestamp: Date.now()
      };
      
      localStorage.setItem(FRIENDS_REQ_KEY, JSON.stringify([...reqs, newReq]));
      
      // Notify the receiver
      if (toUser && fromUser) {
          Storage.addNotification({
              id: Date.now().toString(),
              title: "New Friend Request",
              description: `${fromUser.name} wants to connect with you.`,
              time: 'Just now',
              type: 'info',
              read: false
          });
      }
      triggerUpdate();
  },

  acceptFriendRequest: (reqId: string) => {
      const reqs = Storage.getFriendRequests();
      const req = reqs.find(r => r.id === reqId);
      if(!req) return;

      req.status = 'accepted';
      localStorage.setItem(FRIENDS_REQ_KEY, JSON.stringify(reqs));

      // Add to friends lists
      const users = Storage.getUsers();
      const fromUserIndex = users.findIndex(u => u.id === req.fromUserId);
      const toUserIndex = users.findIndex(u => u.id === req.toUserId);
      
      if(fromUserIndex > -1 && toUserIndex > -1) {
          const fromUser = users[fromUserIndex];
          const toUser = users[toUserIndex];

          fromUser.friends = Array.from(new Set([...(fromUser.friends || []), toUser.id]));
          toUser.friends = Array.from(new Set([...(toUser.friends || []), fromUser.id]));
          
          // XP Boost
          fromUser.xp = (fromUser.xp || 0) + 20;
          toUser.xp = (toUser.xp || 0) + 20;

          users[fromUserIndex] = fromUser;
          users[toUserIndex] = toUser;
          
          localStorage.setItem(USERS_KEY, JSON.stringify(users));
          
          // Notify the sender
          Storage.addNotification({
              id: Date.now().toString(),
              title: "Request Accepted",
              description: `${toUser.name} is now your friend.`,
              time: 'Just now',
              type: 'success',
              read: false
          });

          Storage.checkBadges(fromUser);
          Storage.checkBadges(toUser);
      }
      triggerUpdate();
  },

  // Badges Logic
  checkBadges: (user: User) => {
      const users = Storage.getUsers();
      const targetUserIndex = users.findIndex(u => u.id === user.id);
      if(targetUserIndex === -1) return;
      
      const targetUser = users[targetUserIndex];
      const existingBadges = targetUser.badges || [];
      const newBadges = [...existingBadges];
      
      // Example Checks (simplified)
      const userUploads = Storage.getPdfs().filter(p => p.uploadedBy === targetUser.name).length;
      if(userUploads >= 1 && !newBadges.includes('upload_1')) newBadges.push('upload_1');
      if(userUploads >= 10 && !newBadges.includes('upload_10')) newBadges.push('upload_10');
      
      const friendCount = targetUser.friends?.length || 0;
      if(friendCount >= 1 && !newBadges.includes('social_1')) newBadges.push('social_1');
      if(friendCount >= 5 && !newBadges.includes('social_5')) newBadges.push('social_5');

      if(newBadges.length > existingBadges.length) {
          targetUser.badges = newBadges;
          users[targetUserIndex] = targetUser;
          localStorage.setItem(USERS_KEY, JSON.stringify(users));
          
          Storage.addNotification({
              id: Date.now().toString(),
              title: "Badge Unlocked!",
              description: `You've earned a new achievement! Check your profile.`,
              time: 'Just now',
              type: 'success',
              read: false
          });
          triggerUpdate();
      }
  }
};
