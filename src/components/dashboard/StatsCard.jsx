import React from 'react';
import { Dumbbell, Flame, TrendingUp, Trophy, Target, Calendar } from 'lucide-react';
import Card from '../common/Card';

const StatsCard = ({ title, value, icon, color = 'purple', gradient = false }) => {
  const icons = {
    dumbbell: Dumbbell,
    flame: Flame,
    trending: TrendingUp,
    trophy: Trophy,
    target: Target,
    calendar: Calendar,
  };

  const colors = {
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
  };

  const Icon = icons[icon] || Dumbbell;
  const bgColor = colors[color] || colors.purple;

  return (
    <Card padding="default" gradient={gradient}>
      <div className="flex items-center gap-3">
        <div className={`p-3 ${bgColor} rounded-lg`}>
          <Icon size={24} className="text-white" />
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {value}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;