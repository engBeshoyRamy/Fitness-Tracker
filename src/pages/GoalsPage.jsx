import React, { useState } from 'react';
import { Target, Trophy, Plus, Calendar, TrendingUp, Flame, Award } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';

const GoalsPage = () => {
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState('active');

  const goals = [
    {
      id: 1,
      title: 'Lose 10 lbs',
      type: 'weight_loss',
      target: 10,
      current: 9,
      startDate: '2025-11-01',
      endDate: '2026-02-01',
      status: 'active',
    },
    {
      id: 2,
      title: 'Bench Press 225 lbs',
      type: 'strength',
      target: 225,
      current: 225,
      startDate: '2025-10-01',
      endDate: '2026-01-08',
      status: 'completed',
    },
    {
      id: 3,
      title: 'Workout 4x per week',
      type: 'consistency',
      target: 16,
      current: 12,
      startDate: '2026-01-01',
      endDate: '2026-01-31',
      status: 'active',
    },
    {
      id: 4,
      title: 'Build 5 lbs of muscle',
      type: 'muscle_gain',
      target: 5,
      current: 2.5,
      startDate: '2025-12-01',
      endDate: '2026-03-01',
      status: 'active',
    },
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Workout',
      description: 'Complete your first workout',
      icon: Trophy,
      unlocked: true,
      unlockedAt: '2025-10-15',
    },
    {
      id: 2,
      title: '10 Workouts',
      description: 'Complete 10 total workouts',
      icon: Flame,
      unlocked: true,
      unlockedAt: '2025-11-05',
    },
    {
      id: 3,
      title: '7-Day Streak',
      description: 'Workout for 7 consecutive days',
      icon: Calendar,
      unlocked: true,
      unlockedAt: '2026-01-10',
    },
    {
      id: 4,
      title: 'First PR',
      description: 'Set your first personal record',
      icon: TrendingUp,
      unlocked: true,
      unlockedAt: '2025-11-20',
    },
    {
      id: 5,
      title: '30-Day Streak',
      description: 'Workout for 30 consecutive days',
      icon: Flame,
      unlocked: false,
      unlockedAt: null,
    },
    {
      id: 6,
      title: '50 Workouts',
      description: 'Complete 50 total workouts',
      icon: Trophy,
      unlocked: false,
      unlockedAt: null,
    },
    {
      id: 7,
      title: 'Century Club',
      description: 'Complete 100 total workouts',
      icon: Award,
      unlocked: false,
      unlockedAt: null,
    },
    {
      id: 8,
      title: 'Weight Goal',
      description: 'Reach your target weight',
      icon: Target,
      unlocked: false,
      unlockedAt: null,
    },
  ];

  const activeGoals = goals.filter(g => g.status === 'active');
  const completedGoals = goals.filter(g => g.status === 'completed');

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Goals & Achievements
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track your progress and celebrate milestones
          </p>
        </div>
        <Button icon={Plus} onClick={() => setShowGoalModal(true)}>
          New Goal
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card padding="default" gradient>
          <div className="text-center">
            <Target size={32} className="mx-auto mb-2 text-purple-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Active Goals</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {activeGoals.length}
            </p>
          </div>
        </Card>

        <Card padding="default">
          <div className="text-center">
            <Trophy size={32} className="mx-auto mb-2 text-green-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {completedGoals.length}
            </p>
          </div>
        </Card>

        <Card padding="default">
          <div className="text-center">
            <Award size={32} className="mx-auto mb-2 text-yellow-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Achievements</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {achievements.filter(a => a.unlocked).length}/{achievements.length}
            </p>
          </div>
        </Card>

        <Card padding="default">
          <div className="text-center">
            <TrendingUp size={32} className="mx-auto mb-2 text-blue-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Avg Progress</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {Math.round(activeGoals.reduce((acc, g) => acc + (g.current / g.target * 100), 0) / activeGoals.length)}%
            </p>
          </div>
        </Card>
      </div>

      {/* Goals Section */}
      <Card padding="none">
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setSelectedTab('active')}
            className={`flex-1 px-6 py-4 font-medium transition-colors ${
              selectedTab === 'active'
                ? 'text-purple-500 border-b-2 border-purple-500'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            Active Goals ({activeGoals.length})
          </button>
          <button
            onClick={() => setSelectedTab('completed')}
            className={`flex-1 px-6 py-4 font-medium transition-colors ${
              selectedTab === 'completed'
                ? 'text-purple-500 border-b-2 border-purple-500'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            Completed ({completedGoals.length})
          </button>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {(selectedTab === 'active' ? activeGoals : completedGoals).map(goal => {
              const Icon = getGoalIcon(goal.type);
              const progress = (goal.current / goal.target) * 100;

              return (
                <Card key={goal.id} padding="lg" hover>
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
                      {goal.status === 'completed' && (
                        <Badge variant="success" icon={Trophy}>
                          Completed
                        </Badge>
                      )}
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
                  </div>
                </Card>
              );
            })}
          </div>

          {(selectedTab === 'active' ? activeGoals : completedGoals).length === 0 && (
            <div className="text-center py-12">
              <Target size={48} className="mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
                {selectedTab === 'active' 
                  ? 'No active goals. Create one to get started!'
                  : 'No completed goals yet. Keep working!'}
              </p>
              {selectedTab === 'active' && (
                <Button onClick={() => setShowGoalModal(true)}>
                  Create Your First Goal
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Achievements */}
      <Card padding="lg">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          Achievements
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map(achievement => {
            const Icon = achievement.icon;
            return (
              <Card
                key={achievement.id}
                padding="default"
                className={`text-center ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20'
                    : 'opacity-50'
                }`}
              >
                <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-400 to-orange-500'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}>
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1">
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {achievement.description}
                </p>
                {achievement.unlocked && (
                  <Badge variant="warning" size="sm">
                    {new Date(achievement.unlockedAt).toLocaleDateString()}
                  </Badge>
                )}
              </Card>
            );
          })}
        </div>
      </Card>

      {/* Create Goal Modal */}
      <Modal
        isOpen={showGoalModal}
        onClose={() => setShowGoalModal(false)}
        title="Create New Goal"
        size="md"
      >
        <div className="space-y-4">
          <Input label="Goal Title" placeholder="e.g., Lose 10 lbs" required />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Goal Type
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Strength</option>
              <option>Consistency</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Current" type="number" placeholder="0" />
            <Input label="Target" type="number" placeholder="10" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Start Date" type="date" required />
            <Input label="End Date" type="date" required />
          </div>

          <div className="flex gap-3 pt-4">
            <Button fullWidth variant="secondary" onClick={() => setShowGoalModal(false)}>
              Cancel
            </Button>
            <Button fullWidth onClick={() => setShowGoalModal(false)}>
              Create Goal
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GoalsPage;