
import React, { useEffect, useState } from 'react';
import { User } from '../types';
import { Storage } from '../utils/storage';
import { Search, UserPlus, Check, Trophy, Globe } from 'lucide-react';

interface StudentsDirectoryProps {
  currentUser: User;
}

export const StudentsDirectory: React.FC<StudentsDirectoryProps> = ({ currentUser }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  
  useEffect(() => {
     const loadUsers = () => {
         const allUsers = Storage.getUsers();
         const sorted = [...allUsers].sort((a, b) => (b.xp || 0) - (a.xp || 0));
         setUsers(sorted);
     };
     loadUsers();
     window.addEventListener('local-storage-update', loadUsers);
     return () => window.removeEventListener('local-storage-update', loadUsers);
  }, [currentUser.id]);

  const handleConnect = (targetId: string) => {
      Storage.sendFriendRequest(currentUser.id, targetId);
  };
  
  const filteredUsers = users.filter(u => 
      u.id !== currentUser.id && (
      u.name.toLowerCase().includes(search.toLowerCase()) || 
      u.studentClass?.toLowerCase().includes(search.toLowerCase()))
  );

  const topStudents = users.slice(0, 3);

  return (
    <div className="p-6 h-full flex flex-col gap-8">
       
       {/* Leaderboard Top 3 */}
       <div className="grid grid-cols-3 gap-4 mb-4">
           {topStudents.map((u, i) => (
               <div key={u.id} className={`glass-card rounded-2xl p-6 text-center border relative overflow-hidden ${i === 0 ? 'border-primary shadow-glow' : 'border-slate-200 dark:border-slate-700'}`}>
                   {i === 0 && <div className="absolute top-0 left-0 w-full bg-primary text-white text-xs font-bold py-1">#1 LEADER</div>}
                   <div className="relative inline-block mb-3">
                       <img src={u.avatar} className={`w-20 h-20 rounded-full object-cover border-4 ${i===0?'border-primary':i===1?'border-slate-400':'border-orange-400'}`} />
                   </div>
                   <h3 className="font-bold text-dark dark:text-white truncate">{u.name}</h3>
                   <p className="text-primary font-bold text-sm font-mono">{u.xp || 0} XP</p>
               </div>
           ))}
       </div>

       {/* Directory Header */}
       <div className="flex flex-col md:flex-row justify-between items-center gap-4">
           <h2 className="text-2xl font-bold text-dark dark:text-white flex items-center gap-2">
               <Globe className="text-primary" /> Global Directory
           </h2>
           <div className="relative w-full md:w-80">
               <Search className="absolute left-3 top-3 text-secondary" size={18} />
               <input 
                  type="text" 
                  placeholder="Search students..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900/50 pl-10 pr-4 py-3 rounded-xl outline-none border border-slate-200 dark:border-slate-700 focus:border-primary shadow-sm text-dark dark:text-white"
               />
           </div>
       </div>

       {/* List */}
       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto pb-4 flex-1">
           {filteredUsers.length === 0 ? (
               <p className="col-span-3 text-center text-secondary py-10">No students found matching your search.</p>
           ) : (
               filteredUsers.map(user => {
                   const isFriend = (currentUser.friends || []).includes(user.id);
                   const hasRequested = Storage.getFriendRequests().some(r => r.fromUserId === currentUser.id && r.toUserId === user.id && r.status === 'pending');

                   return (
                   <div key={user.id} className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-700 flex items-center gap-4 hover:border-primary/50 transition-all group">
                       <div className="relative">
                           <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                           <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-white dark:border-slate-900 rounded-full ${user.isOnline ? 'bg-green-500' : 'bg-slate-600'}`}></div>
                       </div>
                       
                       <div className="flex-1 min-w-0">
                           <h3 className="font-bold text-dark dark:text-white truncate text-lg">{user.name}</h3>
                           <p className="text-xs text-secondary mb-1 uppercase font-bold tracking-wider">{user.studentClass || 'Student'}</p>
                           <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                               <Trophy size={12} className="text-yellow-500" /> {user.xp || 0} XP
                           </div>
                       </div>
                       
                       <div className="flex flex-col gap-2">
                           {isFriend ? (
                               <button className="w-8 h-8 flex items-center justify-center bg-green-500/20 text-green-500 rounded-full cursor-default" title="Friend">
                                   <Check size={16} />
                               </button>
                           ) : hasRequested ? (
                               <button className="w-8 h-8 flex items-center justify-center bg-slate-200 dark:bg-slate-700 text-slate-400 rounded-full cursor-default" title="Request Sent">
                                   <UserPlus size={16} />
                               </button>
                           ) : (
                               <button 
                                 onClick={() => handleConnect(user.id)}
                                 className="w-8 h-8 flex items-center justify-center bg-primary text-white hover:bg-primary/80 rounded-full shadow-lg transition-colors" 
                                 title="Connect"
                               >
                                   <UserPlus size={16} />
                               </button>
                           )}
                       </div>
                   </div>
                   );
               })
           )}
       </div>
    </div>
  );
};
