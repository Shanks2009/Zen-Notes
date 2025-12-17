
import React, { useEffect, useState } from 'react';
import { User, FriendRequest } from '../types';
import { Storage } from '../utils/storage';
import { UserCheck, UserPlus, X, MessageCircle, Crosshair } from 'lucide-react';

interface FriendsViewProps {
  currentUser: User;
  onNavigate: (view: any) => void;
}

export const FriendsView: React.FC<FriendsViewProps> = ({ currentUser, onNavigate }) => {
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [friends, setFriends] = useState<User[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const loadData = () => {
      const allReqs = Storage.getFriendRequests();
      const allUsers = Storage.getUsers();
      const myReqs = allReqs.filter(r => r.toUserId === currentUser.id && r.status === 'pending');
      setRequests(myReqs);
      const friendIds = currentUser.friends || [];
      const myFriends = allUsers.filter(u => friendIds.includes(u.id));
      setFriends(myFriends);
      setUsers(allUsers);
  };

  useEffect(() => {
      loadData();
      window.addEventListener('local-storage-update', loadData);
      return () => window.removeEventListener('local-storage-update', loadData);
  }, []);

  const handleAccept = (reqId: string) => {
      Storage.acceptFriendRequest(reqId);
  };

  return (
    <div className="p-6 h-full flex flex-col gap-8 overflow-y-auto">
        
        {/* Friend Requests Section */}
        {requests.length > 0 && (
            <div className="glass-card p-6 border border-primary/20">
                <h3 className="text-xl font-black uppercase font-display mb-4 flex items-center gap-2 text-primary">
                    <UserPlus /> Connection Requests
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {requests.map(req => {
                        const sender = users.find(u => u.id === req.fromUserId);
                        if(!sender) return null;
                        return (
                            <div key={req.id} className="flex items-center gap-4 border border-gray-200 dark:border-gray-700 p-4 relative bg-lightbg dark:bg-gray-800/50 rounded-xl">
                                <img src={sender.avatar} className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-600" />
                                <div className="flex-1">
                                    <h4 className="font-bold uppercase font-mono text-dark dark:text-white">{sender.name}</h4>
                                    <p className="text-xs font-mono text-secondary">{sender.studentClass}</p>
                                </div>
                                <button onClick={() => handleAccept(req.id)} className="bg-primary text-white px-4 py-2 text-xs font-bold uppercase hover:bg-primary/80 rounded-lg transition-colors">Confirm</button>
                            </div>
                        )
                    })}
                </div>
            </div>
        )}

        {/* My Friends Section */}
        <div className="flex-1">
             <div className="flex justify-between items-center mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">
                <h3 className="text-xl font-black uppercase font-display flex items-center gap-2 text-dark dark:text-white">
                    <UserCheck className="text-primary" /> Network ({friends.length})
                </h3>
                <button onClick={() => onNavigate('students')} className="bg-white dark:bg-slate-800 text-dark dark:text-white border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs font-bold uppercase font-mono rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">Expand Network</button>
             </div>

             {friends.length === 0 ? (
                 <div className="text-center py-20 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl">
                     <Crosshair size={48} className="mx-auto mb-4 opacity-50 text-secondary" />
                     <p className="font-mono uppercase opacity-70 text-secondary">No connections established.</p>
                 </div>
             ) : (
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                     {friends.map(friend => (
                         <div key={friend.id} className="glass-card p-6 flex flex-col items-center text-center shadow-sm hover:shadow-lg transition-all group border border-transparent hover:border-primary/20">
                             <div className="relative mb-3">
                                 <img src={friend.avatar} className="w-20 h-20 rounded-full group-hover:scale-105 transition-all border-4 border-lightbg dark:border-gray-700 object-cover" />
                                 <div className={`absolute -bottom-1 -right-1 w-4 h-4 border-2 border-white dark:border-gray-800 rounded-full ${friend.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                             </div>
                             <h4 className="font-bold text-lg uppercase font-display text-dark dark:text-white">{friend.name}</h4>
                             <p className="text-xs font-mono mb-4 uppercase text-secondary">{friend.studentClass}</p>
                             <button className="w-full bg-lightbg dark:bg-gray-800 hover:bg-primary hover:text-white transition-colors py-2 text-xs font-bold uppercase flex items-center justify-center gap-2 rounded-lg text-secondary">
                                 <MessageCircle size={14} /> Open Comm
                             </button>
                         </div>
                     ))}
                 </div>
             )}
        </div>
    </div>
  );
};
