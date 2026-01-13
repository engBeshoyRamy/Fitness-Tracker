import React from 'react';
import { X, Flame, Trophy, Calendar } from 'lucide-react';
import Navigation from './Navigation';
import Card from '../common/Card';

const Sidebar = ({ isOpen, onClose, currentPage, onNavigate }) => {
  const stats = {
    streak: 7,
    totalWorkouts: 45,
    thisWeek: 4,
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-white dark:bg-gray-800 
          border-r border-gray-200 dark:border-gray-700
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-xl">
              F
            </div>
            <h1 className="text-xl font-bold gradient-text">FitTrack</h1>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Quick Stats */}
        <div className="p-4 space-y-3">
          <Card padding="sm" gradient>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-orange-500 rounded-lg">
                  <Flame size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Current Streak</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    {stats.streak} days
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card padding="sm">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-purple-500" />
                <span className="text-gray-600 dark:text-gray-400">Total Workouts</span>
              </div>
              <span className="font-bold text-gray-900 dark:text-gray-100">{stats.totalWorkouts}</span>
            </div>
          </Card>

          <Card padding="sm">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-blue-500" />
                <span className="text-gray-600 dark:text-gray-400">This Week</span>
              </div>
              <span className="font-bold text-gray-900 dark:text-gray-100">{stats.thisWeek}</span>
            </div>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto p-4">
          <Navigation currentPage={currentPage} onNavigate={(page) => {
            onNavigate(page);
            onClose();
          }} />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Version 1.0.0
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              © 2026 FitTrack
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;