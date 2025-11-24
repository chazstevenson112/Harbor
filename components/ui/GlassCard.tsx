import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  onClick,
  hoverEffect = true 
}) => {
  return (
    <div 
      onClick={onClick}
      className={`
        glass-panel 
        rounded-2xl 
        p-6 
        transition-all 
        duration-300 
        ${hoverEffect ? 'hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-blue/5 hover:border-white/20' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};