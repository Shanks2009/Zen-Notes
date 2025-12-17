import React from 'react';
import { LayoutDashboard, Users, BookOpen, CalendarDays } from 'lucide-react';
import { ViewState } from './types';

export const CURRENT_USER = {
  name: "Sophia",
  role: "Executive Manager",
  avatar: "https://picsum.photos/id/64/200/200"
};

export const MENU_ITEMS: { id: ViewState; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'students', label: 'Students', icon: <Users size={20} /> },
  { id: 'resources', label: 'Resources', icon: <BookOpen size={20} /> },
  { id: 'calendar', label: 'Calendar', icon: <CalendarDays size={20} /> },
];

export const MOCK_NOTIFICATIONS = [
  { id: '1', title: "You've added new project recently", time: "Just now", type: 'info' },
  { id: '2', title: "Project owner Adam requested a refund", time: "1 hour ago", type: 'alert' },
  { id: '3', title: "Today, it's Tatia's anniversary!", time: "2 hours ago", type: 'success' },
];

export const INITIAL_STATS = {
  users: 1204,
  screenTime: "42h 15m",
};
