import React from 'react';
import { Trophy, TrendingUp, Calendar, Flame, Target, Edit, Trash2 } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';

const GoalCard = ({ goal, onEdit, onDelete }) => {
  const getGoalIcon = (type) => {
    switch (type) {
      case 'weight_loss':
        return TrendingUp;
      case 'muscle_gain':
        return Flame;
      case 'strength':
        return Trophy;
      case 'consistency':
        return Calendar;
      default:
        return Target;
    }
  };

  const getGoalColor = (progress) => {
    if (progress >= 90) return 'success';
    if (progress >= 50) return 'warning';
    return 'primary';
  };

  const Icon = getGoalIcon(goal.type);
  const progress = (goal.current / goal.target) * 100;

  return (
    <Card padding="lg" hover>
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Icon size={24} className="text-purple-500" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">
                {goal.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {new Date(goal.startDate).toLocaleDateString()} - {new Date(goal.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            {goal.status === 'completed' ? (
              <Badge variant="success" icon={Trophy}>
                Completed
              </Badge>
            ) : (
              <>
                <button
                  onClick={() => onEdit(goal)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => onDelete(goal.id)}
                  className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {goal.current} / {goal.target} {goal.type === 'consistency' ? 'workouts' : 'lbs'}
            </span>
            <span className="text-sm font-bold text-purple-500">
              {Math.round(progress)}%
            </span>
          </div>
          <ProgressBar 
            value={goal.current} 
            max={goal.target} 
            color={getGoalColor(progress)}
            showLabel={false}
          />
        </div>

        {/* Time remaining */}
        {goal.status === 'active' && (
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {(() => {
              const today = new Date();
              const end = new Date(goal.endDate);
              const daysLeft = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
              return daysLeft > 0 
                ? `${daysLeft} days remaining`
                : 'Goal deadline passed';
            })()}
          </div>
        )}
      </div>
    </Card>
  );
};

export default GoalCard;