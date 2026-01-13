import React, { useState, useEffect } from 'react';
import StatsCard from './StatsCard';
import RecentWorkouts from './RecentWorkouts';
import QuickActions from './QuickActions';
import StreakCounter from './StreakCounter';
import MotivationalQuote from './MotivationalQuote';
import Card from '../common/Card';
import ProgressBar from '../common/ProgressBar';
import Badge from '../common/Badge';
import { Target } from 'lucide-react';
import { getData } from '../../services/storageService';
import { STORAGE_KEYS } from '../../utils/constants';

const DashboardHome = ({ onNavigate, onStartWorkout }) => {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    currentStreak: 0,
    totalVolume: 0,
    caloriesBurned: 0,
  });

  const [weeklyGoal, setWeeklyGoal] = useState({
    target: 4,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // جلب الـ workout logs
      const logs = await getData(STORAGE_KEYS.WORKOUT_LOGS) || [];
      
      // حساب الإحصائيات
      const calculatedStats = calculateStats(logs);
      setStats(calculatedStats);
      
      // حساب التمارين هذا الأسبوع
      const thisWeek = calculateThisWeek(logs);
      setWeeklyGoal({
        target: 4,
        completed: thisWeek,
      });
      
      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setLoading(false);
    }
  };

  const calculateStats = (logs) => {
    if (!logs || logs.length === 0) {
      return {
        totalWorkouts: 0,
        currentStreak: 0,
        totalVolume: 0,
        caloriesBurned: 0,
      };
    }

    // إجمالي التمارين
    const totalWorkouts = logs.length;

    // حساب الـ Streak
    const currentStreak = calculateStreak(logs);

    // إجمالي الوزن المرفوع (Volume)
    const totalVolume = logs.reduce((sum, log) => {
      return sum + (log.exercises || []).reduce((exSum, ex) => {
        return exSum + (ex.sets || []).reduce((setSum, set) => {
          if (set.completed) {
            return setSum + (parseFloat(set.weight) || 0) * (parseInt(set.reps) || 0);
          }
          return setSum;
        }, 0);
      }, 0);
    }, 0);

    // إجمالي السعرات المحروقة (تقديري: 5 سعر لكل كيلو مرفوع)
    const caloriesBurned = Math.round(totalVolume * 0.5);

    return {
      totalWorkouts,
      currentStreak,
      totalVolume: Math.round(totalVolume),
      caloriesBurned,
    };
  };

  const calculateStreak = (logs) => {
    if (!logs || logs.length === 0) return 0;

    const sortedLogs = [...logs].sort((a, b) => {
      return new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt);
    });

    let currentStreak = 0;
    let lastDate = null;

    for (const log of sortedLogs) {
      const logDate = new Date(log.date || log.createdAt);
      logDate.setHours(0, 0, 0, 0);

      if (!lastDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (logDate.getTime() === today.getTime() || logDate.getTime() === yesterday.getTime()) {
          currentStreak = 1;
          lastDate = logDate;
        } else {
          break;
        }
      } else {
        const dayDiff = Math.floor((lastDate - logDate) / (1000 * 60 * 60 * 24));
        if (dayDiff === 1) {
          currentStreak++;
          lastDate = logDate;
        } else {
          break;
        }
      }
    }

    return currentStreak;
  };

  const calculateThisWeek = (logs) => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    return logs.filter(log => {
      const logDate = new Date(log.date || log.createdAt);
      return logDate >= oneWeekAgo;
    }).length;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className=" text-3xl font-bold text-gray-900 dark:text-gray-100 ">
          Welcome back, John! 💪
        </h1>
        <MotivationalQuote />
      </div>

      {/* Quick Actions */}
      <QuickActions onNavigate={onNavigate} onStartWorkout={onStartWorkout} />

      {/* Streak Counter */}
      <StreakCounter currentStreak={stats.currentStreak} />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Workouts"
          value={stats.totalWorkouts}
          icon="dumbbell"
          color="purple"
        />
        <StatsCard
          title="Current Streak"
          value={`${stats.currentStreak} days`}
          icon="flame"
          color="orange"
          gradient
        />
        <StatsCard
          title="Total Volume"
          value={`${(stats.totalVolume / 1000).toFixed(1)}K lbs`}
          icon="trending"
          color="blue"
        />
        <StatsCard
          title="Calories Burned"
          value={stats.caloriesBurned}
          icon="trophy"
          color="green"
        />
      </div>

      {/* Weekly Goal Progress */}
      <Card padding="lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Weekly Goal</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {weeklyGoal.completed} of {weeklyGoal.target} workouts completed
            </p>
          </div>
          <Badge variant="success" icon={Target}>
            {Math.round((weeklyGoal.completed / weeklyGoal.target) * 100)}%
          </Badge>
        </div>
        <ProgressBar 
          value={weeklyGoal.completed} 
          max={weeklyGoal.target} 
          color="success"
          size="lg"
          showLabel={false}
        />
      </Card>

      {/* Recent Workouts */}
      <RecentWorkouts onNavigate={onNavigate} onStartWorkout={onStartWorkout} />
    </div>
  );
};

export default DashboardHome;