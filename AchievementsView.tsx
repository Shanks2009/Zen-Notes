
import React from 'react';
import { User, Badge } from '../types';
import { BADGES } from '../utils/storage';
import { Lock } from 'lucide-react';

interface AchievementsViewProps {
  currentUser: User;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({ currentUser }) => {
  const unlockedIds = currentUser.badges || [];
  
  // Calculate Progress
  const progress = Math.round((unlockedIds.length / BADGES.length) * 100);

  return (
    <div className="p-6 h-full overflow-y-auto">
        {/* Header with Progress */}
        <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-8 text-white mb-8 relative overflow-hidden">
            <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-2">Your Achievements</h2>
                <p className="opacity-90 mb-6">Unlock badges by contributing and studying.</p>
                
                <div className="flex items-center gap-4">
                    <div className="flex-1 bg-black/20 h-4 rounded-full overflow-hidden backdrop-blur-sm">
                        <div className="h-full bg-yellow-400 transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                    </div>
                    <span className="font-mono font-bold">{unlockedIds.length} / {BADGES.length}</span>
                </div>
            </div>
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-1/4 translate-y-1/4">
                <img src="https://cdn-icons-png.flaticon.com/512/3112/3112946.png" className="w-64 h-64" />
            </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {BADGES.map(badge => {
                const isUnlocked = unlockedIds.includes(badge.id);
                
                return (
                    <div key={badge.id} className={`bg-cardbg rounded-2xl p-6 border transition-all relative overflow-hidden group ${isUnlocked ? 'border-primary/20 shadow-md' : 'border-gray-100 dark:border-gray-800 opacity-70 grayscale'}`}>
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-sm ${isUnlocked ? badge.color + ' text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                            {isUnlocked ? <span className="material-icons">{badge.icon}</span> : <Lock size={24} className="text-gray-400" />}
                        </div>
                        
                        <h3 className="font-bold text-dark dark:text-white text-lg mb-1">{badge.name}</h3>
                        <p className="text-sm text-secondary mb-3">{badge.description}</p>
                        
                        <div className="inline-block px-2 py-1 bg-lightbg dark:bg-gray-800 rounded text-[10px] font-mono text-secondary uppercase tracking-wider">
                            Req: {badge.condition}
                        </div>
                        
                        {isUnlocked && (
                            <div className="absolute top-4 right-4 text-yellow-500 animate-pulse">
                                ★
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    </div>
  );
};
