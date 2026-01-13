import React, { useState, useEffect } from 'react';
import { Flame, Calendar, Trophy, TrendingUp } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { getData } from '../../services/storageService';
import { STORAGE_KEYS } from '../../utils/constants';

const StreakCounter = () => {
  const [streakData, setStreakData] = useState({
    currentStreak: 0,
    longestStreak: 0,
    totalWorkouts: 0,
    weekProgress: [false, false, false, false, false, false, false],
    thisWeekCount: 0
  });
  const [loading, setLoading] = useState(true);

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  useEffect(() => {
    loadStreakData();
  }, []);

  const loadStreakData = async () => {
    try {
      setLoading(true);
      const logs = await getData(STORAGE_KEYS.WORKOUT_LOGS) || [];
      
      if (logs.length === 0) {
        setLoading(false);
        return;
      }

      // حساب الـ Streak
      const { current, longest } = calculateStreak(logs);
      
      // حساب التمارين آخر 7 أيام
      const weekProgress = getWeekProgress(logs);
      const thisWeekCount = weekProgress.filter(day => day).length;

      setStreakData({
        currentStreak: current,
        longestStreak: longest,
        totalWorkouts: logs.length,
        weekProgress,
        thisWeekCount
      });

      setLoading(false);
    } catch (error) {
      console.error('Error loading streak data:', error);
      setLoading(false);
    }
  };

  /**
   * حساب الـ Current و Longest Streak
   */
  const calculateStreak = (logs) => {
    if (!logs || logs.length === 0) {
      return { current: 0, longest: 0 };
    }

    // ترتيب التمارين من الأحدث للأقدم
    const sortedLogs = [...logs].sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
    });

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    let lastDate = null;
    let streakActive = true;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    sortedLogs.forEach((log, index) => {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);

      if (index === 0) {
        // أول تمرين (الأحدث)
        // لازم يكون النهارده أو إمبارح علشان الـ streak يكون active
        if (logDate.getTime() === today.getTime() || logDate.getTime() === yesterday.getTime()) {
          currentStreak = 1;
          tempStreak = 1;
          lastDate = logDate;
        } else {
          // آخر تمرين كان قبل إمبارح = الـ streak انقطع
          streakActive = false;
          tempStreak = 1;
          lastDate = logDate;
        }
      } else {
        // باقي التمارين
        const dayDiff = Math.floor((lastDate - logDate) / (1000 * 60 * 60 * 24));

        if (dayDiff === 1) {
          // يوم متتالي
          tempStreak++;
          if (streakActive) {
            currentStreak++;
          }
        } else if (dayDiff > 1) {
          // فيه فجوة = الـ streak انقطع
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
          streakActive = false;
        }
        // لو dayDiff === 0 (نفس اليوم) = مش بنزود حاجة

        lastDate = logDate;
      }
    });

    longestStreak = Math.max(longestStreak, tempStreak, currentStreak);

    return {
      current: currentStreak,
      longest: longestStreak
    };
  };

  /**
   * جلب التمارين آخر 7 أيام
   */
  const getWeekProgress = (logs) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // آخر 7 أيام بدءاً من الأحد
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // رجوع لبداية الأسبوع (الأحد)

    const weekProgress = [false, false, false, false, false, false, false];

    logs.forEach(log => {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);

      // حساب الفرق بالأيام من بداية الأسبوع
      const daysSinceStart = Math.floor((logDate - startOfWeek) / (1000 * 60 * 60 * 24));

      // لو التمرين في نطاق آخر 7 أيام
      if (daysSinceStart >= 0 && daysSinceStart < 7) {
        weekProgress[daysSinceStart] = true;
      }
    });

    return weekProgress;
  };

  /**
   * رسالة تحفيزية حسب الـ Streak
   */
  const getMotivationalMessage = () => {
    const { currentStreak } = streakData;
    
    if (currentStreak === 0) {
      return "Start your journey today! 💪";
    } else if (currentStreak === 1) {
      return "Great start! Keep it up! 🔥";
    } else if (currentStreak < 7) {
      return "You're on fire! Keep going! 🚀";
    } else if (currentStreak < 30) {
      return "Amazing dedication! 🏆";
    } else {
      return "You're unstoppable! Legend! 👑";
    }
  };

  /**
   * الـ Badges حسب الإنجازات
   */
  const getAchievementBadges = () => {
    const badges = [];
    const { currentStreak, thisWeekCount } = streakData;

    if (currentStreak >= 7) {
      badges.push({ label: 'Week Warrior', icon: Flame, variant: 'primary' });
    }
    if (currentStreak >= 30) {
      badges.push({ label: 'Month Master', icon: Trophy, variant: 'warning' });
    }
    if (thisWeekCount >= 5) {
      badges.push({ label: 'On Fire!', icon: TrendingUp, variant: 'success' });
    }
    if (thisWeekCount > 0) {
      badges.push({ 
        label: `${thisWeekCount} days this week`, 
        icon: Calendar, 
        variant: 'default' 
      });
    }

    return badges;
  };

  if (loading) {
    return (
      <Card padding="lg">
        <div className="animate-pulse space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
            <div className="flex-1">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  const badges = getAchievementBadges();

  return (
    <Card padding="lg" gradient>
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-full">
              <Flame size={32} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {streakData.currentStreak} Day Streak! 🔥
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {getMotivationalMessage()}
              </p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Longest Streak</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {streakData.longestStreak} days
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Workouts</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {streakData.totalWorkouts}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Week Progress - آخر 7 أيام */}
        <div className="flex justify-between gap-2">
          {daysOfWeek.map((day, index) => (
            <div key={day} className="flex-1">
              <div className="text-center">
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                  {day}
                </p>
                <div
                  className={`w-full h-2 rounded-full transition-all ${
                    streakData.weekProgress[index]
                      ? 'bg-gradient-to-r from-green-500 to-green-600'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Badges */}
        {badges.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {badges.map((badge, index) => (
              <Badge 
                key={index} 
                variant={badge.variant} 
                icon={badge.icon}
              >
                {badge.label}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StreakCounter;