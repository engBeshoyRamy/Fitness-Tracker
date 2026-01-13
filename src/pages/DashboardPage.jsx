import React from 'react';
import { Play, Dumbbell, TrendingUp, Calendar, Flame, Trophy, Target } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';

const DashboardPage = ({ onNavigate, onStartWorkout }) => {
  const stats = {
    totalWorkouts: 45,
    currentStreak: 7,
    weeklyGoal: 4,
    weeklyCompleted: 3,
    totalVolume: 12500,
    caloriesBurned: 3250,
  };

  const recentWorkouts = [
    { id: 1, name: 'Push Day', date: '2026-01-10', duration: 45, exercises: 8 },
    { id: 2, name: 'Leg Day', date: '2026-01-09', duration: 60, exercises: 10 },
    { id: 3, name: 'Pull Day', date: '2026-01-08', duration: 50, exercises: 9 },
  ];

  const quickWorkouts = [
    { id: 1, name: 'Quick Upper Body', duration: 30, exercises: 6 },
    { id: 2, name: 'Core Blast', duration: 20, exercises: 5 },
    { id: 3, name: 'Leg Power', duration: 40, exercises: 7 },
  ];

  const motivationalQuotes = [
    "The only bad workout is the one that didn't happen.",
    "Push yourself because no one else is going to do it for you.",
    "Your body can stand almost anything. It's your mind you have to convince.",
    "Success starts with self-discipline.",
  ];

  const [quote] = React.useState(
    motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
  );

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl  font-bold text-gray-900 dark:text-gray-100">
            Welcome back, John! 💪
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {quote}
          </p>
        </div>
        <Button 
          icon={Play} 
          size="lg"
          onClick={() => onNavigate('workouts')}
        >
          Start Workout
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card padding="default" gradient>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-500 rounded-lg">
              <Flame size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Current Streak</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.currentStreak} days
              </p>
            </div>
          </div>
        </Card>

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
            <div className="p-3 bg-green-500 rounded-lg">
              <Trophy size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Calories Burned</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats.caloriesBurned}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Weekly Goal Progress */}
      <Card padding="lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Weekly Goal</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {stats.weeklyCompleted} of {stats.weeklyGoal} workouts completed
            </p>
          </div>
          <Badge variant="success" icon={Target}>
            {Math.round((stats.weeklyCompleted / stats.weeklyGoal) * 100)}%
          </Badge>
        </div>
        <ProgressBar 
          value={stats.weeklyCompleted} 
          max={stats.weeklyGoal} 
          color="success"
          size="lg"
          showLabel={false}
        />
      </Card>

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
    </div>
  );
};

export default DashboardPage;