import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import Card from '../common/Card';
import ProgressBar from '../common/ProgressBar';

const GoalProgress = ({ goals }) => {
  const activeGoals = goals.filter(g => g.status === 'active');
  
  const calculateOverallProgress = () => {
    if (activeGoals.length === 0) return 0;
    const totalProgress = activeGoals.reduce((sum, goal) => {
      return sum + (goal.current / goal.target * 100);
    }, 0);
    return Math.round(totalProgress / activeGoals.length);
  };

  const overallProgress = calculateOverallProgress();

  const getTrendIcon = (goal) => {
    const progress = (goal.current / goal.target) * 100;
    if (progress >= 75) return <TrendingUp className="text-green-500" size={20} />;
    if (progress >= 25) return <Minus className="text-yellow-500" size={20} />;
    return <TrendingDown className="text-red-500" size={20} />;
  };

  return (
    <Card padding="lg">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Overall Progress
      </h2>

      {/* Overall Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Average Goal Completion
          </span>
          <span className="text-2xl font-bold text-purple-500">
            {overallProgress}%
          </span>
        </div>
        <ProgressBar 
          value={overallProgress} 
          color={overallProgress >= 75 ? 'success' : overallProgress >= 50 ? 'warning' : 'primary'}
          size="lg"
          showLabel={false}
          animated
        />
      </div>

      {/* Individual Goal Progress */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Active Goals
        </h3>
        {activeGoals.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
            No active goals. Create one to get started!
          </p>
        ) : (
          activeGoals.map(goal => {
            const progress = (goal.current / goal.target) * 100;
            return (
              <div key={goal.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                {getTrendIcon(goal)}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {goal.title}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        progress >= 75 ? 'bg-green-500' : 
                        progress >= 50 ? 'bg-yellow-500' : 
                        'bg-purple-500'
                      }`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Stats Summary */}
      {activeGoals.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">On Track</p>
            <p className="text-xl font-bold text-green-500">
              {activeGoals.filter(g => (g.current / g.target) >= 0.5).length}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
            <p className="text-xl font-bold text-yellow-500">
              {activeGoals.filter(g => {
                const p = g.current / g.target;
                return p > 0 && p < 0.5;
              }).length}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Just Started</p>
            <p className="text-xl font-bold text-purple-500">
              {activeGoals.filter(g => g.current === 0).length}
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};

export default GoalProgress;