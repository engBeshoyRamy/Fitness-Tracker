import React, { useState } from 'react';
import { Calendar as CalendarIcon, List } from 'lucide-react';
import HistoryCalendar from './HistoryCalendar';
import HistoryFilters from './HistoryFilters';
import WorkoutLogCard from './WorkoutLogCard';
import WorkoutLogDetail from './WorkoutLogDetail';
import Card from '../common/Card';
import Button from '../common/Button';

const WorkoutHistory = () => {
  const [viewMode, setViewMode] = useState('list');
  const [selectedLog, setSelectedLog] = useState(null);
  const [filters, setFilters] = useState({
    dateRange: 'month',
    category: 'all',
    sortBy: 'date',
  });

  const workoutLogs = [
    {
      id: 1,
      date: '2026-01-10',
      workoutName: 'Push Day',
      duration: 45,
      exercises: 8,
      totalVolume: 9500,
      caloriesBurned: 425,
      rating: 5,
      notes: 'Great session! Hit a new PR on bench press.',
      exerciseDetails: [
        { name: 'Bench Press', sets: 4, reps: 10, weight: 185 },
        { name: 'Incline Press', sets: 3, reps: 12, weight: 135 },
      ]
    },
    {
      id: 2,
      date: '2026-01-09',
      workoutName: 'Leg Day',
      duration: 60,
      exercises: 10,
      totalVolume: 12600,
      caloriesBurned: 550,
      rating: 4,
      notes: 'Legs were sore from last session.',
      exerciseDetails: []
    },
    {
      id: 3,
      date: '2026-01-08',
      workoutName: 'Pull Day',
      duration: 50,
      exercises: 9,
      totalVolume: 8900,
      caloriesBurned: 475,
      rating: 5,
      notes: 'Focused on form.',
      exerciseDetails: []
    },
  ];

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Workout History
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Review your past workouts and progress
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'list' ? 'primary' : 'outline'}
            icon={List}
            onClick={() => setViewMode('list')}
          >
            List
          </Button>
          <Button
            variant={viewMode === 'calendar' ? 'primary' : 'outline'}
            icon={CalendarIcon}
            onClick={() => setViewMode('calendar')}
          >
            Calendar
          </Button>
        </div>
      </div>

      {/* Filters */}
      <HistoryFilters
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      {/* Content */}
      {viewMode === 'calendar' ? (
        <HistoryCalendar
          workoutLogs={workoutLogs}
          onSelectLog={setSelectedLog}
        />
      ) : (
        <div className="space-y-4">
          {workoutLogs.map(log => (
            <WorkoutLogCard
              key={log.id}
              log={log}
              onClick={() => setSelectedLog(log)}
            />
          ))}
        </div>
      )}

      {/* Detail Modal */}
      <WorkoutLogDetail
        log={selectedLog}
        isOpen={!!selectedLog}
        onClose={() => setSelectedLog(null)}
      />
    </div>
  );
};

export default WorkoutHistory;