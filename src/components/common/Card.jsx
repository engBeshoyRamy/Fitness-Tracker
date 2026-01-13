import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = false,
  onClick,
  gradient = false,
  padding = 'default'
}) => {
  const baseClasses = 'bg-white dark:bg-gray-800 rounded-xl shadow-md';
  const hoverClasses = hover ? 'hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer' : '';
  const gradientClasses = gradient ? 'bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-green-500/10 border border-purple-200 dark:border-purple-800' : '';
  
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    default: 'p-4',
    lg: 'p-6',
  };
  
  return (
    <div
      className={`${baseClasses} ${hoverClasses} ${gradientClasses} ${paddingClasses[padding]} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;