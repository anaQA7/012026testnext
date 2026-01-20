import React from 'react';

interface DeepDiveProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export default function DeepDive({ 
  title, 
  description, 
  children,
  className = '' 
}: DeepDiveProps) {
  return (
    <div className={`bg-[#FAF8F5] rounded-xl p-6 ${className}`}>
      {title && (
        <h3 className="font-['Newsreader'] font-bold text-2xl text-[#222222] mb-3">
          {title}
        </h3>
      )}
      {description && (
        <p className="font-['Manrope'] text-[#717171] text-base mb-4">
          {description}
        </p>
      )}
      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
}
