
import React, { useEffect, useState, useRef } from 'react';
import { User, Notification, UserStats, CalendarEvent } from '../types';
import { Storage } from '../utils/storage';
import { Users, Clock, Calendar, Zap, BookOpen, Activity, ArrowRight, Star } from 'lucide-react';

interface DashboardProps {
  totalPdfs: number;
  user: User;
  notifications: Notification[];
  stats: UserStats;
  onNavigate: (view: any) => void;
  isBirthday?: boolean; // New prop
}

// Custom Cute Robot Avatar Component
const CuteBotAvatar = ({ gender, isBirthday }: { gender: 'male' | 'female', isBirthday?: boolean }) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const [look, setLook] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!svgRef.current) return;
            const rect = svgRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            // Calculate looking direction (limited range)
            const deltaX = (e.clientX - centerX) / window.innerWidth;
            const deltaY = (e.clientY - centerY) / window.innerHeight;
            
            setLook({ 
                x: Math.max(-10, Math.min(10, deltaX * 20)), 
                y: Math.max(-5, Math.min(5, deltaY * 15)) 
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const isGirl = gender === 'female';
    // Colors
    const primaryColor = isGirl ? '#F472B6' : '#60A5FA'; // Pink vs Blue
    const accentColor = isGirl ? '#FBCFE8' : '#DBEAFE'; 
    const eyeColor = isGirl ? 'url(#eyeGradientGirl)' : 'url(#eyeGradientBoy)';

    // Happy Mouth Path
    const normalMouth = "M95,110 Q100,113 105,110";
    const birthdayMouth = "M90,110 Q100,125 110,110"; // Bigger smile

    return (
        <svg ref={svgRef} viewBox="0 0 200 200" className="w-56 h-56 drop-shadow-2xl filter hover:brightness-110 transition-all duration-300">
            <defs>
                <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#F3F4F6" />
                </linearGradient>
                <linearGradient id="screenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1F2937" />
                    <stop offset="100%" stopColor="#111827" />
                </linearGradient>
                <linearGradient id="eyeGradientBoy" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
                 <linearGradient id="eyeGradientGirl" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F472B6" />
                    <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
            </defs>

            {/* Float Animation Group */}
            <g className="animate-bounce" style={{ animationDuration: '3s' }}>
                
                {/* Headphones Band */}
                <path d="M40,100 C40,40 160,40 160,100" fill="none" stroke={primaryColor} strokeWidth="12" strokeLinecap="round" />

                {/* Left Ear/Headphone */}
                <g transform="translate(30, 90)">
                    {isGirl ? (
                        // Cat Ear Shape
                        <path d="M0,20 L15,-10 L30,20 Z" fill={primaryColor} />
                    ) : null}
                    <rect x="0" y="0" width="20" height="40" rx="6" fill={primaryColor} />
                    <circle cx="10" cy="20" r="6" fill="white" opacity="0.5" className="animate-pulse" />
                </g>

                {/* Right Ear/Headphone */}
                <g transform="translate(150, 90)">
                     {isGirl ? (
                        <path d="M0,20 L15,-10 L30,20 Z" fill={primaryColor} />
                    ) : null}
                    <rect x="0" y="0" width="20" height="40" rx="6" fill={primaryColor} />
                    <circle cx="10" cy="20" r="6" fill="white" opacity="0.5" className="animate-pulse" />
                </g>

                {/* Birthday Hat (Behind head logic actually works better in front for 2D, but let's place it on top) */}
                {isBirthday && (
                     <g transform="translate(75, 5) rotate(-10)">
                        <polygon points="25,0 0,50 50,50" fill="#FF5252" />
                        <circle cx="25" cy="0" r="5" fill="#FFEB3B" />
                        <circle cx="10" cy="40" r="3" fill="#FFF" opacity="0.5" />
                        <circle cx="35" cy="20" r="4" fill="#FFF" opacity="0.5" />
                     </g>
                )}

                {/* Head Body */}
                <rect x="50" y="50" width="100" height="90" rx="35" fill="url(#bodyGradient)" />
                
                {/* Face Screen */}
                <rect x="60" y="70" width="80" height="55" rx="20" fill="url(#screenGradient)" />
                
                {/* Face Content (Moves with Cursor) */}
                <g transform={`translate(${look.x}, ${look.y})`}>
                    {/* Left Eye */}
                    <ellipse cx="80" cy="95" rx="10" ry="14" fill={eyeColor} />
                    <circle cx="84" cy="90" r="3" fill="white" opacity="0.8" />
                    
                    {/* Right Eye */}
                    <ellipse cx="120" cy="95" rx="10" ry="14" fill={eyeColor} />
                    <circle cx="124" cy="90" r="3" fill="white" opacity="0.8" />

                    {/* Mouth */}
                    <path d={isBirthday ? birthdayMouth : normalMouth} fill="none" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" />
                    
                    {/* Cheeks (Blush) */}
                    <circle cx="70" cy="105" r="4" fill={primaryColor} opacity="0.3" />
                    <circle cx="130" cy="105" r="4" fill={primaryColor} opacity="0.3" />
                </g>

                {/* Reflection on Head */}
                <path d="M70,55 Q100,55 130,55" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" opacity="0.4" />

                {/* Antenna (Boy only) */}
                {!isGirl && (
                    <g>
                        <line x1="100" y1="50" x2="100" y2="30" stroke="#9CA3AF" strokeWidth="4" />
                        <circle cx="100" cy="30" r="5" fill={primaryColor} className="animate-pulse" />
                    </g>
                )}

                {/* Birthday Cake (Held in hands) */}
                {isBirthday && (
                    <g transform="translate(60, 140)">
                         {/* Plate */}
                         <ellipse cx="40" cy="25" rx="35" ry="8" fill="#E0E0E0" />
                         {/* Cake Base */}
                         <rect x="15" y="5" width="50" height="20" fill="#8D6E63" />
                         <rect x="15" y="5" width="50" height="5" fill="#F48FB1" /> {/* Icing */}
                         {/* Candles */}
                         <rect x="25" y="-5" width="2" height="10" fill="#FFEB3B" />
                         <circle cx="26" cy="-7" r="2" fill="#FF5722" className="animate-pulse" />
                         
                         <rect x="40" y="-5" width="2" height="10" fill="#2196F3" />
                         <circle cx="41" cy="-7" r="2" fill="#FF5722" className="animate-pulse" />

                         <rect x="55" y="-5" width="2" height="10" fill="#4CAF50" />
                         <circle cx="56" cy="-7" r="2" fill="#FF5722" className="animate-pulse" />
                    </g>
                )}
            </g>
            
            {/* Shadow */}
            <ellipse cx="100" cy="160" rx="40" ry="5" fill="#000" opacity="0.1" />
        </svg>
    );
};

export const Dashboard: React.FC<DashboardProps> = ({ totalPdfs, user, notifications, stats, onNavigate, isBirthday }) => {
  const [schedule, setSchedule] = useState<CalendarEvent[]>([]);
  
  useEffect(() => {
     const allEvents = Storage.getEvents();
     const today = new Date().toISOString().split('T')[0];
     const todayEvents = allEvents
        .filter(e => e.date === today)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));
     setSchedule(todayEvents);
  }, []);

  const hours = Math.floor(stats.screenTimeMinutes / 60);
  const minutes = stats.screenTimeMinutes % 60;
  const screenTimeStr = `${hours}h ${minutes}m`;

  const DashCard = ({ title, value, icon: Icon, onClick, subText, color }: any) => (
      <div 
        onClick={onClick}
        className="glass-card p-6 cursor-pointer group relative transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 overflow-hidden"
      >
          <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}-500/10 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-${color}-500/20`}></div>
          
          <div className="flex justify-between items-start mb-6 relative z-10">
              <div className={`p-3.5 rounded-2xl bg-${color}-500/10 text-${color}-600 dark:text-${color}-400 group-hover:scale-110 transition-transform`}>
                  <Icon size={24} />
              </div>
              <div className="bg-white/50 dark:bg-black/20 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight size={16} className={`text-${color}-500`} />
              </div>
          </div>
          
          <div className="relative z-10">
              <h3 className="text-3xl font-black text-dark dark:text-white mb-1 tracking-tight">{value}</h3>
              <p className="font-bold text-sm text-secondary uppercase tracking-wide mb-1">{title}</p>
              <p className={`text-xs font-medium text-${color}-500`}>{subText}</p>
          </div>
      </div>
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 p-6">
      
      {/* Left Column */}
      <div className="xl:col-span-2 flex flex-col gap-8">
        
        {/* Hero Banner */}
        <div className="glass-card p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border-none bg-gradient-to-r from-violet-500/10 to-blue-500/10 dark:from-violet-900/20 dark:to-blue-900/20">
          <div className="relative z-10 text-left space-y-4">
             <div className="inline-flex items-center gap-2 bg-white/80 dark:bg-black/30 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                System Online
             </div>
             
             <h2 className="text-4xl md:text-5xl font-black text-dark dark:text-white tracking-tight leading-tight">
                {isBirthday ? 'Happy Birthday,' : 'Hello,'} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">{user.firstName}</span>!
             </h2>
             
             <p className="text-secondary font-medium max-w-md">
               You have <strong className="text-dark dark:text-white">{schedule.length} tasks</strong> pending today. Your learning streak is on fire!
             </p>

             <div className="flex gap-3 pt-2">
                <button onClick={() => onNavigate('calendar')} className="px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors">
                    View Schedule
                </button>
                <button onClick={() => onNavigate('streak')} className="px-6 py-2.5 bg-white dark:bg-slate-800 text-dark dark:text-white rounded-xl font-bold text-sm shadow-sm hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                    Check Streak
                </button>
             </div>
          </div>
          
          {/* Cute Robot Avatar */}
          <div className="relative transform hover:scale-105 transition-transform duration-500">
              <div className="absolute inset-0 bg-primary/30 blur-[60px] rounded-full"></div>
              <CuteBotAvatar gender={user.gender || 'male'} isBirthday={isBirthday} />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           <DashCard title="Screen Time" value={screenTimeStr} icon={Clock} onClick={() => onNavigate('screentime')} subText="Daily Usage" color="blue" />
           <DashCard title="Network" value={stats.activeStudents} icon={Activity} onClick={() => onNavigate('students')} subText="Active Peers" color="green" />
           <DashCard title="Library" value={totalPdfs} icon={BookOpen} onClick={() => onNavigate('resources')} subText="Resources" color="purple" />
           <DashCard title="Streak" value={stats.streakDays} icon={Zap} onClick={() => onNavigate('streak')} subText="Keep it up!" color="orange" />
        </div>

        {/* Schedule */}
        <div className="glass-card p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-dark dark:text-white flex items-center gap-2">
                   <Calendar className="text-primary" size={24} /> Today's Mission
                </h3>
                <span onClick={() => onNavigate('calendar')} className="text-sm font-bold text-primary cursor-pointer hover:underline">View Calendar</span>
            </div>
            
            {schedule.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center bg-white/50 dark:bg-black/20 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-3">
                        <Star className="text-gray-400" />
                    </div>
                    <p className="font-bold text-dark dark:text-white">No tasks scheduled</p>
                    <p className="text-sm text-secondary">Time to relax or learn something new!</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {schedule.map((evt, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 dark:bg-black/20 border border-gray-100 dark:border-gray-800 hover:border-primary/30 transition-all group">
                             <div className="px-3 py-1.5 bg-lightbg dark:bg-gray-800 rounded-lg font-mono text-sm font-bold text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                 {evt.startTime}
                             </div>
                             <div className="flex-1">
                                 <h4 className="font-bold text-dark dark:text-white">{evt.title}</h4>
                                 <span className="text-xs font-bold text-secondary uppercase tracking-wider">{evt.type}</span>
                             </div>
                             <div className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-primary transition-colors"></div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>

      {/* Right Column */}
      <div className="flex flex-col gap-8">
        <div className="glass-card p-0 flex-1 min-h-[400px] flex flex-col overflow-hidden">
            <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-lightbg/30 dark:bg-black/20 flex justify-between items-center">
                <h3 className="font-bold text-dark dark:text-white flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    System Logs
                </h3>
                <span className="text-xs font-bold bg-white dark:bg-gray-800 px-2 py-1 rounded text-secondary">{notifications.length} new</span>
            </div>
            
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                {notifications.slice(0, 6).map(n => (
                    <div key={n.id} className="p-4 rounded-2xl bg-lightbg/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 group cursor-pointer">
                        <div className="flex justify-between items-start mb-1">
                           <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${
                               n.type === 'alert' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 
                               n.type === 'success' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' :
                               'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                           }`}>
                              {n.type}
                           </span>
                           <span className="text-xs font-medium text-secondary">{n.time}</span>
                        </div>
                        <p className="font-bold text-sm text-dark dark:text-white leading-snug">{n.title}</p>
                    </div>
                ))}
                {notifications.length === 0 && (
                    <div className="text-center py-10 text-secondary text-sm">All clear! No new notifications.</div>
                )}
            </div>
            <button onClick={() => onNavigate('notifications')} className="p-4 text-center font-bold text-sm text-primary hover:bg-lightbg dark:hover:bg-gray-800 transition-colors border-t border-gray-100 dark:border-gray-800">
                View All Activity
            </button>
        </div>
      </div>
    </div>
  );
};
