
import React, { useRef, useState, useMemo } from 'react';
import { PdfDocument, User } from '../types';
import { UploadCloud, FileText, Download, Trash2, Eye, X, Filter, ArrowDownUp, Crosshair } from 'lucide-react';

interface ResourcesProps {
  pdfs: PdfDocument[];
  onUpload: (file: File, details: { subject: string; class: string; section: string }) => void;
  onDelete: (id: string) => void;
  currentUser: User;
  searchQuery?: string;
}

type SortOption = 'date_new' | 'date_old' | 'size_asc' | 'size_desc' | 'subject';

export const Resources: React.FC<ResourcesProps> = ({ pdfs, onUpload, onDelete, currentUser, searchQuery = '' }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [subject, setSubject] = useState('');
  const [studentClass, setStudentClass] = useState(currentUser.studentClass || 'Grade 12');
  const [section, setSection] = useState(currentUser.section || 'A');
  const [sortOption, setSortOption] = useState<SortOption>('date_new');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        if (file.type !== 'application/pdf') {
             alert('Only PDF files are allowed.');
             return;
        }
        if (file.size > 200 * 1024 * 1024) {
            alert('File is too large! Maximum limit is 200MB.');
            return;
        }
        setSelectedFile(file);
        setShowUploadModal(true);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFile) {
      onUpload(selectedFile, { subject, class: studentClass, section });
      setShowUploadModal(false);
      setSelectedFile(null);
      setSubject('');
    }
  };

  const processedPdfs = useMemo(() => {
    let result = pdfs.filter(pdf => {
        const query = searchQuery.toLowerCase();
        return (
          pdf.name.toLowerCase().includes(query) ||
          (pdf.subject && pdf.subject.toLowerCase().includes(query)) ||
          (pdf.uploadedBy.toLowerCase().includes(query))
        );
    });

    switch(sortOption) {
        case 'date_new': result.sort((a, b) => b.timestamp - a.timestamp); break;
        case 'date_old': result.sort((a, b) => a.timestamp - b.timestamp); break;
        case 'size_desc': result.sort((a, b) => b.sizeBytes - a.sizeBytes); break;
        case 'size_asc': result.sort((a, b) => a.sizeBytes - b.sizeBytes); break;
        case 'subject': result.sort((a, b) => (a.subject || '').localeCompare(b.subject || '')); break;
    }

    return result;
  }, [pdfs, searchQuery, sortOption]);

  return (
    <div className="p-6 pt-2 h-full flex flex-col gap-6 relative">
      
      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
           <div className="glass-card w-full max-w-md p-8 relative rounded-xl sleek-cut bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700">
              <div className="flex justify-between items-center mb-6 border-b border-gray-200 dark:border-slate-700 pb-2">
                 <h3 className="text-xl font-bold font-display uppercase text-dark dark:text-white">Upload Resource</h3>
                 <button onClick={() => setShowUploadModal(false)} className="text-secondary hover:text-dark dark:hover:text-white"><X/></button>
              </div>

              <div className="mb-6 bg-lightbg dark:bg-slate-800/50 border border-gray-200 dark:border-slate-600 p-4 flex items-center gap-3 rounded">
                 <FileText size={24} className="text-primary"/>
                 <div className="overflow-hidden">
                    <p className="text-sm font-bold truncate font-mono text-dark dark:text-white">{selectedFile?.name}</p>
                    <p className="text-xs text-secondary">{(selectedFile?.size || 0 / 1024 / 1024).toFixed(2)} MB</p>
                 </div>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-4">
                  <div>
                     <label className="text-xs font-bold font-mono uppercase tracking-wider mb-1 block text-secondary">Subject</label>
                     <input 
                       type="text" 
                       value={subject}
                       onChange={(e) => setSubject(e.target.value)}
                       placeholder="PHYSICS"
                       className="w-full bg-lightbg dark:bg-slate-900/50 border border-gray-200 dark:border-slate-600 px-4 py-3 outline-none font-mono uppercase text-dark dark:text-white focus:border-primary rounded"
                       required
                     />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="text-xs font-bold font-mono uppercase tracking-wider mb-1 block text-secondary">Class</label>
                       <input 
                         type="text" 
                         value={studentClass}
                         onChange={(e) => setStudentClass(e.target.value)}
                         className="w-full bg-lightbg dark:bg-slate-900/50 border border-gray-200 dark:border-slate-600 px-4 py-3 outline-none font-mono text-dark dark:text-white focus:border-primary rounded"
                       />
                     </div>
                     <div>
                       <label className="text-xs font-bold font-mono uppercase tracking-wider mb-1 block text-secondary">Section</label>
                       <input 
                         type="text" 
                         value={section}
                         onChange={(e) => setSection(e.target.value)}
                         className="w-full bg-lightbg dark:bg-slate-900/50 border border-gray-200 dark:border-slate-600 px-4 py-3 outline-none font-mono text-dark dark:text-white focus:border-primary rounded"
                       />
                     </div>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-3 font-bold uppercase tracking-widest mt-4 hover:shadow-lg transition-all rounded">
                     Initiate Upload
                  </button>
              </form>
           </div>
        </div>
      )}

      {/* Header Controls */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="glass-card p-6 border border-dashed border-gray-300 dark:border-slate-600 flex items-center justify-center gap-4 cursor-pointer hover:bg-white/60 dark:hover:bg-slate-800 transition-all group flex-1 w-full relative overflow-hidden rounded-xl"
          >
            <UploadCloud size={32} className="text-primary group-hover:scale-110 transition-transform" />
            <div>
                 <h3 className="font-bold font-display uppercase text-lg text-dark dark:text-white">Upload New File</h3>
                 <p className="text-xs font-mono uppercase text-secondary">Target: Database • Max 200MB</p>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="application/pdf"
              onChange={handleFileSelect}
            />
          </div>
          
          <div className="flex items-center gap-2 glass-card p-2 rounded-lg">
               <ArrowDownUp size={16} className="ml-2 text-primary" />
               <select 
                  value={sortOption} 
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="bg-transparent text-sm font-bold outline-none p-2 font-mono uppercase text-dark dark:text-white cursor-pointer"
               >
                   <option value="date_new" className="bg-white dark:bg-slate-900">Newest First</option>
                   <option value="date_old" className="bg-white dark:bg-slate-900">Oldest First</option>
                   <option value="size_desc" className="bg-white dark:bg-slate-900">Size (Large)</option>
                   <option value="size_asc" className="bg-white dark:bg-slate-900">Size (Small)</option>
                   <option value="subject" className="bg-white dark:bg-slate-900">Subject (A-Z)</option>
               </select>
          </div>
      </div>

      {/* PDF List */}
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-black uppercase font-display flex items-center gap-2 px-2 border-l-4 border-primary pl-4 text-dark dark:text-white">
           Database Index <span className="text-xs bg-primary text-white px-2 py-0.5 font-mono rounded">{processedPdfs.length}</span>
        </h3>
        
        {processedPdfs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-secondary border border-dashed border-gray-300 dark:border-slate-700 rounded-xl opacity-50">
             <Filter size={48} className="mb-4" />
             <p className="font-mono uppercase">NO_DATA_FOUND</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {processedPdfs.map((pdf) => (
              <div key={pdf.id} className="glass-card p-5 rounded-xl transition-all flex flex-col justify-between h-64 group relative overflow-hidden hover:shadow-lg border border-transparent hover:border-primary/30">
                
                <div className="flex items-start justify-between z-10">
                   <div className="w-10 h-10 bg-lightbg dark:bg-slate-800 text-primary flex items-center justify-center font-bold rounded">
                      PDF
                   </div>
                   <button 
                    onClick={() => onDelete(pdf.id)}
                    className="p-2 hover:bg-red-500/10 hover:text-red-500 text-secondary transition-all rounded"
                    title="Delete"
                   >
                      <Trash2 size={16} />
                   </button>
                </div>

                <div className="mt-4 z-10">
                   {pdf.subject && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-lightbg dark:bg-slate-800 text-primary px-2 py-1 mb-2 inline-block font-mono rounded">
                        {pdf.subject}
                      </span>
                   )}
                  <h4 className="font-bold text-lg line-clamp-2 mb-2 leading-tight uppercase font-display text-dark dark:text-white">{pdf.name}</h4>
                  
                  <div className="flex justify-between items-center border-t border-dashed border-gray-300 dark:border-slate-700 pt-2 text-secondary">
                     <p className="text-xs font-mono">{pdf.uploadDate}</p>
                     <p className="text-xs font-mono">{pdf.size}</p>
                  </div>
                  
                  <div className="mt-2 text-xs font-mono opacity-50 uppercase text-secondary">
                    Auth: {pdf.uploadedBy}
                  </div>
                </div>

                <div className="flex gap-2 mt-4 z-10">
                   <a 
                     href={pdf.url} 
                     target="_blank" 
                     rel="noreferrer"
                     className="flex-1 border border-gray-300 dark:border-slate-600 py-2 text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary hover:text-white hover:border-primary transition uppercase font-mono rounded text-secondary hover:text-white"
                   >
                     <Eye size={16} /> Inspect
                   </a>
                   <a 
                     href={pdf.url} 
                     download={pdf.name}
                     className="w-10 border border-gray-300 dark:border-slate-600 flex items-center justify-center hover:bg-lightbg dark:hover:bg-slate-800 transition rounded text-secondary hover:text-dark dark:hover:text-white"
                   >
                     <Download size={16} />
                   </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
