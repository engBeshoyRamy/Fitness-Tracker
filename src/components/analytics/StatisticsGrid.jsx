import React from 'react';
import { Dumbbell, Calendar, TrendingUp, Flame, Clock, Target } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const StatisticsGrid = ({ timeRange = 'month' }) => {
  const stats = {
    week: {
      totalWorkouts: 5,
      totalVolume: 44500,
      avgDuration: 48,
      caloriesBurned: 2275,
      currentStreak: 7,
      longestStreak: 14,
    },
    month: {
      totalWorkouts: 16,
      totalVolume: 152000,
      avgDuration: 52,
      caloriesBurned: 8750,
      currentStreak: 7,
      longestStreak: 14,
    },
    quarter: {
      totalWorkouts: 45,
      totalVolume: 412500,
      avgDuration: 52,
      caloriesBurned: 22500,
      currentStreak: 7,
      longestStreak: 14,
    },
    year: {
      totalWorkouts: 220,
      totalVolume: 2100000,
      avgDuration: 51,
      caloriesBurned: 112000,
      currentStreak: 7,
      longestStreak: 21,
    },
  };

  const data = stats[timeRange] || stats.month;

  const statCards = [
    {
      title: 'Total Workouts',
      value: data.totalWorkouts,
      icon: Dumbbell,
      color: 'purple',
      gradient: true,
      change: '+15%',
      changeType: 'positive',
    },
    {
      title: 'Total Volume',
      value: `${(data.totalVolume / 1000).toFixed(0)}K lbs`,
      icon: TrendingUp,
      color: 'blue',
      change: '+22%',
      changeType: 'positive',
    },
    {
      title: 'Avg Duration',
      value: `${data.avgDuration} min`,
      icon: Clock,
      color: 'green',
      change: '+5%',
      changeType: 'positive',
    },
    {
      title: 'Calories Burned',
      value: data.caloriesBurned.toLocaleString(),
      icon: Flame,
      color: 'orange',
      change: '+18%',
      changeType: 'positive',
    },
    {
      title: 'Current Streak',
      value: `${data.currentStreak} days`,
      icon: Calendar,
      color: 'red',
      change: 'Active',
      changeType: 'neutral',
    },
    {
      title: 'Longest Streak',
      value: `${data.longestStreak} days`,
      icon: Target,
      color: 'yellow',
      change: 'Record',
      changeType: 'neutral',
    },
  ];

  const colors = {
    purple: 'bg-purple-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    orange: 'bg-orange-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card 
            key={index} 
            padding="default" 
            gradient={stat.gradient}
            hover
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-3 ${colors[stat.color]} rounded-lg`}>
                <Icon size={24} className="text-white" />
              </div>
              {stat.change && (
                <Badge 
                  variant={
                    stat.changeType === 'positive' 
                      ? 'success' 
                      : stat.changeType === 'negative' 
                      ? 'danger' 
                      : 'default'
                  }
                  size="sm"
                >
                  {stat.change}
                </Badge>
              )}
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                {stat.title}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stat.value}
              </p>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default StatisticsGrid;