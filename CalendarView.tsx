import React, { useState, useEffect } from 'react';
import { CalendarEvent } from '../types';
import { Storage } from '../utils/storage';
import { ChevronLeft, ChevronRight, Plus, Clock, Trash2 } from 'lucide-react';

export const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  
  // New Event State
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTime, setNewEventTime] = useState('');
  const [newEventType, setNewEventType] = useState<CalendarEvent['type']>('study');

  useEffect(() => {
    setEvents(Storage.getEvents());
    const handleSync = () => setEvents(Storage.getEvents());
    window.addEventListener('local-storage-update', handleSync);
    return () => window.removeEventListener('local-storage-update', handleSync);
  }, []);

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const handleDateClick = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(dateStr);
    setShowAddModal(true);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventTime) return;

    const newEvent: CalendarEvent = {
      id: Date.now().toString(),
      title: newEventTitle,
      date: selectedDate,
      startTime: newEventTime,
      type: newEventType
    };

    Storage.addEvent(newEvent);
    setShowAddModal(false);
    setNewEventTitle('');
    setNewEventTime('');
  };

  const handleDeleteEvent = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      Storage.deleteEvent(id);
  }

  // Generate Calendar Grid
  const renderCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const days = [];

    // Padding for prev month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`pad-${i}`} className="h-24 md:h-32 bg-transparent"></div>);
    }

    // Days
    for (let day = 1; day <= daysInMonth; day++) {
       const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
       const isToday = new Date().toISOString().split('T')[0] === dateStr;
       const dayEvents = events.filter(e => e.date === dateStr);

       days.push(
         <div 
            key={day} 
            onClick={() => handleDateClick(day)}
            className={`
               h-24 md:h-32 border border-gray-50 dark:border-gray-800 p-2 cursor-pointer transition-colors relative group
               hover:bg-primary/5 dark:hover:bg-gray-800
               ${isToday ? 'bg-primary/5' : 'bg-cardbg'}
            `}
         >
            <span className={`
               text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full
               ${isToday ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-secondary'}
            `}>
               {day}
            </span>
            
            <div className="mt-2 space-y-1 overflow-y-auto max-h-[calc(100%-2rem)]">
               {dayEvents.map(evt => (
                 <div key={evt.id} className="text-[10px] bg-lightbg dark:bg-gray-700 p-1 rounded border-l-2 border-primary truncate group/evt flex justify-between items-center">
                    <span className="truncate">{evt.startTime} {evt.title}</span>
                    <button onClick={(e) => handleDeleteEvent(evt.id, e)} className="opacity-0 group-hover/evt:opacity-100 text-red-500 hover:text-red-700">
                        <Trash2 size={10} />
                    </button>
                 </div>
               ))}
            </div>

            <button className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 bg-primary text-white p-1 rounded-full shadow-lg transition-opacity">
               <Plus size={14} />
            </button>
         </div>
       );
    }
    return days;
  };

  return (
    <div className="p-6 pt-2 h-[calc(100vh-140px)] flex flex-col">
       <div className="bg-cardbg rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex-1 flex flex-col overflow-hidden">
          
          {/* Header */}
          <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
             <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-dark dark:text-white">
                   {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </h2>
                <div className="flex bg-lightbg dark:bg-gray-800 rounded-lg p-1">
                   <button onClick={handlePrevMonth} className="p-1 hover:bg-white dark:hover:bg-gray-700 rounded-md transition"><ChevronLeft size={20}/></button>
                   <button onClick={handleNextMonth} className="p-1 hover:bg-white dark:hover:bg-gray-700 rounded-md transition"><ChevronRight size={20}/></button>
                </div>
             </div>
             <button onClick={() => { setSelectedDate(new Date().toISOString().split('T')[0]); setShowAddModal(true); }} className="bg-primary text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/30">
                <Plus size={18} /> Add Schedule
             </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 bg-lightbg dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800">
             {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="p-3 text-center text-sm font-bold text-secondary uppercase tracking-wider">{d}</div>
             ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-7 flex-1 overflow-y-auto">
             {renderCalendarDays()}
          </div>
       </div>

       {/* Add Event Modal */}
       {showAddModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-200">
             <div className="bg-cardbg w-full max-w-md rounded-3xl p-6 shadow-2xl dark:border dark:border-gray-700">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-xl font-bold text-dark dark:text-white">Add Schedule</h3>
                   <button onClick={() => setShowAddModal(false)} className="text-secondary hover:text-dark">✕</button>
                </div>
                
                <form onSubmit={handleAddEvent} className="space-y-4">
                   <div>
                      <label className="text-sm font-bold text-secondary mb-1 block">Title</label>
                      <input 
                         type="text" 
                         value={newEventTitle}
                         onChange={(e) => setNewEventTitle(e.target.value)}
                         placeholder="e.g. Physics Exam" 
                         className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary dark:text-white"
                         autoFocus
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="text-sm font-bold text-secondary mb-1 block">Date</label>
                         <input 
                            type="date" 
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none dark:text-white"
                         />
                      </div>
                      <div>
                         <label className="text-sm font-bold text-secondary mb-1 block">Time</label>
                         <input 
                            type="time" 
                            value={newEventTime}
                            onChange={(e) => setNewEventTime(e.target.value)}
                            className="w-full bg-lightbg dark:bg-gray-800 px-4 py-3 rounded-xl outline-none dark:text-white"
                         />
                      </div>
                   </div>
                   <div>
                      <label className="text-sm font-bold text-secondary mb-1 block">Type</label>
                      <div className="flex gap-2">
                         {['study', 'exam', 'deadline', 'other'].map((type) => (
                            <button
                               key={type}
                               type="button"
                               onClick={() => setNewEventType(type as any)}
                               className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-colors ${newEventType === type ? 'bg-primary text-white' : 'bg-lightbg text-secondary'}`}
                            >
                               {type}
                            </button>
                         ))}
                      </div>
                   </div>

                   <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-bold shadow-lg shadow-primary/30 mt-2">
                      Save Event
                   </button>
                </form>
             </div>
          </div>
       )}
    </div>
  );
};
