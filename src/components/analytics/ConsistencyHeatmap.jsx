import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const ConsistencyHeatmap = ({ timeRange = 'month' }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0, 1)); // January 2026

  // Generate workout data (1 = workout, 0 = rest day)
  const generateWorkoutData = () => {
    const data = {};
    // Simulate workout patterns
    const workoutDays = [1, 3, 5, 7, 8, 10, 12, 14, 15, 17, 19, 21, 22, 24, 26, 28, 29, 31];
    workoutDays.forEach(day => {
      data[day] = Math.floor(Math.random() * 3) + 1; // 1-3 workouts per day
    });
    return data;
  };

  const [workoutData] = useState(generateWorkoutData());

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDayOfMonth = getFirstDayOfMonth(currentMonth);

  const getIntensityColor = (workouts) => {
    if (!workouts || workouts === 0) return 'bg-gray-200 dark:bg-gray-700';
    if (workouts === 1) return 'bg-green-200 dark:bg-green-900';
    if (workouts === 2) return 'bg-green-400 dark:bg-green-700';
    return 'bg-green-600 dark:bg-green-500';
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const totalWorkoutDays = Object.keys(workoutData).length;
  const totalWorkouts = Object.values(workoutData).reduce((sum, val) => sum + val, 0);
  const averagePerDay = (totalWorkouts / totalWorkoutDays).toFixed(1);

  return (
    <Card padding="lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Calendar size={24} />
            Consistency Heatmap
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Your workout activity calendar
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={previousMonth}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-lg font-semibold text-gray-900 dark:text-gray-100 min-w-[150px] text-center">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </span>
          <button
            onClick={nextMonth}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="mb-6">
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {daysOfWeek.map(day => (
            <div key={day} className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">
          {/* Empty cells for days before month starts */}
          {Array.from({ length: firstDayOfMonth }).map((_, index) => (
            <div key={`empty-${index}`} />
          ))}

          {/* Actual days */}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const workouts = workoutData[day] || 0;
            const hasWorkout = workouts > 0;

            return (
              <div
                key={day}
                className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all hover:scale-110 cursor-pointer ${
                  getIntensityColor(workouts)
                } ${hasWorkout ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`}
                title={hasWorkout ? `${workouts} workout${workouts > 1 ? 's' : ''}` : 'Rest day'}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Less</span>
          <div className="flex gap-1">
            <div className="w-6 h-6 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="w-6 h-6 rounded bg-green-200 dark:bg-green-900" />
            <div className="w-6 h-6 rounded bg-green-400 dark:bg-green-700" />
            <div className="w-6 h-6 rounded bg-green-600 dark:bg-green-500" />
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">More</span>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">Active Days</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {totalWorkoutDays}
          </p>
          <Badge variant="success" size="sm" className="mt-1">
            {((totalWorkoutDays / daysInMonth) * 100).toFixed(0)}%
          </Badge>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Workouts</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {totalWorkouts}
          </p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">Avg/Day</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {averagePerDay}
          </p>
        </div>
      </div>

      {/* Insight */}
      <div className="mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
        <p className="text-sm text-purple-800 dark:text-purple-200">
          <strong>🎯 Consistency Score:</strong> You've been active {totalWorkoutDays} out of {daysInMonth} days this month. 
          {totalWorkoutDays / daysInMonth >= 0.5 ? ' Outstanding commitment!' : ' Keep pushing to improve!'}
        </p>
      </div>
    </Card>
  );
};

export default ConsistencyHeatmap;