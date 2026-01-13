import React from 'react';
import { 
  Home, 
  Dumbbell, 
  ListChecks, 
  Play, 
  TrendingUp, 
  BarChart3, 
  Target, 
  Calendar,
  User 
} from 'lucide-react';

const Navigation = ({ currentPage, onNavigate, isMobile = false }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'exercises', label: 'Exercises', icon: Dumbbell },
    { id: 'workouts', label: 'Workouts', icon: ListChecks },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'history', label: 'History', icon: Calendar },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className={isMobile ? 'flex' : 'space-y-1'}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentPage === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`
              ${isMobile ? 'flex-1' : 'w-full'} 
              flex ${isMobile ? 'flex-col' : 'flex-row'} 
              items-center 
              ${isMobile ? 'justify-center gap-1 py-2' : 'justify-start gap-3 px-4 py-3'} 
              rounded-lg transition-all duration-200
              ${
                isActive
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }
            `}
          >
            <Icon size={isMobile ? 20 : 22} />
            <span className={`font-medium ${isMobile ? 'text-xs' : 'text-sm'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;