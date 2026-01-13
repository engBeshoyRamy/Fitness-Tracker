import React from 'react';
import { Play, Calendar } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';

const RecentWorkouts = ({ onNavigate, onStartWorkout }) => {
  const recentWorkouts = [
    { 
      id: 1, 
      name: 'Push Day', 
      date: '2026-01-10', 
      duration: 45, 
      exercises: 8,
      volume: 9500,
      completed: true
    },
    { 
      id: 2, 
      name: 'Leg Day', 
      date: '2026-01-09', 
      duration: 60, 
      exercises: 10,
      volume: 12600,
      completed: true
    },
    { 
      id: 3, 
      name: 'Pull Day', 
      date: '2026-01-08', 
      duration: 50, 
      exercises: 9,
      volume: 8900,
      completed: true
    },
  ];

  const quickWorkouts = [
    { id: 1, name: 'Quick Upper Body', duration: 30, exercises: 6 },
    { id: 2, name: 'Core Blast', duration: 20, exercises: 5 },
    { id: 3, name: 'Leg Power', duration: 40, exercises: 7 },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Recent Workouts */}
      <Card padding="lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Recent Workouts</h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate('history')}
          >
            View All
          </Button>
        </div>
        <div className="space-y-3">
          {recentWorkouts.map((workout) => (
            <div
              key={workout.id}
              className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors"
              onClick={() => onStartWorkout(workout.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {workout.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {workout.date}
                    </span>
                    <span>{workout.duration} min</span>
                    <span>{workout.exercises} exercises</span>
                  </div>
                  {workout.volume && (
                    <div className="mt-1">
                      <Badge variant="success" size="sm">
                        {workout.volume.toLocaleString()} lbs
                      </Badge>
                    </div>
                  )}
                </div>
                <Play size={20} className="text-purple-500" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Workouts */}
      <Card padding="lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Quick Workouts</h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate('workouts')}
          >
            Browse All
          </Button>
        </div>
        <div className="space-y-3">
          {quickWorkouts.map((workout) => (
            <div
              key={workout.id}
              className="p-4 rounded-lg bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200 dark:border-purple-800 hover:shadow-md cursor-pointer transition-all"
              onClick={() => onStartWorkout(workout.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {workout.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-600 dark:text-gray-400">
                    <Badge variant="primary" size="sm">{workout.duration} min</Badge>
                    <span>{workout.exercises} exercises</span>
                  </div>
                </div>
                <Button variant="primary" size="sm" icon={Play}>
                  Start
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default RecentWorkouts;