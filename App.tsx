
import React, { useState, useEffect } from 'react';
import { ViewState, PdfDocument, User, Notification, AppState, UserSettings, UserStats } from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Resources } from './components/Resources';
import { Login } from './components/Login';
import { NotificationsView } from './components/NotificationsView';
import { AboutView } from './components/AboutView';
import { SettingsView } from './components/SettingsView';
import { CalendarView } from './components/CalendarView';
import { PythonIDE } from './components/PythonIDE';
import { StudentsDirectory } from './components/StudentsDirectory';
import { FriendsView } from './components/FriendsView';
import { AchievementsView } from './components/AchievementsView';
import { StreakView } from './components/StreakView';
import { ScreenTimeView } from './components/ScreenTimeView';
import { PyGame } from './components/PyMind'; // Imported from renamed file
import { Gift, Heart } from 'lucide-react';
import { Storage } from './utils/storage';

// Birthday Decoration Component
// 1. Permanent subtle particles
// 2. Full screen explosion of balloons/cakes (bomb style)
const BirthdayDecorations = ({ showExplosion }: { showExplosion: boolean }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      
      {/* Floating Particles (Subtle, always visible) */}
       {[...Array(20)].map((_, i) => (
         <div 
           key={`particle-${i}`} 
           className="absolute w-1 h-1 bg-primary rounded-full animate-ping"
           style={{ 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 3}s`,
              backgroundColor: ['#FFD700', '#FF69B4', '#00BFFF'][Math.floor(Math.random()*3)],
              opacity: 0.6
           }}
         />
      ))}

      {/* Explosion Bomb (Only once) - Scatter randomly from center */}
      {showExplosion && [...Array(50)].map((_, i) => (
         <div 
           key={`bomb-${i}`} 
           className="absolute text-4xl"
           style={{ 
              left: '50%', 
              top: '50%',
              // Random angle and distance
              '--angle': `${Math.random() * 360}deg`,
              '--dist': `${30 + Math.random() * 60}vh`,
              animation: `explode 2s cubic-bezier(0.165, 0.84, 0.44, 1) forwards`,
              animationDelay: `${Math.random() * 0.5}s`,
              opacity: 0
           } as React.CSSProperties}
         >
           {['🎈','🎉','✨','🎂','🎁'][Math.floor(Math.random() * 5)]}
         </div>
      ))}

      <style>{`
        @keyframes explode {
            0% { transform: translate(-50%, -50%) rotate(0deg) scale(0); opacity: 0; }
            10% { opacity: 1; }
            100% { 
                transform: translate(
                    calc(-50% + (cos(var(--angle)) * var(--dist))), 
                    calc(-50% + (sin(var(--angle)) * var(--dist)))
                ) rotate(720deg) scale(1.5); 
                opacity: 0; 
            }
        }
      `}</style>
    </div>
  )
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  
  // Data State
  const [pdfs, setPdfs] = useState<PdfDocument[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [stats, setStats] = useState<UserStats>(Storage.getStats());
  const [settings, setSettings] = useState<UserSettings>(Storage.getSettings());
  const [searchQuery, setSearchQuery] = useState('');
  
  // Birthday State
  const [isBirthday, setIsBirthday] = useState(false);
  const [showBirthdayModal, setShowBirthdayModal] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false);

  // Apply Theme & Dark Mode & UI Scale
  useEffect(() => {
    if (isBirthday) {
       document.documentElement.style.setProperty('--color-primary', '#FF69B4'); // Pink Theme for Birthday
    } else {
       document.documentElement.style.setProperty('--color-primary', settings.themeColor);
    }
    
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.themeColor, settings.darkMode, isBirthday]);

  // Global Search Listener
  useEffect(() => {
      const handleSearch = (e: any) => {
          setSearchQuery(e.detail);
          if (e.detail.length > 0) {
              setCurrentView('resources');
          }
      };
      window.addEventListener('global-search', handleSearch);
      return () => window.removeEventListener('global-search', handleSearch);
  }, []);

  // Check Birthday on Login/Load
  useEffect(() => {
    if (currentUser && currentUser.birthDate) {
      const today = new Date();
      const birth = new Date(currentUser.birthDate);
      if (today.getDate() === birth.getDate() && today.getMonth() === birth.getMonth()) {
        setIsBirthday(true);
        setShowBirthdayModal(true);
        setShowExplosion(true);
        // Hide explosion effect after animation
        setTimeout(() => setShowExplosion(false), 3000);
      } else {
        setIsBirthday(false);
      }
    }
  }, [currentUser]);

  // Load initial data on mount
  useEffect(() => {
    setPdfs(Storage.getPdfs());
    setNotifications(Storage.getNotifications());
    Storage.updateStreak();
    setStats(Storage.getStats());
  }, []);

  // Screen Time Tracker (Accurate Daily Tracking & Categorization)
  useEffect(() => {
    if(appState !== 'main') return;
    const timer = setInterval(() => {
      setStats(prev => {
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        const currentDailyHistory = prev.dailyHistory || {};
        const todayMinutes = (currentDailyHistory[today] || 0) + 1;

        // Breakdown Update
        const isMobile = window.innerWidth < 768;
        const deviceType = isMobile ? 'mobile' : 'desktop';
        const newDeviceUsage = { ...prev.deviceUsage } || { mobile: 0, desktop: 0 };
        newDeviceUsage[deviceType] = (newDeviceUsage[deviceType] || 0) + 1;

        const categoryMap: Record<string, string> = {
            'dashboard': 'Dashboard',
            'resources': 'Resources',
            'python': 'Python IDE',
            'pygame': 'Game',
            'friends': 'Social',
            'students': 'Social',
            'calendar': 'Calendar',
            'screentime': 'Productivity',
            'streak': 'Productivity',
            'achievements': 'Productivity',
            'settings': 'System',
            'notifications': 'System',
            'about': 'System'
        };
        const category = categoryMap[currentView] || 'Other';
        const newCategoryUsage = { ...prev.categoryUsage } || {};
        newCategoryUsage[category] = (newCategoryUsage[category] || 0) + 1;

        const newStats = { 
            ...prev, 
            screenTimeMinutes: prev.screenTimeMinutes + 1,
            dailyHistory: {
                ...currentDailyHistory,
                [today]: todayMinutes
            },
            deviceUsage: newDeviceUsage,
            categoryUsage: newCategoryUsage
        };
        Storage.saveStats(newStats);
        Storage.checkBadges(currentUser!); // Check for badges periodically
        return newStats;
      });
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [appState, currentUser, currentView]);

  // Real-time synchronization Listener
  useEffect(() => {
    const handleStorageChange = () => {
      const latestPdfs = Storage.getPdfs();
      const latestNotifs = Storage.getNotifications();
      setPdfs(latestPdfs);
      if (latestNotifs.length > notifications.length) {
        setUnreadCount(prev => prev + (latestNotifs.length - notifications.length));
      }
      setNotifications(latestNotifs);
      
      if(currentUser) {
          const updatedUser = Storage.getUser(currentUser.id);
          if(updatedUser) setCurrentUser(updatedUser);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage-update', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage-update', handleStorageChange);
    };
  }, [notifications.length, currentUser]);

  // Handle Login Step 1
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setAppState('main'); 
    Storage.registerUser(user);
    
    Storage.addNotification({ 
        id: Date.now().toString(), 
        title: `Welcome, ${user.firstName || user.name}!`, 
        time: 'Now', 
        type: 'success', 
        read: false,
        description: "You have successfully logged in."
    });
  };

  const handleLogout = () => {
      setCurrentUser(null);
      setAppState('login');
      setCurrentView('dashboard');
  };

  const handleUpload = (file: File, details: { subject: string; class: string; section: string }) => {
    if (!currentUser) return;
    const newPdf: PdfDocument = {
      id: Date.now().toString(),
      name: file.name,
      subject: details.subject,
      class: details.class,
      section: details.section,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      sizeBytes: file.size,
      uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      timestamp: Date.now(),
      url: URL.createObjectURL(file),
      uploadedBy: currentUser.firstName || currentUser.name,
      authorAvatar: currentUser.avatar
    };
    Storage.addPdf(newPdf, currentUser);
  };

  const handleDelete = (id: string) => {
    Storage.deletePdf(id);
  };

  // Render Views
  if (appState === 'login') {
    return <Login onLogin={handleLoginSuccess} />;
  }

  if (appState === 'main' && currentUser) {
    const renderContent = () => {
        switch (currentView) {
        case 'dashboard':
            return <Dashboard totalPdfs={pdfs.length} user={currentUser} notifications={notifications} stats={stats} onNavigate={setCurrentView} isBirthday={isBirthday} />;
        case 'resources':
            return <Resources pdfs={pdfs} onUpload={handleUpload} onDelete={handleDelete} currentUser={currentUser} searchQuery={searchQuery} />;
        case 'students':
            return <StudentsDirectory currentUser={currentUser} />;
        case 'friends':
            return <FriendsView currentUser={currentUser} onNavigate={setCurrentView} />;
        case 'calendar':
            return <CalendarView />;
        case 'python':
            return <PythonIDE />;
        case 'pygame':
            return <PyGame />;
        case 'achievements':
            return <AchievementsView currentUser={currentUser} />;
        case 'notifications':
            return <NotificationsView notifications={notifications} />;
        case 'streak':
            return <StreakView />;
        case 'screentime':
            return <ScreenTimeView />;
        case 'about':
            return <AboutView />;
        case 'settings':
            return <SettingsView 
              user={currentUser} 
              onUpdateUser={(u) => { setCurrentUser(u); Storage.registerUser(u); }} 
              onUpdateSettings={setSettings} 
            />;
        default:
            return <Dashboard totalPdfs={pdfs.length} user={currentUser} notifications={notifications} stats={stats} onNavigate={setCurrentView} isBirthday={isBirthday} />;
        }
    };

    return (
        <div 
          className="flex h-screen overflow-hidden font-sans transition-colors duration-300 relative bg-lightbg dark:bg-[#0B1437]"
          style={{ transform: `scale(${settings.uiScale || 1})`, transformOrigin: 'center center' }}
        >
        
        {isBirthday && <BirthdayDecorations showExplosion={showExplosion} />}

        {/* Birthday Card Modal */}
        {showBirthdayModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-500">
             <div className="glass-card rounded-3xl p-10 text-center shadow-2xl relative overflow-hidden max-w-md w-full mx-4 border-8 border-pink-300/50 transform scale-100 hover:scale-105 transition-transform">
                <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-8 py-1 rotate-45 translate-x-8 translate-y-4 shadow-md">
                   SPECIAL DAY
                </div>

                <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6 text-pink-500 animate-bounce shadow-lg ring-4 ring-pink-200">
                   <Gift size={48} />
                </div>
                
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-500 mb-2">Happy Birthday!</h1>
                <h2 className="text-2xl font-bold text-dark dark:text-white mb-2">{currentUser.firstName}!</h2>
                
                <div className="bg-white/50 dark:bg-black/20 p-4 rounded-xl mb-6 backdrop-blur-sm">
                   <p className="text-secondary text-sm italic">
                      "Wishing you a year filled with knowledge, high grades, and endless curiosity. Have a fantastic day!"
                   </p>
                   <div className="flex items-center justify-center gap-2 mt-2 font-bold text-primary text-sm">
                       <Heart size={16} fill="currentColor" />
                       From: The ZenNotes Team
                   </div>
                </div>
                
                <button 
                  onClick={() => setShowBirthdayModal(false)}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:translate-y-[-2px] transition-all"
                >
                   Open My Dashboard 🎈
                </button>
             </div>
          </div>
        )}

        <Sidebar currentView={currentView} onChangeView={setCurrentView} onLogout={handleLogout} />

        <div className="flex-1 flex flex-col h-full relative overflow-y-auto">
            <Header 
              title={currentView} 
              user={currentUser} 
              unreadCount={unreadCount} 
              onNavigate={setCurrentView}
            />
            
            <main className="flex-1 max-w-[1600px] w-full mx-auto relative z-10">
              {renderContent()}
            </main>

            {unreadCount > 0 && currentView !== 'notifications' && (
                <div 
                    className="fixed bottom-4 right-4 bg-dark dark:bg-cardbg text-white dark:text-primary p-4 rounded-xl shadow-2xl animate-bounce cursor-pointer flex items-center gap-3 z-50 border border-gray-700"
                    onClick={() => {
                        setCurrentView('notifications');
                        setUnreadCount(0);
                    }}
                >
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <p className="text-sm font-bold">New activity!</p>
                </div>
            )}
        </div>
        </div>
    );
  }

  return null;
};

export default App;
