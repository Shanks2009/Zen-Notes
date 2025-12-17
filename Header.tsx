
import React from 'react';
import { Search, Bell, Info, Crosshair } from 'lucide-react';
import { User } from '../types';
import { Tooltip } from './Tooltip';

interface HeaderProps {
  title: string;
  user: User;
  unreadCount: number;
  onNavigate: (view: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ title, user, unreadCount, onNavigate }) => {
  const currentDate = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();

  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-transparent p-6 pb-2">
      <div className="flex flex-col relative pl-4 border-l-2 border-primary/50">
        <span className="text-primary text-[10px] font-bold font-mono tracking-widest uppercase mb-1">System / {title}</span>
        <h1 className="text-4xl font-black text-dark dark:text-white mt-0 uppercase font-display tracking-tighter drop-shadow-sm">{title}</h1>
      </div>

      <div className="flex items-center gap-4 w-full md:w-auto">
        {/* Search */}
        <div className="flex items-center bg-white/50 dark:bg-slate-900/80 border border-gray-200 dark:border-slate-600 focus-within:border-primary px-4 py-2 w-full md:w-80 transition-all rounded-lg relative group backdrop-blur-sm">
          <Search size={18} className="text-secondary mr-3" />
          <input 
            type="text" 
            placeholder="SEARCH DATABASE..." 
            className="bg-transparent border-none outline-none text-sm w-full placeholder-secondary text-dark dark:text-white font-mono uppercase"
            onChange={(e) => {
                const event = new CustomEvent('global-search', { detail: e.target.value });
                window.dispatchEvent(event);
            }}
          />
        </div>

        {/* Date (Hidden on mobile) */}
        <div className="hidden xl:flex flex-col items-end">
             <span className="text-dark dark:text-white text-xs font-bold font-mono bg-white/50 dark:bg-slate-800 border border-gray-200 dark:border-slate-600 px-3 py-1 rounded backdrop-blur-sm">
                {currentDate}
             </span>
        </div>

        {/* Icons */}
        <div className="flex gap-2">
            <Tooltip text="Notifications">
            <button 
                onClick={() => onNavigate('notifications')}
                className="bg-white/50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 hover:border-primary text-dark dark:text-white p-2.5 rounded-lg transition-all relative group backdrop-blur-sm"
            >
                <Bell size={20} />
                {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                )}
            </button>
            </Tooltip>

            <Tooltip text="About & Terms">
            <button 
                onClick={() => onNavigate('about')}
                className="bg-white/50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 hover:border-primary text-dark dark:text-white p-2.5 rounded-lg transition-all backdrop-blur-sm"
            >
                <Info size={20} />
            </button>
            </Tooltip>
        </div>

        {/* Profile */}
        <Tooltip text="View Profile Settings">
          <div 
            onClick={() => onNavigate('settings')}
            className="flex items-center gap-3 pl-4 border-l border-gray-300 dark:border-slate-700 cursor-pointer group"
          >
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-bold text-dark dark:text-white leading-none uppercase font-mono">{user.firstName || user.name}</span>
              <span className="text-[10px] text-primary uppercase tracking-wider">{user.role}</span>
            </div>
            {/* Added shrink-0 to prevent oval shape on mobile */}
            <div className="relative w-10 h-10 rounded-full border border-gray-300 dark:border-slate-500 overflow-hidden group-hover:border-primary transition-all shrink-0">
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              {/* Overlay Crosshair */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-black/20">
                 <Crosshair size={24} className="text-white"/>
              </div>
            </div>
          </div>
        </Tooltip>
      </div>
    </header>
  );
};
