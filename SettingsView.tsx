
import React, { useState, useRef } from 'react';
import { User, UserSettings } from '../types';
import { Storage } from '../utils/storage';
import { 
  User as UserIcon, Palette, Bell, Lock, Save, Camera, 
  Moon, Monitor, Zap, Globe, Clock, Shield,
  Mail, Volume2, Calendar, ZoomIn
} from 'lucide-react';

interface SettingsViewProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onUpdateSettings: (settings: UserSettings) => void;
}

const CLASSES = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'College Year 1', 'College Year 2', 'College Year 3', 'College Year 4'];
const SECTIONS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export const SettingsView: React.FC<SettingsViewProps> = ({ user, onUpdateUser, onUpdateSettings }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'appearance' | 'notifications' | 'privacy'>('profile');
  const [settings, setSettings] = useState<UserSettings>(Storage.getSettings());
  
  // Profile Form State
  const [formData, setFormData] = useState({
    firstName: user.firstName || user.name.split(' ')[0],
    lastName: user.lastName || '',
    email: user.email || '',
    birthDate: user.birthDate || '',
    studentClass: user.studentClass || CLASSES[0],
    section: user.section || SECTIONS[0]
  });
  
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const colors = [
    { name: 'Royal Blue', value: '#4318FF' },
    { name: 'Emerald', value: '#10B981' },
    { name: 'Rose', value: '#F43F5E' },
    { name: 'Violet', value: '#8B5CF6' },
    { name: 'Amber', value: '#F59E0B' },
    { name: 'Cyan', value: '#06B6D4' },
  ];

  const handleUpdateSetting = (key: keyof UserSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onUpdateSettings(newSettings);
    Storage.saveSettings(newSettings);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ 
      ...user, 
      ...formData, 
      name: `${formData.firstName} ${formData.lastName}` 
    });
    setMessage('Profile saved successfully');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newAvatar = reader.result as string;
        onUpdateUser({ ...user, avatar: newAvatar });
        setMessage('Avatar updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-3 px-6 py-4 w-full transition-colors text-left font-medium rounded-xl
        ${activeTab === id 
          ? 'bg-primary text-white shadow-lg shadow-primary/30' 
          : 'text-secondary hover:bg-lightbg dark:hover:bg-gray-800 dark:text-gray-300'}`}
    >
      <Icon size={20} />
      {label}
    </button>
  );

  const Toggle = ({ label, desc, checked, onChange, icon: Icon }: any) => (
    <div className="flex items-center justify-between p-4 bg-lightbg dark:bg-gray-800 rounded-2xl border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-colors">
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center text-primary shadow-sm">
             <Icon size={20} />
          </div>
          <div>
             <h4 className="font-bold text-dark dark:text-white">{label}</h4>
             <p className="text-xs text-secondary">{desc}</p>
          </div>
       </div>
       <button 
         onClick={() => onChange(!checked)}
         className={`w-12 h-6 rounded-full relative transition-colors ${checked ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}
       >
         <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${checked ? 'left-7' : 'left-1'}`} />
       </button>
    </div>
  );

  return (
    <div className="p-6 pt-2 h-[calc(100vh-140px)] overflow-y-auto">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Tabs */}
        <div className="space-y-2">
           <div className="bg-cardbg rounded-3xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
             <TabButton id="profile" label="My Profile" icon={UserIcon} />
             <TabButton id="appearance" label="Appearance" icon={Palette} />
             <TabButton id="notifications" label="Notifications" icon={Bell} />
             <TabButton id="privacy" label="Privacy & Security" icon={Shield} />
           </div>
           
           {/* Profile Preview Mini Card */}
           <div className="bg-cardbg rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 text-center">
              <img src={user.avatar} className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-lightbg dark:border-gray-700 object-cover" />
              <h3 className="font-bold text-dark dark:text-white">{user.name}</h3>
              <p className="text-xs text-secondary">{user.studentClass ? `${user.studentClass} - ${user.section}` : user.role}</p>
           </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-cardbg rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 min-h-[600px]">
             
             <div className="mb-8 flex justify-between items-center">
               <h2 className="text-2xl font-bold text-dark dark:text-white capitalize">{activeTab} Settings</h2>
               {message && <span className="text-green-500 text-sm font-bold bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full animate-pulse">{message}</span>}
             </div>

             {/* Profile Tab */}
             {activeTab === 'profile' && (
               <form onSubmit={handleSaveProfile} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <div className="flex items-center gap-6 mb-8">
                     <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                        <img src={user.avatar} className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-md" />
                        <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <Camera className="text-white" />
                        </div>
                        <input 
                           type="file" 
                           ref={fileInputRef} 
                           onChange={handleAvatarChange} 
                           className="hidden" 
                           accept="image/*"
                        />
                     </div>
                     <div>
                        <h3 className="font-bold text-lg dark:text-white">Change Avatar</h3>
                        <p className="text-sm text-secondary">Click the image to upload a new photo from your device.</p>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                     <div>
                        <label className="text-sm font-bold text-secondary mb-2 block">First Name</label>
                        <input type="text" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none dark:text-white" />
                     </div>
                     <div>
                        <label className="text-sm font-bold text-secondary mb-2 block">Last Name</label>
                        <input type="text" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none dark:text-white" />
                     </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="text-sm font-bold text-secondary mb-2 block">Email Address</label>
                        <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none dark:text-white" />
                    </div>
                     <div>
                        <label className="text-sm font-bold text-secondary mb-2 block">Birthday</label>
                        <div className="relative">
                          <input type="date" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none dark:text-white" />
                          <Calendar size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none" />
                        </div>
                    </div>
                  </div>

                   <div className="grid grid-cols-2 gap-6">
                     <div>
                        <label className="text-sm font-bold text-secondary mb-2 block">Class/Year</label>
                        <select 
                           value={formData.studentClass} 
                           onChange={e => setFormData({...formData, studentClass: e.target.value})} 
                           className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none dark:text-white appearance-none"
                        >
                            {CLASSES.map(cls => <option key={cls} value={cls}>{cls}</option>)}
                        </select>
                     </div>
                     <div>
                        <label className="text-sm font-bold text-secondary mb-2 block">Section</label>
                        <select 
                           value={formData.section} 
                           onChange={e => setFormData({...formData, section: e.target.value})} 
                           className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none dark:text-white appearance-none"
                        >
                           {SECTIONS.map(sec => <option key={sec} value={sec}>{sec}</option>)}
                        </select>
                     </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                     <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center gap-2">
                        <Save size={18} /> Save Changes
                     </button>
                  </div>
               </form>
             )}

             {/* Appearance Tab */}
             {activeTab === 'appearance' && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <Toggle 
                        label="Dark Mode" 
                        desc="Easier on the eyes at night" 
                        checked={settings.darkMode} 
                        onChange={(v: boolean) => handleUpdateSetting('darkMode', v)} 
                        icon={Moon} 
                     />
                     <Toggle 
                        label="Compact Mode" 
                        desc="Show more content on screen" 
                        checked={settings.compactMode} 
                        onChange={(v: boolean) => handleUpdateSetting('compactMode', v)} 
                        icon={Monitor} 
                     />
                      <Toggle 
                        label="Reduce Motion" 
                        desc="Minimize animation effects" 
                        checked={settings.reduceMotion} 
                        onChange={(v: boolean) => handleUpdateSetting('reduceMotion', v)} 
                        icon={Zap} 
                     />
                  </div>

                  <div className="p-6 bg-lightbg dark:bg-gray-800 rounded-2xl">
                     <div className="flex items-center gap-2 mb-4">
                        <ZoomIn size={20} className="text-primary" />
                        <h4 className="font-bold text-dark dark:text-white">Interface Zoom</h4>
                     </div>
                     <div className="flex items-center gap-4">
                         <span className="text-sm font-bold text-secondary">80%</span>
                         <input 
                            type="range" 
                            min="0.8" 
                            max="1.2" 
                            step="0.1" 
                            value={settings.uiScale || 1}
                            onChange={(e) => handleUpdateSetting('uiScale', parseFloat(e.target.value))}
                            className="flex-1 accent-primary"
                         />
                         <span className="text-sm font-bold text-secondary">120%</span>
                     </div>
                     <p className="text-xs text-center mt-2 text-secondary font-mono">Current: {(settings.uiScale || 1) * 100}%</p>
                  </div>

                  <div className="p-6 bg-lightbg dark:bg-gray-800 rounded-2xl">
                     <div className="flex items-center gap-2 mb-4">
                        <Palette size={20} className="text-primary" />
                        <h4 className="font-bold text-dark dark:text-white">Accent Color</h4>
                     </div>
                     <div className="flex gap-4 flex-wrap">
                        {colors.map(color => (
                            <button
                                key={color.value}
                                onClick={() => handleUpdateSetting('themeColor', color.value)}
                                className={`w-12 h-12 rounded-full transition-transform hover:scale-110 flex items-center justify-center shadow-sm ${settings.themeColor === color.value ? 'ring-4 ring-offset-2 ring-gray-300 dark:ring-gray-600' : ''}`}
                                style={{ backgroundColor: color.value }}
                            >
                                {settings.themeColor === color.value && <Check className="text-white" />}
                            </button>
                        ))}
                     </div>
                  </div>
               </div>
             )}

             {/* Notifications Tab */}
             {activeTab === 'notifications' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                   <Toggle label="Push Notifications" desc="Receive alerts on your device" checked={settings.notificationsEnabled} onChange={(v: boolean) => handleUpdateSetting('notificationsEnabled', v)} icon={Bell} />
                   <Toggle label="Email Digest" desc="Weekly summary of activity" checked={settings.emailNotifications} onChange={(v: boolean) => handleUpdateSetting('emailNotifications', v)} icon={Mail} />
                   <Toggle label="Sound Effects" desc="Play sounds for new messages" checked={settings.soundEnabled} onChange={(v: boolean) => handleUpdateSetting('soundEnabled', v)} icon={Volume2} />
                </div>
             )}
             
             {/* Privacy Tab */}
             {activeTab === 'privacy' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <Toggle label="Private Profile" desc="Hide activity from public" checked={settings.privacyMode} onChange={(v: boolean) => handleUpdateSetting('privacyMode', v)} icon={Lock} />
                    <Toggle label="Online Status" desc="Let others see when you're online" checked={settings.onlineStatus} onChange={(v: boolean) => handleUpdateSetting('onlineStatus', v)} icon={Globe} />
                    <Toggle label="Read Receipts" desc="Show when you've read messages" checked={settings.readReceipts} onChange={(v: boolean) => handleUpdateSetting('readReceipts', v)} icon={Check} />
                   
                   <div className="p-6 bg-lightbg dark:bg-gray-800 rounded-2xl mt-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Clock size={20} className="text-primary" />
                        <h4 className="font-bold text-dark dark:text-white">Auto-Lock Session</h4>
                     </div>
                     <input type="range" min="1" max="60" value={settings.autoLockMinutes} onChange={(e) => handleUpdateSetting('autoLockMinutes', parseInt(e.target.value))} className="w-full accent-primary" />
                     <div className="text-right text-sm text-secondary font-bold mt-2">{settings.autoLockMinutes} minutes</div>
                   </div>
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Check = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
