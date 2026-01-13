import React, { useState } from 'react';
import { Trophy, Flame, Calendar, TrendingUp, Award, Target, Dumbbell, Zap } from 'lucide-react';
import AchievementBadge from './AchievementBadge';
import Card from '../common/Card';
import Badge from '../common/Badge';

const AchievementsList = () => {
  const [filter, setFilter] = useState('all');

  const achievements = [
    {
      id: 1,
      title: 'First Workout',
      description: 'Complete your first workout',
      icon: Trophy,
      unlocked: true,
      unlockedAt: '2025-10-15',
      category: 'milestone',
    },
    {
      id: 2,
      title: '10 Workouts',
      description: 'Complete 10 total workouts',
      icon: Flame,
      unlocked: true,
      unlockedAt: '2025-11-05',
      category: 'milestone',
    },
    {
      id: 3,
      title: '7-Day Streak',
      description: 'Workout for 7 consecutive days',
      icon: Calendar,
      unlocked: true,
      unlockedAt: '2026-01-10',
      category: 'streak',
    },
    {
      id: 4,
      title: 'First PR',
      description: 'Set your first personal record',
      icon: TrendingUp,
      unlocked: true,
      unlockedAt: '2025-11-20',
      category: 'performance',
    },
    {
      id: 5,
      title: '30-Day Streak',
      description: 'Workout for 30 consecutive days',
      icon: Flame,
      unlocked: false,
      unlockedAt: null,
      category: 'streak',
      progress: 23,
      total: 30,
    },
    {
      id: 6,
      title: '50 Workouts',
      description: 'Complete 50 total workouts',
      icon: Trophy,
      unlocked: false,
      unlockedAt: null,
      category: 'milestone',
      progress: 45,
      total: 50,
    },
    {
      id: 7,
      title: 'Century Club',
      description: 'Complete 100 total workouts',
      icon: Award,
      unlocked: false,
      unlockedAt: null,
      category: 'milestone',
      progress: 45,
      total: 100,
    },
    {
      id: 8,
      title: 'Weight Goal',
      description: 'Reach your target weight',
      icon: Target,
      unlocked: false,
      unlockedAt: null,
      category: 'goal',
      progress: 9,
      total: 10,
    },
    {
      id: 9,
      title: 'Heavy Lifter',
      description: 'Lift 10,000 lbs total volume in one workout',
      icon: Dumbbell,
      unlocked: false,
      unlockedAt: null,
      category: 'performance',
    },
    {
      id: 10,
      title: 'Speed Demon',
      description: 'Complete a workout in under 30 minutes',
      icon: Zap,
      unlocked: false,
      unlockedAt: null,
      category: 'performance',
    },
  ];

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'unlocked', label: 'Unlocked' },
    { id: 'locked', label: 'Locked' },
    { id: 'milestone', label: 'Milestones' },
    { id: 'streak', label: 'Streaks' },
    { id: 'performance', label: 'Performance' },
  ];

  const filteredAchievements = achievements.filter(achievement => {
    if (filter === 'all') return true;
    if (filter === 'unlocked') return achievement.unlocked;
    if (filter === 'locked') return !achievement.unlocked;
    return achievement.category === filter;
  });

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <Card padding="lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Achievements
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {unlockedCount} of {achievements.length} unlocked
          </p>
        </div>
        <Badge variant="warning" icon={Trophy}>
          {Math.round((unlockedCount / achievements.length) * 100)}%
        </Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f.id
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements.map(achievement => (
          <AchievementBadge
            key={achievement.id}
            achievement={achievement}
          />
        ))}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No achievements found in this category
          </p>
        </div>
      )}
    </Card>
  );
};

export default AchievementsList;