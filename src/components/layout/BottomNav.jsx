import React from 'react';
import Navigation from './Navigation';

const BottomNav = ({ currentPage, onNavigate }) => {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-40 safe-area-bottom">
      <Navigation currentPage={currentPage} onNavigate={onNavigate} isMobile={true} />
    </div>
  );
};

export default BottomNav;