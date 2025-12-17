
import React from 'react';
import { Storage } from '../utils/storage';
import { Clock, BarChart2, Smartphone, Monitor, TrendingUp, TrendingDown } from 'lucide-react';

export const ScreenTimeView: React.FC = () => {
  const stats = Storage.getStats();
  
  // Get Today's Stats
  const todayStr = new Date().toISOString().split('T')[0];
  const todayMinutes = (stats.dailyHistory && stats.dailyHistory[todayStr]) || 0;
  
  // Get Yesterday's Stats
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayStr = yesterdayDate.toISOString().split('T')[0];
  const yesterdayMinutes = (stats.dailyHistory && stats.dailyHistory[yesterdayStr]) || 0;

  // Calculate Comparison
  let percentageDiff = 0;
  let isIncrease = true;
  if (yesterdayMinutes > 0) {
      percentageDiff = Math.round(((todayMinutes - yesterdayMinutes) / yesterdayMinutes) * 100);
      isIncrease = percentageDiff >= 0;
  } else if (todayMinutes > 0) {
      percentageDiff = 100;
      isIncrease = true;
  }

  const hours = Math.floor(todayMinutes / 60);
  const minutes = todayMinutes % 60;

  // Real Usage Data Calculations
  const totalTracked = Object.values(stats.categoryUsage || {}).reduce((a, b) => a + b, 0) || 1;
  
  const categories = Object.entries(stats.categoryUsage || {})
      .map(([name, mins]) => ({
          name,
          percent: Math.round((mins / totalTracked) * 100),
          color: 'bg-blue-500' // Default
      }))
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 5); // Top 5
  
  // Assign Colors
  const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500'];
  categories.forEach((cat, idx) => cat.color = colors[idx % colors.length]);

  // Device Usage
  const totalDevice = (stats.deviceUsage?.mobile || 0) + (stats.deviceUsage?.desktop || 0) || 1;
  const mobilePercent = Math.round(((stats.deviceUsage?.mobile || 0) / totalDevice) * 100);
  const desktopPercent = Math.round(((stats.deviceUsage?.desktop || 0) / totalDevice) * 100);

  return (
    <div className="p-6 h-full overflow-y-auto">
        <h2 className="text-3xl font-bold text-dark dark:text-white mb-8">Screen Time Analytics</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Main Time Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden flex flex-col justify-between h-64">
                <div className="relative z-10">
                    <p className="opacity-80 font-medium mb-1">Time Spent Today</p>
                    <h1 className="text-6xl font-bold mb-4">{hours}<span className="text-2xl font-normal opacity-70">h</span> {minutes}<span className="text-2xl font-normal opacity-70">m</span></h1>
                    <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                        {isIncrease ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        <span>{Math.abs(percentageDiff)}% vs yesterday</span>
                    </div>
                </div>
                <div className="absolute right-0 bottom-0 w-48 h-48 bg-white/10 rounded-full blur-3xl transform translate-y-1/2 translate-x-1/4"></div>
                
                <div className="mt-auto relative z-10">
                   <p className="text-sm opacity-70 mb-2">Tracking Status</p>
                   <p className="font-bold text-xl flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div> Active Recording</p>
                </div>
            </div>

            {/* Breakdown */}
            <div className="bg-cardbg rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800">
                <h3 className="text-xl font-bold text-dark dark:text-white mb-6">Usage by Category</h3>
                <div className="space-y-6">
                    {categories.length === 0 ? (
                        <p className="text-secondary text-sm">Start using the app to see category breakdown.</p>
                    ) : categories.map(cat => (
                        <div key={cat.name}>
                            <div className="flex justify-between mb-2 text-sm font-bold text-dark dark:text-white">
                                <span>{cat.name}</span>
                                <span>{cat.percent}%</span>
                            </div>
                            <div className="w-full h-3 bg-lightbg dark:bg-gray-800 rounded-full overflow-hidden">
                                <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.percent}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Devices Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-cardbg p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                 <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-dark dark:text-white">
                     <Monitor size={24} />
                 </div>
                 <div className="flex-1">
                     <h4 className="font-bold text-dark dark:text-white">Web Application</h4>
                     <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full mt-2 overflow-hidden">
                         <div className={`h-full bg-blue-500`} style={{ width: `${desktopPercent}%` }}></div>
                     </div>
                 </div>
                 <span className="font-bold text-dark dark:text-white">{desktopPercent}%</span>
            </div>
            
             <div className="bg-cardbg p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                 <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-dark dark:text-white">
                     <Smartphone size={24} />
                 </div>
                 <div className="flex-1">
                     <h4 className="font-bold text-dark dark:text-white">Mobile Web</h4>
                     <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full mt-2 overflow-hidden">
                         <div className={`h-full bg-purple-500`} style={{ width: `${mobilePercent}%` }}></div>
                     </div>
                 </div>
                 <span className="font-bold text-dark dark:text-white">{mobilePercent}%</span>
            </div>
        </div>
    </div>
  );
};
