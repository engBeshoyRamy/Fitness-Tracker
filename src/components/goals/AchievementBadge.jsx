import React from 'react';
import { Lock } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';

const AchievementBadge = ({ achievement }) => {
  const Icon = achievement.icon;

  return (
    <Card
      padding="default"
      className={`text-center ${
        achievement.unlocked
          ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20'
          : 'opacity-60'
      }`}
    >
      <div className="space-y-3">
        {/* Icon */}
        <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
          achievement.unlocked
            ? 'bg-gradient-to-br from-yellow-400 to-orange-500'
            : 'bg-gray-300 dark:bg-gray-600'
        }`}>
          {achievement.unlocked ? (
            <Icon size={32} className="text-white" />
          ) : (
            <Lock size={32} className="text-gray-500 dark:text-gray-400" />
          )}
        </div>

        {/* Title */}
        <div>
          <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1">
            {achievement.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {achievement.description}
          </p>
        </div>

        {/* Unlocked Date or Progress */}
        {achievement.unlocked ? (
          <Badge variant="warning" size="sm">
            {new Date(achievement.unlockedAt).toLocaleDateString()}
          </Badge>
        ) : achievement.progress !== undefined ? (
          <div className="space-y-1">
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {achievement.progress} / {achievement.total}
            </div>
            <ProgressBar
              value={achievement.progress}
              max={achievement.total}
              size="sm"
              showLabel={false}
              color="warning"
            />
          </div>
        ) : (
          <Badge variant="default" size="sm" icon={Lock}>
            Locked
          </Badge>
        )}
      </div>
    </Card>
  );
};

export default AchievementBadge;