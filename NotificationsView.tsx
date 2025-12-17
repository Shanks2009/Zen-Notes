
import React from 'react';
import { Notification } from '../types';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { Storage } from '../utils/storage';

interface NotificationsViewProps {
  notifications: Notification[];
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({ notifications }) => {
  return (
    <div className="p-6 pt-2">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm min-h-[600px] border border-gray-100 dark:border-gray-800">
        <div className="flex justify-between items-center mb-8 border-b border-gray-100 dark:border-gray-800 pb-4">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Bell size={20} />
             </div>
             <h2 className="text-2xl font-bold text-dark dark:text-white">Notifications</h2>
             <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">{notifications.length}</span>
          </div>
          
          <button 
            onClick={() => Storage.clearNotifications()}
            className="flex items-center gap-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <Trash2 size={16} /> Clear All
          </button>
        </div>

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-lightbg dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                <Bell size={32} />
              </div>
              <h3 className="text-lg font-bold text-dark dark:text-white">All caught up!</h3>
              <p className="text-secondary">You have no new notifications.</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div key={notif.id} className="flex gap-4 p-4 rounded-2xl hover:bg-lightbg dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-800 group">
                <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center text-white text-xl shrink-0 mt-1
                    ${notif.type === 'info' ? 'bg-blue-400' : notif.type === 'alert' ? 'bg-red-400' : 'bg-green-500'}
                `}>
                    {notif.type === 'info' ? 'i' : notif.type === 'alert' ? '!' : '✓'}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="text-dark dark:text-white font-bold text-lg">{notif.title}</h4>
                    <span className="text-secondary text-xs">{notif.time}</span>
                  </div>
                  <p className="text-secondary text-sm mt-1">{notif.description || "No additional details available."}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
