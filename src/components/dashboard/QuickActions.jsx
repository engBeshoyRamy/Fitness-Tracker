import React from 'react';
import { Play, Plus, TrendingUp, Target, Calendar, Dumbbell } from 'lucide-react';
import Card from '../common/Card';

const QuickActions = ({ onNavigate, onStartWorkout }) => {
  const actions = [
    {
      id: 'start-workout',
      title: 'Start Workout',
      description: 'Begin your training session',
      icon: Play,
      color: 'from-purple-500 to-blue-500',
      onClick: () => onNavigate('workouts'),
    },
    {
      id: 'create-workout',
      title: 'Create Workout',
      description: 'Build a new routine',
      icon: Plus,
      color: 'from-blue-500 to-green-500',
      onClick: () => onNavigate('workouts'),
    },
    {
      id: 'track-progress',
      title: 'Track Progress',
      description: 'Log your measurements',
      icon: TrendingUp,
      color: 'from-green-500 to-yellow-500',
      onClick: () => onNavigate('progress'),
    },
    {
      id: 'view-goals',
      title: 'View Goals',
      description: 'Check your objectives',
      icon: Target,
      color: 'from-yellow-500 to-red-500',
      onClick: () => onNavigate('goals'),
    },
    {
      id: 'browse-exercises',
      title: 'Browse Exercises',
      description: 'Explore exercise library',
      icon: Dumbbell,
      color: 'from-red-500 to-pink-500',
      onClick: () => onNavigate('exercises'),
    },
    {
      id: 'view-history',
      title: 'View History',
      description: 'See past workouts',
      icon: Calendar,
      color: 'from-pink-500 to-purple-500',
      onClick: () => onNavigate('history'),
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Card
            key={action.id}
            padding="default"
            hover
            onClick={action.onClick}
            className="cursor-pointer"
          >
            <div className="text-center space-y-2">
              <div className={`w-12 h-12 mx-auto rounded-full bg-gradient-to-r ${action.color} flex items-center justify-center`}>
                <Icon size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">
                  {action.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {action.description}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default QuickActions;