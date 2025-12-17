import React from 'react';

interface PlaceholderViewProps {
  title: string;
  icon: React.ReactNode;
}

export const PlaceholderView: React.FC<PlaceholderViewProps> = ({ title, icon }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6">
      <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-6 animate-pulse">
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-dark mb-2">{title} Coming Soon</h2>
      <p className="text-secondary max-w-md">
        We are currently building the {title.toLowerCase()} module. This feature will allow you to collaborate effectively.
      </p>
    </div>
  );
};
