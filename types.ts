
export type ViewState = 'dashboard' | 'students' | 'resources' | 'notifications' | 'settings' | 'about' | 'calendar' | 'python' | 'friends' | 'achievements' | 'streak' | 'screentime' | 'pygame';
export type AppState = 'login' | 'avatar-setup' | 'main';

export interface PdfDocument {
  id: string;
  name: string;
  subject?: string;
  class?: string;
  section?: string;
  size: string; // Display string e.g., "2.5 MB"
  sizeBytes: number; // For sorting
  uploadDate: string; // Display string
  timestamp: number; // For sorting
  url: string;
  uploadedBy: string;
  authorAvatar: string;
}

export interface User {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  mobile?: string;
  countryCode?: string;
  gender?: 'male' | 'female'; // Added Gender
  role: string;
  avatar: string;
  birthDate?: string; // YYYY-MM-DD
  age?: string;
  studentClass?: string;
  section?: string;
  joinedDate?: string;
  badges?: string[]; // IDs of unlocked badges
  friends?: string[]; // IDs of friends
  isOnline?: boolean; // New status
  xp?: number; // For leaderboard
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: number;
  isMe: boolean;
  chatId?: string; // 'global' or friend userId
}

export interface UserSettings {
  // Appearance
  themeColor: string;
  darkMode: boolean;
  compactMode: boolean;
  uiScale: number; // 0.8 to 1.2
  reduceMotion: boolean;
  chatWallpaper?: string;
  
  // Notifications
  notificationsEnabled: boolean;
  emailNotifications: boolean;
  soundEnabled: boolean;
  
  // Privacy
  privacyMode: boolean;
  onlineStatus: boolean;
  readReceipts: boolean;
  
  // General
  language: string;
  autoLockMinutes: number;
}

export interface UserStats {
  screenTimeMinutes: number; // Total All Time
  dailyHistory: Record<string, number>; // Date (YYYY-MM-DD) -> Minutes
  streakDays: number;
  lastLoginDate: string;
  activeStudents: number;
  uploadsCount: number;
  // New Breakdown Stats
  categoryUsage: Record<string, number>;
  deviceUsage: { mobile: number; desktop: number };
  solvedQuestionIds: number[];
}

export interface Notification {
  id: string;
  title: string;
  time: string;
  type: 'info' | 'alert' | 'success';
  read: boolean;
  description?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string;
  type: 'study' | 'exam' | 'deadline' | 'other';
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  condition: string;
}

export interface FriendRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  timestamp: number;
}

export interface PythonFile {
  name: string;
  content: string;
  lastModified: number;
}
