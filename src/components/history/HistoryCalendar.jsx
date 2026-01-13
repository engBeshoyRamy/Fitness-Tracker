import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Dumbbell } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const HistoryCalendar = ({ workoutLogs, onSelectLog }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0, 1));

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                      'July', 'August', 'September', 'October', 'November', 'December'];
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDayOfMonth = getFirstDayOfMonth(currentMonth);

  // Group logs by date
  const logsByDate = workoutLogs.reduce((acc, log) => {
    const day = new Date(log.date).getDate();
    if (!acc[day]) acc[day] = [];
    acc[day].push(log);
    return acc;
  }, {});

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const getTotalVolume = (day) => {
    const logs = logsByDate[day] || [];
    return logs.reduce((sum, log) => sum + log.totalVolume, 0);
  };

  return (
    <Card padding="lg">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={previousMonth}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h2>
        <button
          onClick={nextMonth}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {daysOfWeek.map(day => (
          <div key={day} className="text-center font-semibold text-sm text-gray-600 dark:text-gray-400 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Empty cells before month starts */}
        {Array.from({ length: firstDayOfMonth }).map((_, index) => (
          <div key={`empty-${index}`} className="aspect-square" />
        ))}

        {/* Days */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const logs = logsByDate[day] || [];
          const hasWorkout = logs.length > 0;
          const volume = getTotalVolume(day);

          return (
            <div
              key={day}
              onClick={() => hasWorkout && onSelectLog(logs[0])}
              className={`aspect-square p-2 rounded-lg border transition-all ${
                hasWorkout
                  ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-500 cursor-pointer hover:shadow-md'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {day}
              </div>
              {hasWorkout && (
                <div className="mt-1 space-y-1">
                  <div className="flex items-center gap-1">
                    <Dumbbell size={12} className="text-purple-500" />
                    <span className="text-xs text-purple-600 dark:text-purple-400">
                      {logs.length}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {(volume / 1000).toFixed(1)}K
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-purple-50 dark:bg-purple-900/20 border border-purple-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Workout Day</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border border-gray-200 dark:border-gray-700" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Rest Day</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Workouts</p>
          <p className="text-xl font-bold text-purple-500">
            {Object.values(logsByDate).reduce((sum, logs) => sum + logs.length, 0)}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default HistoryCalendar;