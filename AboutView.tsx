
import React from 'react';
import { Shield, Code, User, Server, Book, Award, Briefcase, Globe } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="p-6 pt-2 max-w-5xl mx-auto animate-in fade-in duration-700">
      
      {/* Founder Section */}
      <div className="bg-cardbg rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 mb-8 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-full pointer-events-none"></div>
         <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
             <div className="w-32 h-32 md:w-48 md:h-48 rounded-full p-2 bg-white dark:bg-gray-700 shadow-xl flex-shrink-0">
                 <img 
                    src="https://i.pinimg.com/736x/19/de/49/19de49280eb6f351b830f5be5a704837.jpg" 
                    alt="Founder" 
                    className="w-full h-full rounded-full object-cover" 
                 />
             </div>
             <div className="flex-1 text-center md:text-left">
                 <h2 className="text-3xl font-bold text-dark dark:text-white mb-2">Niranjan PS</h2>
                 <p className="text-primary font-bold uppercase tracking-wider text-sm mb-4">Founder & Lead Software Architect</p>
                 
                 <p className="text-secondary mb-6 leading-relaxed max-w-2xl">
                     Niranjan is a visionary Full-Stack Developer with a deep passion for EdTech innovation. With expertise spanning React, Node.js, and Cloud Infrastructure, he architected ZenNotes to bridge the gap between academic resources and social collaboration. His commitment to creating intuitive, scalable, and secure applications has driven the success of this platform.
                 </p>
                 
                 <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                     <div className="flex items-center gap-2 bg-lightbg dark:bg-gray-800 px-3 py-1.5 rounded-full text-xs font-bold text-dark dark:text-white">
                         <Code size={14} className="text-blue-500" /> Full-Stack Development
                     </div>
                     <div className="flex items-center gap-2 bg-lightbg dark:bg-gray-800 px-3 py-1.5 rounded-full text-xs font-bold text-dark dark:text-white">
                         <Briefcase size={14} className="text-purple-500" /> Product Strategy
                     </div>
                     <div className="flex items-center gap-2 bg-lightbg dark:bg-gray-800 px-3 py-1.5 rounded-full text-xs font-bold text-dark dark:text-white">
                         <Award size={14} className="text-orange-500" /> UI/UX Excellence
                     </div>
                 </div>
             </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Platform Stats */}
          <div className="bg-cardbg rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800">
             <h3 className="text-xl font-bold text-dark dark:text-white mb-6 flex items-center gap-2">
                 <Globe className="text-primary" /> Platform Vision
             </h3>
             <ul className="space-y-4">
                 <li className="flex gap-4 items-start">
                     <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">1</div>
                     <div>
                         <h4 className="font-bold text-dark dark:text-white text-sm">Democratize Education</h4>
                         <p className="text-xs text-secondary mt-1">Providing free, high-quality resources to students regardless of their location.</p>
                     </div>
                 </li>
                 <li className="flex gap-4 items-start">
                     <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center shrink-0">2</div>
                     <div>
                         <h4 className="font-bold text-dark dark:text-white text-sm">Foster Collaboration</h4>
                         <p className="text-xs text-secondary mt-1">Building a community where peer-to-peer learning thrives through connection.</p>
                     </div>
                 </li>
             </ul>
          </div>

          {/* Legal */}
          <div className="bg-cardbg rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800">
             <h3 className="text-xl font-bold text-dark dark:text-white mb-6 flex items-center gap-2">
                 <Shield className="text-primary" /> Legal & Privacy
             </h3>
             <div className="space-y-4">
                 <div className="flex items-center gap-3 p-3 bg-lightbg dark:bg-gray-800 rounded-xl">
                     <Server size={18} className="text-secondary" />
                     <span className="text-sm text-dark dark:text-white font-medium">Data stored securely on encrypted servers</span>
                 </div>
                 <div className="flex items-center gap-3 p-3 bg-lightbg dark:bg-gray-800 rounded-xl">
                     <User size={18} className="text-secondary" />
                     <span className="text-sm text-dark dark:text-white font-medium">GDPR & COPPA Compliant</span>
                 </div>
                 <p className="text-xs text-secondary mt-2 text-center">
                     Version 2.5.1 (Stable Release)
                 </p>
             </div>
          </div>
      </div>
    </div>
  );
};
