
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  color?: 'yellow' | 'orange' | 'red';
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, color = 'orange' }) => {
  const colorClass = color === 'yellow' ? 'text-fibeg-yellow' : color === 'red' ? 'text-fibeg-red' : 'text-fibeg-orange';
  
  return (
    <div className="text-center mb-6 md:mb-10 relative z-10 px-4">
      <h2 className={`text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-comic-header tracking-tight md:tracking-wider ${colorClass} drop-shadow-[2px_2px_0_rgba(0,0,0,1)] uppercase transform -rotate-1 leading-none`}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 md:mt-4 text-[10px] sm:text-sm md:text-xl lg:text-2xl font-comic-body font-bold text-gray-800 bg-white inline-block px-2 md:px-4 py-0.5 md:py-1 border-2 border-black shadow-comic rotate-1">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
