
import React from 'react';
import { Storage } from '../utils/storage';
import { Zap, Check, Flame, Calendar, Shield } from 'lucide-react';

export const StreakView: React.FC = () => {
  const stats = Storage.getStats();
  const streak = stats.streakDays;
  
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayIndex = new Date().getDay() - 1; // 0-6 (Mon-Sun approx)
  
  // Mock data for streak history (last 7 days)
  // In a real app, this would come from storage history
  const weekHistory = days.map((day, index) => ({
    day,
    status: index <= todayIndex ? 'completed' : 'future' 
  }));

  return (
    <div className="p-6 h-full overflow-y-auto">
       <div className="max-w-4xl mx-auto space-y-8">
           
           {/* Header Hero */}
           <div className="bg-black rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl border border-gray-800">
               <div className="relative z-10">
                   <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-orange-500 mb-6 shadow-[0_0_40px_rgba(249,115,22,0.6)] animate-pulse">
                       <Flame size={80} className="text-white fill-white" />
                   </div>
                   <h1 className="text-6xl md:text-8xl font-black text-white mb-2">{streak}</h1>
                   <p className="text-2xl font-bold text-gray-400">Day Streak</p>
               </div>
               
               {/* Background Effects */}
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-600/20 blur-[100px] rounded-full pointer-events-none"></div>
           </div>

           {/* Week Calendar */}
           <div className="bg-cardbg rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800">
               <div className="flex justify-between items-center mb-8">
                   <h3 className="text-xl font-bold text-dark dark:text-white">This Week</h3>
                   <span className="text-secondary text-sm font-bold">Total Active Days: {streak}</span>
               </div>
               
               <div className="flex justify-between gap-2 md:gap-4">
                   {weekHistory.map((item, i) => {
                       const isCompleted = item.status === 'completed';
                       const isToday = i === todayIndex;
                       
                       return (
                           <div key={i} className="flex flex-col items-center gap-3 flex-1">
                               <div className={`
                                   w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl transition-all duration-500
                                   ${isCompleted 
                                     ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-100' 
                                     : 'bg-lightbg dark:bg-gray-800 text-gray-300'}
                                   ${isToday && !isCompleted ? 'ring-4 ring-orange-200 dark:ring-orange-900' : ''}
                               `}>
                                   {isCompleted ? <Check strokeWidth={4} size={24} /> : (isToday ? <Flame className="text-gray-300" /> : null)}
                               </div>
                               <span className={`text-xs md:text-sm font-bold uppercase ${isToday ? 'text-orange-500' : 'text-secondary'}`}>{item.day}</span>
                           </div>
                       );
                   })}
               </div>
           </div>

           {/* Shop / Powerups */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="bg-cardbg rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center gap-6">
                   <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-500">
                       <Shield size={40} />
                   </div>
                   <div>
                       <h4 className="text-lg font-bold text-dark dark:text-white mb-1">Streak Freeze</h4>
                       <p className="text-sm text-secondary mb-4">Miss a day without losing your streak.</p>
                       <button className="bg-blue-500 text-white px-4 py-2 rounded-xl text-sm font-bold w-full shadow-lg shadow-blue-500/20">Equipped</button>
                   </div>
               </div>
               
               {/* Removed the Gems card as requested */}
               <div className="bg-cardbg rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col justify-center items-center text-center">
                   <p className="text-secondary italic">Keep visiting daily to maintain your fire!</p>
               </div>
           </div>
       </div>
    </div>
  );
};
