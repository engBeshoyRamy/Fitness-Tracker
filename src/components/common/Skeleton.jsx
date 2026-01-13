import React from 'react';

const Skeleton = ({ 
  variant = 'text', 
  width = '100%', 
  height,
  className = '',
  count = 1
}) => {
  const variants = {
    text: 'h-4 rounded',
    title: 'h-8 rounded',
    circle: 'rounded-full',
    rect: 'rounded-lg',
  };

  const skeletonElement = (key) => (
    <div
      key={key}
      className={`bg-gray-200 dark:bg-gray-700 animate-shimmer ${variants[variant]} ${className}`}
      style={{ 
        width, 
        height: height || (variant === 'circle' ? width : undefined)
      }}
    />
  );

  if (count > 1) {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, i) => skeletonElement(i))}
      </div>
    );
  }

  return skeletonElement(0);
};

export default Skeleton;