import React, { useState, useEffect, useRef } from 'react';
import { User, ChatMessage } from '../types';
import { Storage } from '../utils/storage';
import { Send, MoreVertical, Phone, Video, Search, Smile, Paperclip } from 'lucide-react';

interface ChatViewProps {
  currentUser: User;
}

const EMOJIS = ['😀','😂','😍','😭','😡','👍','👎','🎉','🔥','❤️','👀','✅'];

export const ChatView: React.FC<ChatViewProps> = ({ currentUser }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  
  // Get wallpaper from settings or default
  const settings = Storage.getSettings();
  const wallpaper = settings.chatWallpaper || '#F8F9FE'; // Simple color for now, can be image url

  useEffect(() => {
    // Load initial messages & Users
    setMessages(Storage.getMessages());
    setUsers(Storage.getUsers());

    const handleStorageChange = () => {
      setMessages(Storage.getMessages());
      setUsers(Storage.getUsers());
    };
    window.addEventListener('local-storage-update', handleStorageChange);
    return () => window.removeEventListener('local-storage-update', handleStorageChange);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      senderName: currentUser.firstName || currentUser.name,
      senderAvatar: currentUser.avatar,
      text: inputText,
      timestamp: Date.now(),
      isMe: true
    };

    Storage.addMessage(newMessage);
    setInputText('');
    setShowEmoji(false);
  };

  const addEmoji = (emoji: string) => {
      setInputText(prev => prev + emoji);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex rounded-3xl overflow-hidden shadow-sm bg-cardbg border border-gray-100 dark:border-gray-800 m-6 mt-2 mecha-card">
      
      {/* Sidebar List */}
      <div className="w-80 border-r border-gray-100 dark:border-gray-800 hidden md:flex flex-col bg-cardbg">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-lightbg/50 dark:bg-gray-800/50">
           <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-dark dark:text-white">Chats</h2>
              <div className="flex gap-2">
                 <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full text-secondary"><MoreVertical size={20}/></button>
              </div>
           </div>
           <div className="relative">
             <Search size={16} className="absolute left-3 top-3 text-secondary" />
             <input 
               type="text" 
               placeholder="Search..." 
               className="w-full bg-white dark:bg-gray-900 pl-10 pr-4 py-2 rounded-xl text-sm outline-none dark:text-white border border-transparent focus:border-primary/50 transition-colors"
             />
           </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
           {/* Mock Group */}
           <div className="flex items-center gap-3 p-4 bg-primary/10 border-l-4 border-primary cursor-pointer hover:bg-primary/20 transition-colors">
              <div className="relative">
                 <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                    GP
                 </div>
              </div>
              <div className="flex-1 min-w-0">
                 <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-dark dark:text-white text-sm truncate">Class Group: {currentUser.studentClass || 'General'}</h4>
                    <span className="text-[10px] text-green-500 font-bold">12:30 PM</span>
                 </div>
                 <p className="text-secondary text-xs truncate">Click to open chat...</p>
              </div>
           </div>

           {/* Real Users from Storage */}
           {users.length > 0 ? users.filter(u => u.id !== currentUser.id).map(u => (
             <div key={u.id} className="flex items-center gap-3 p-4 hover:bg-lightbg dark:hover:bg-gray-800 cursor-pointer transition-colors border-b border-gray-50 dark:border-gray-800/50">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700">
                   <img src={u.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                   <h4 className="font-bold text-dark dark:text-white text-sm">{u.firstName} {u.lastName}</h4>
                   <p className="text-secondary text-xs truncate">{u.studentClass} • {u.section}</p>
                </div>
             </div>
           )) : (
             <div className="p-4 text-center text-xs text-secondary italic">No other users registered yet.</div>
           )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative" style={{ backgroundColor: '#efe7dd' /* WhatsApp default beige-ish */ }}>
        {/* Chat Wallpaper Overlay (if customized) */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
             style={{ 
                 backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', // Generic whatsapp pattern
                 backgroundSize: '400px'
             }}>
        </div>
        
        {/* Chat Header */}
        <div className="p-3 bg-cardbg border-b border-gray-100 dark:border-gray-800 flex justify-between items-center z-10 shadow-sm">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                 GP
              </div>
              <div className="cursor-pointer">
                 <h3 className="font-bold text-dark dark:text-white leading-tight">Class Group: {currentUser.studentClass}</h3>
                 <p className="text-xs text-secondary truncate">You, {users.map(u => u.firstName).join(', ')}...</p>
              </div>
           </div>
           <div className="flex gap-4 text-primary">
              <div className="p-2 hover:bg-lightbg rounded-full cursor-pointer"><Video size={20} /></div>
              <div className="p-2 hover:bg-lightbg rounded-full cursor-pointer"><Phone size={20} /></div>
              <div className="p-2 hover:bg-lightbg rounded-full cursor-pointer text-secondary"><Search size={20} /></div>
              <div className="p-2 hover:bg-lightbg rounded-full cursor-pointer text-secondary"><MoreVertical size={20} /></div>
           </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 z-10">
           {messages.map((msg, index) => {
             const isMe = msg.senderId === currentUser.id;
             return (
               <div key={index} className={`flex gap-2 ${isMe ? 'flex-row-reverse' : ''} group`}>
                  {!isMe && (
                     <img src={msg.senderAvatar} className="w-8 h-8 rounded-full self-start mt-1 shadow-sm" alt={msg.senderName} />
                  )}
                  <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[70%]`}>
                     {!isMe && <span className="text-[10px] text-gray-500 ml-2 font-bold mb-0.5">{msg.senderName}</span>}
                     <div className={`
                        px-3 py-2 rounded-lg text-sm shadow-sm relative
                        ${isMe 
                          ? 'bg-[#d9fdd3] text-gray-800 rounded-tr-none' 
                          : 'bg-white text-gray-800 rounded-tl-none'}
                     `}>
                        {msg.text}
                        <div className="text-[10px] text-gray-400 text-right min-w-[50px] mt-1 -mb-1">
                            {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                        {/* Triangle Tail */}
                        <div className={`absolute top-0 w-0 h-0 border-[6px] border-transparent 
                            ${isMe 
                                ? 'right-[-6px] border-t-[#d9fdd3] border-r-0' 
                                : 'left-[-6px] border-t-white border-l-0'}
                        `}></div>
                     </div>
                  </div>
               </div>
             );
           })}
           <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-cardbg z-10">
           <form onSubmit={handleSend} className="flex items-end gap-2 bg-lightbg dark:bg-gray-800 p-2 rounded-2xl border border-gray-200 dark:border-gray-700 relative">
              {showEmoji && (
                  <div className="absolute bottom-full left-0 mb-2 bg-white dark:bg-gray-800 shadow-xl rounded-xl p-2 grid grid-cols-6 gap-2 border border-gray-100 dark:border-gray-700">
                      {EMOJIS.map(e => (
                          <button key={e} type="button" onClick={() => addEmoji(e)} className="text-xl hover:bg-gray-100 p-1 rounded">{e}</button>
                      ))}
                  </div>
              )}
              
              <button type="button" onClick={() => setShowEmoji(!showEmoji)} className="p-2 text-secondary hover:text-primary transition h-10">
                 <Smile size={24} />
              </button>
              <button type="button" className="p-2 text-secondary hover:text-dark transition h-10">
                 <Paperclip size={20} />
              </button>
              
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type a message"
                className="flex-1 bg-transparent outline-none text-dark dark:text-white placeholder-secondary text-sm py-2 max-h-32"
              />
              
              <button 
                type="submit" 
                className={`p-2 rounded-full transition-all h-10 w-10 flex items-center justify-center ${inputText.trim() ? 'bg-primary text-white shadow-lg' : 'bg-transparent text-secondary'}`}
              >
                 <Send size={18} />
              </button>
           </form>
        </div>

      </div>
    </div>
  );
};
