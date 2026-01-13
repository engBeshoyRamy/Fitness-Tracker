import React, { useState, useEffect } from 'react';
import { TrendingUp, Calendar, Dumbbell, Target, Award, Activity, Flame, Clock } from 'lucide-react';
import { getData } from '../services/storageService';
import { STORAGE_KEYS } from '../utils/constants';

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [workoutLogs, setWorkoutLogs] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWorkoutData();
  }, [timeRange]);

  const loadWorkoutData = async () => {
    try {
      setLoading(true);
      const logs = await getData(STORAGE_KEYS.WORKOUT_LOGS) || [];
      setWorkoutLogs(logs);
      
      const calculatedAnalytics = calculateAnalytics(logs, timeRange);
      setAnalytics(calculatedAnalytics);
      setLoading(false);
    } catch (error) {
      console.error('Error loading workout data:', error);
      setLoading(false);
    }
  };

  const calculateAnalytics = (logs, range) => {
    const now = new Date();
    let startDate;

    // تحديد الفترة الزمنية
    switch(range) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case 'year':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }

    // فلترة الـ logs حسب الفترة
    const filteredLogs = logs.filter(log => {
      const logDate = new Date(log.date || log.createdAt);
      return logDate >= startDate && logDate <= now;
    });

    // حساب الإحصائيات الأساسية
    const totalWorkouts = filteredLogs.length;
    const totalSets = filteredLogs.reduce((sum, log) => {
      return sum + (log.exercises || []).reduce((exSum, ex) => {
        return exSum + (ex.sets || []).length;
      }, 0);
    }, 0);

    const totalWeight = filteredLogs.reduce((sum, log) => {
      return sum + (log.exercises || []).reduce((exSum, ex) => {
        return exSum + (ex.sets || []).reduce((setSum, set) => {
          return setSum + (parseFloat(set.weight) || 0) * (parseInt(set.reps) || 0);
        }, 0);
      }, 0);
    }, 0);

    const totalTime = filteredLogs.reduce((sum, log) => {
      return sum + (parseInt(log.duration) || 0);
    }, 0);

    // حساب الـ Streak
    const streak = calculateStreak(logs);

    // حساب أفضل التمارين
    const topExercises = calculateTopExercises(filteredLogs);

    // حساب توزيع العضلات
    const muscleGroups = calculateMuscleGroups(filteredLogs);

    // حساب النشاط الأسبوعي
    const weeklyActivity = calculateWeeklyActivity(filteredLogs);

    // حساب الأرقام القياسية
    const personalRecords = calculatePersonalRecords(logs);

    return {
      stats: {
        totalWorkouts,
        totalSets,
        totalWeight: Math.round(totalWeight),
        totalTime,
        currentStreak: streak.current,
        bestStreak: streak.best,
      },
      topExercises,
      muscleGroups,
      weeklyActivity,
      personalRecords,
    };
  };

  const calculateStreak = (logs) => {
    if (logs.length === 0) return { current: 0, best: 0 };

    // ترتيب الـ logs من الأحدث للأقدم
    const sortedLogs = [...logs].sort((a, b) => {
      return new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt);
    });

    let currentStreak = 0;
    let bestStreak = 0;
    let tempStreak = 0;
    let lastDate = null;

    sortedLogs.forEach((log) => {
      const logDate = new Date(log.date || log.createdAt);
      logDate.setHours(0, 0, 0, 0);

      if (!lastDate) {
        tempStreak = 1;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (logDate.getTime() === today.getTime()) {
          currentStreak = 1;
        }
      } else {
        const dayDiff = Math.floor((lastDate - logDate) / (1000 * 60 * 60 * 24));
        if (dayDiff === 1) {
          tempStreak++;
          if (currentStreak > 0) currentStreak++;
        } else if (dayDiff > 1) {
          bestStreak = Math.max(bestStreak, tempStreak);
          tempStreak = 1;
          if (currentStreak > 0) {
            bestStreak = Math.max(bestStreak, currentStreak);
            currentStreak = 0;
          }
        }
      }

      lastDate = logDate;
    });

    bestStreak = Math.max(bestStreak, tempStreak, currentStreak);

    return { current: currentStreak, best: bestStreak };
  };

  const calculateTopExercises = (logs) => {
    const exerciseStats = {};

    logs.forEach(log => {
      (log.exercises || []).forEach(ex => {
        if (!ex || !ex.name) return; // Skip invalid exercises
        
        if (!exerciseStats[ex.name]) {
          exerciseStats[ex.name] = {
            name: ex.name,
            sets: 0,
            weight: 0,
          };
        }
        exerciseStats[ex.name].sets += (ex.sets || []).length;
        exerciseStats[ex.name].weight += (ex.sets || []).reduce((sum, set) => {
          return sum + ((parseFloat(set.weight) || 0) * (parseInt(set.reps) || 0));
        }, 0);
      });
    });

    const sorted = Object.values(exerciseStats)
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 5);

    const maxWeight = sorted[0]?.weight || 1;

    return sorted.map(ex => ({
      ...ex,
      weight: Math.round(ex.weight),
      percentage: Math.round((ex.weight / maxWeight) * 100),
    }));
  };

  const calculateMuscleGroups = (logs) => {
    const muscleStats = {
      Chest: 0,
      Back: 0,
      Legs: 0,
      Shoulders: 0,
      Arms: 0,
    };

    const muscleMapping = {
      'bench press': 'Chest',
      'incline bench': 'Chest',
      'chest press': 'Chest',
      'push-ups': 'Chest',
      'dumbbell press': 'Chest',
      
      'squat': 'Legs',
      'leg press': 'Legs',
      'lunges': 'Legs',
      'leg curl': 'Legs',
      'leg extension': 'Legs',
      
      'deadlift': 'Back',
      'pull-up': 'Back',
      'row': 'Back',
      'lat pulldown': 'Back',
      
      'shoulder press': 'Shoulders',
      'lateral raise': 'Shoulders',
      'front raise': 'Shoulders',
      
      'bicep curl': 'Arms',
      'tricep': 'Arms',
      'hammer curl': 'Arms',
    };

    logs.forEach(log => {
      (log.exercises || []).forEach(ex => {
        if (!ex || !ex.name) return; // Skip if exercise has no name
        const exName = ex.name.toLowerCase();
        let muscle = 'Arms'; // default
        
        for (const [key, value] of Object.entries(muscleMapping)) {
          if (exName.includes(key)) {
            muscle = value;
            break;
          }
        }

        const totalWeight = (ex.sets || []).reduce((sum, set) => {
          return sum + (parseFloat(set.weight) || 0) * (parseInt(set.reps) || 0);
        }, 0);

        muscleStats[muscle] += totalWeight;
      });
    });

    const maxWeight = Math.max(...Object.values(muscleStats), 1);
    const colors = {
      Chest: 'from-purple-500 to-pink-500',
      Back: 'from-blue-500 to-cyan-500',
      Legs: 'from-green-500 to-emerald-500',
      Shoulders: 'from-orange-500 to-red-500',
      Arms: 'from-yellow-500 to-orange-500',
    };

    return Object.entries(muscleStats)
      .map(([name, weight]) => ({
        name,
        percentage: Math.round((weight / maxWeight) * 100),
        color: colors[name],
      }))
      .sort((a, b) => b.percentage - a.percentage);
  };

  const calculateWeeklyActivity = (logs) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weekData = days.map(day => ({ day, workouts: 0, height: 0 }));

    const now = new Date();
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      last7Days.push(date);
    }

    logs.forEach(log => {
      const logDate = new Date(log.date || log.createdAt);
      last7Days.forEach((day, index) => {
        if (logDate.toDateString() === day.toDateString()) {
          weekData[day.getDay()].workouts++;
        }
      });
    });

    const maxWorkouts = Math.max(...weekData.map(d => d.workouts), 1);
    weekData.forEach(day => {
      day.height = day.workouts > 0 ? Math.max((day.workouts / maxWorkouts) * 100, 20) : 0;
    });

    // إعادة ترتيب الأسبوع ليبدأ من الاثنين
    const reordered = [
      weekData[1], // Mon
      weekData[2], // Tue
      weekData[3], // Wed
      weekData[4], // Thu
      weekData[5], // Fri
      weekData[6], // Sat
      weekData[0], // Sun
    ];

    return reordered;
  };

  const calculatePersonalRecords = (logs) => {
    const records = {};

    logs.forEach(log => {
      (log.exercises || []).forEach(ex => {
        if (!ex || !ex.name) return; // Skip invalid exercises
        
        (ex.sets || []).forEach(set => {
          const weight = parseFloat(set.weight) || 0;
          if (!records[ex.name] || weight > records[ex.name].weight) {
            records[ex.name] = {
              exercise: ex.name,
              weight,
              date: log.date || log.createdAt,
            };
          }
        });
      });
    });

    return Object.values(records)
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 3);
  };

  const getTimeRangeLabel = () => {
    switch(timeRange) {
      case 'week': return 'Last 7 Days';
      case 'month': return 'This Month';
      case 'year': return 'This Year';
      default: return 'Last 7 Days';
    }
  };

  if (loading || !analytics) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner w-16 h-16 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading Analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Track your progress and achievements - {getTimeRangeLabel()}
            </p>
          </div>
          <div className="flex gap-2">
            {['week', 'month', 'year'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  timeRange === range
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white transform transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <Dumbbell size={32} />
              <div className="text-right">
                <p className="text-purple-100 text-sm">Total Workouts</p>
                <p className="text-3xl font-bold">{analytics.stats.totalWorkouts}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-purple-100 text-sm">
              <TrendingUp size={16} />
              <span>Keep it up! 💪</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white transform transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <Activity size={32} />
              <div className="text-right">
                <p className="text-blue-100 text-sm">Total Sets</p>
                <p className="text-3xl font-bold">{analytics.stats.totalSets}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-blue-100 text-sm">
              <TrendingUp size={16} />
              <span>Great volume! 🔥</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white transform transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <Target size={32} />
              <div className="text-right">
                <p className="text-green-100 text-sm">Total Weight</p>
                <p className="text-3xl font-bold">
                  {analytics.stats.totalWeight >= 1000 
                    ? `${(analytics.stats.totalWeight / 1000).toFixed(1)}k` 
                    : analytics.stats.totalWeight}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-green-100 text-sm">
              <TrendingUp size={16} />
              <span>Strong! 💯</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white transform transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <Flame size={32} />
              <div className="text-right">
                <p className="text-orange-100 text-sm">Current Streak</p>
                <p className="text-3xl font-bold">{analytics.stats.currentStreak}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-orange-100 text-sm">
              <Award size={16} />
              <span>Best: {analytics.stats.bestStreak} days</span>
            </div>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Weekly Activity
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Calendar size={16} />
              <span>{getTimeRangeLabel()}</span>
            </div>
          </div>
          <div className="flex items-end justify-between gap-4 h-64">
            {analytics.weeklyActivity.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-3">
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden relative" style={{ height: '200px' }}>
                  <div 
                    className={`absolute bottom-0 w-full bg-gradient-to-t from-purple-600 to-blue-600 transition-all duration-500 rounded-t-lg ${
                      day.workouts > 0 ? 'opacity-100' : 'opacity-30'
                    }`}
                    style={{ height: `${day.height}%` }}
                  >
                    {day.workouts > 0 && (
                      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">
                        {day.workouts}
                      </div>
                    )}
                  </div>
                </div>
                <span className={`text-sm font-semibold ${
                  day.workouts > 0 
                    ? 'text-purple-600 dark:text-purple-400' 
                    : 'text-gray-400 dark:text-gray-600'
                }`}>
                  {day.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top Exercises */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Top Exercises {timeRange === 'week' ? 'This Week' : timeRange === 'month' ? 'This Month' : 'This Year'}
            </h2>
            {analytics.topExercises.length > 0 ? (
              <div className="space-y-6">
                {analytics.topExercises.map((exercise, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">
                        {exercise.name}
                      </h3>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {exercise.sets} sets
                        </p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                          {exercise.weight.toLocaleString()} lbs
                        </p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${exercise.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Dumbbell className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No exercises logged yet</p>
              </div>
            )}
          </div>

          {/* Muscle Group Progress */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Muscle Group Progress
            </h2>
            <div className="space-y-4">
              {analytics.muscleGroups.map((group, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {group.name}
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      {group.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                    <div 
                      className={`bg-gradient-to-r ${group.color} h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2`}
                      style={{ width: `${group.percentage}%` }}
                    >
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Clock className="text-purple-600 dark:text-purple-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Time</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {Math.floor(analytics.stats.totalTime / 60)}h {analytics.stats.totalTime % 60}m
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Target className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Sets/Workout</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {analytics.stats.totalWorkouts > 0 
                    ? (analytics.stats.totalSets / analytics.stats.totalWorkouts).toFixed(1)
                    : 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <Award className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Weight/Set</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {analytics.stats.totalSets > 0
                    ? (analytics.stats.totalWeight / analytics.stats.totalSets).toFixed(0)
                    : 0} lbs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Records */}
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <h2 className="text-2xl font-bold mb-4">🏆 Personal Records</h2>
          {analytics.personalRecords.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-4">
              {analytics.personalRecords.map((record, index) => (
                <div key={index} className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <p className="text-purple-100 text-sm mb-1">{record.exercise}</p>
                  <p className="text-3xl font-bold">{record.weight} lbs</p>
                  <p className="text-purple-200 text-xs mt-1">
                    Set on {new Date(record.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-white/10 backdrop-blur rounded-lg">
              <Award className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Start working out to set your first PR!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;