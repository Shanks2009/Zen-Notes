
import React from 'react';
import { ViewState } from '../types';
import { Settings, LogOut, CalendarDays, LayoutDashboard, Users, BookOpen, Terminal, Medal, UserPlus, Gamepad2 } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, onLogout }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'students', label: 'Directory', icon: <Users size={20} /> },
    { id: 'friends', label: 'My Friends', icon: <UserPlus size={20} /> },
    { id: 'resources', label: 'Library', icon: <BookOpen size={20} /> },
    { id: 'python', label: 'Terminal', icon: <Terminal size={20} /> },
    { id: 'pygame', label: 'PyGame', icon: <Gamepad2 size={20} /> },
    { id: 'calendar', label: 'Schedule', icon: <CalendarDays size={20} /> },
    { id: 'achievements', label: 'Merits', icon: <Medal size={20} /> },
  ];

  return (
    <div className="w-20 lg:w-72 h-full flex flex-col justify-between py-6 px-4 z-50 relative bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-r border-white/20 dark:border-white/5 transition-all duration-300">
      
      <div>
        {/* Logo Text */}
        <div 
          className="flex items-center justify-start gap-3 mb-10 cursor-pointer pl-2"
          onClick={() => onChangeView('dashboard')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-black font-display text-xl shadow-lg shadow-primary/30 transform -rotate-3">
             Z
          </div>
          <span className="hidden lg:block text-2xl font-black text-dark dark:text-white tracking-tight font-display">
            Zen<span className="text-primary">Notes</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <Tooltip key={item.id} text={item.label} position="right">
                <button
                  onClick={() => onChangeView(item.id as ViewState)}
                  className={`w-full relative flex items-center gap-4 px-4 py-3.5 transition-all duration-300 group rounded-2xl
                    ${isActive 
                        ? 'bg-primary text-white shadow-xl shadow-primary/25 translate-x-1' 
                        : 'text-secondary hover:bg-white/50 dark:hover:bg-white/5 hover:text-primary'}`}
                >
                  <span className={`relative z-10 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {item.icon}
                  </span>
                  <span className="hidden lg:block text-sm font-bold tracking-wide relative z-10">{item.label}</span>
                </button>
              </Tooltip>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-2 pt-6 border-t border-gray-200 dark:border-gray-800/50">
        <Tooltip text="Settings" position="right">
          <button 
            onClick={() => onChangeView('settings')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-white/5 transition-all group text-secondary hover:text-dark dark:hover:text-white`}
          >
            <Settings size={20} className="group-hover:rotate-90 transition-transform duration-500" />
            <span className="hidden lg:block text-sm font-bold">Settings</span>
          </button>
        </Tooltip>
        
        <Tooltip text="Logout" position="right">
         <button 
            onClick={onLogout} 
            className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-red-50 dark:hover:bg-red-900/20 text-secondary hover:text-red-500 transition-all group"
         >
          <LogOut size={20} />
          <span className="hidden lg:block text-sm font-bold">Logout</span>
        </button>
        </Tooltip>
      </div>
    </div>
  );
};
