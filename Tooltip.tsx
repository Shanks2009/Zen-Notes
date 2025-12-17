import React from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export const Tooltip: React.FC<TooltipProps> = ({ text, children, position = 'bottom' }) => {
  return (
    <div className="group relative flex items-center justify-center">
      {children}
      <div className={`
        absolute whitespace-nowrap bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-[60]
        ${position === 'bottom' ? 'top-full mt-2' : ''}
        ${position === 'top' ? 'bottom-full mb-2' : ''}
        ${position === 'left' ? 'right-full mr-2' : ''}
        ${position === 'right' ? 'left-full ml-2' : ''}
      `}>
        {text}
      </div>
    </div>
  );
};
