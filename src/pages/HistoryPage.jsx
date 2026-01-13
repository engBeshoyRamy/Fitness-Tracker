import React, { useState } from 'react';
import { Calendar, Clock, Dumbbell, TrendingUp, Star } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';

const HistoryPage = () => {
  const [selectedMonth, setSelectedMonth] = useState('2026-01');
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [viewMode, setViewMode] = useState('list');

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
      notes: 'Legs were sore from last session but pushed through.',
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
      notes: 'Focused on form and controlled movements.',
      exerciseDetails: []
    },
    {
      id: 4,
      date: '2026-01-07',
      workoutName: 'Upper Body Strength',
      duration: 55,
      exercises: 6,
      totalVolume: 10100,
      caloriesBurned: 500,
      rating: 4,
      notes: 'Heavy day, felt strong.',
      exerciseDetails: []
    },
    {
      id: 5,
      date: '2026-01-06',
      workoutName: 'Core & Cardio',
      duration: 30,
      exercises: 7,
      totalVolume: 2800,
      caloriesBurned: 325,
      rating: 3,
      notes: 'Quick workout but effective.',
      exerciseDetails: []
    },
  ];

  const workoutDays = workoutLogs.map(log => new Date(log.date).getDate());
  const currentMonth = new Date(selectedMonth);
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const stats = {
    totalWorkouts: workoutLogs.length,
    totalDuration: workoutLogs.reduce((acc, log) => acc + log.duration, 0),
    totalVolume: workoutLogs.reduce((acc, log) => acc + log.totalVolume, 0),
    avgRating: (workoutLogs.reduce((acc, log) => acc + log.rating, 0) / workoutLogs.length).toFixed(1),
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Workout History</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Review your past workouts and progress
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'list'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            List
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'calendar'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Calendar
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card padding="default">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-500 rounded-lg">
              <Dumbbell size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Workouts</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.totalWorkouts}
              </p>
            </div>
          </div>
        </Card>

        <Card padding="default">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500 rounded-lg">
              <Clock size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Time</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.totalDuration} min
              </p>
            </div>
          </div>
        </Card>

        <Card padding="default">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-500 rounded-lg">
              <TrendingUp size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Volume</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {(stats.totalVolume / 1000).toFixed(1)}K lbs
              </p>
            </div>
          </div>
        </Card>

        <Card padding="default">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-500 rounded-lg">
              <Star size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.avgRating}/5
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <Card padding="lg">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              />
            </div>

            <div className="grid grid-cols-7 gap-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center font-semibold text-sm text-gray-600 dark:text-gray-400 py-2">
                  {day}
                </div>
              ))}

              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const hasWorkout = workoutDays.includes(day);
                return (
                  <div
                    key={day}
                    className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                      hasWorkout
                        ? 'bg-gradient-to-br from-purple-500 to-blue-500 text-white cursor-pointer hover:shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {workoutLogs.map(workout => (
            <Card 
              key={workout.id} 
              padding="lg" 
              hover
              onClick={() => setSelectedWorkout(workout)}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {workout.workoutName}
                    </h3>
                    <div className="flex gap-1">{renderStars(workout.rating)}</div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {new Date(workout.date).toLocaleDateString('en-US', { 
                      weekday: 'long',
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="primary" icon={Clock}>
                      {workout.duration} min
                    </Badge>
                    <Badge variant="default" icon={Dumbbell}>
                      {workout.exercises} exercises
                    </Badge>
                    <Badge variant="success" icon={TrendingUp}>
                      {workout.totalVolume.toLocaleString()} lbs
                    </Badge>
                    <Badge variant="warning">
                      {workout.caloriesBurned} cal
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Workout Detail Modal */}
      <Modal
        isOpen={!!selectedWorkout}
        onClose={() => setSelectedWorkout(null)}
        title={selectedWorkout?.workoutName || ''}
        size="lg"
      >
        {selectedWorkout && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {new Date(selectedWorkout.date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {selectedWorkout.duration} minutes
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Volume</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {selectedWorkout.totalVolume.toLocaleString()} lbs
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Calories</p>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {selectedWorkout.caloriesBurned} cal
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Rating</p>
              <div className="flex gap-1">{renderStars(selectedWorkout.rating)}</div>
            </div>

            {selectedWorkout.notes && (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Notes</p>
                <p className="text-gray-900 dark:text-gray-100">{selectedWorkout.notes}</p>
              </div>
            )}

            {selectedWorkout.exerciseDetails && selectedWorkout.exerciseDetails.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Exercise Details
                </h3>
                <div className="space-y-2">
                  {selectedWorkout.exerciseDetails.map((ex, i) => (
                    <Card key={i} padding="sm">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {ex.name}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {ex.sets} × {ex.reps} @ {ex.weight} lbs
                        </span>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default HistoryPage;