import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Activity, TrendingUp } from 'lucide-react';

const VolumeChart = () => {
  const { workoutLogs } = useApp();

  const chartData = useMemo(() => {
    if (!workoutLogs || workoutLogs.length === 0) return [];

    // Group workouts by week
    const weeklyData = {};

    workoutLogs.forEach(log => {
      const date = new Date(log.date);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay()); // Start of week (Sunday)
      const weekKey = weekStart.toISOString().split('T')[0];

      if (!weeklyData[weekKey]) {
        weeklyData[weekKey] = {
          week: weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          volume: 0,
          workouts: 0,
          calories: 0
        };
      }

      weeklyData[weekKey].volume += log.totalVolume || 0;
      weeklyData[weekKey].workouts += 1;
      weeklyData[weekKey].calories += log.caloriesBurned || 0;
    });

    // Convert to array and sort by date
    return Object.entries(weeklyData)
      .sort(([a], [b]) => new Date(a) - new Date(b))
      .slice(-8) // Last 8 weeks
      .map(([, data]) => data);
  }, [workoutLogs]);

  const volumeStats = useMemo(() => {
    if (chartData.length === 0) return null;

    const volumes = chartData.map(d => d.volume);
    const total = volumes.reduce((a, b) => a + b, 0);
    const average = total / volumes.length;
    const highest = Math.max(...volumes);
    
    return {
      total: (total / 1000).toFixed(1),
      average: (average / 1000).toFixed(1),
      highest: (highest / 1000).toFixed(1),
      totalWorkouts: chartData.reduce((a, b) => a + b.workouts, 0)
    };
  }, [chartData]);

  if (workoutLogs.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Weekly Volume</h2>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">No workout data yet</p>
          <p className="text-sm text-gray-500">Complete workouts to track your volume</p>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{payload[0].payload.week}</p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="font-medium text-purple-600">Volume: </span>
              <span className="text-gray-900 dark:text-white">{(payload[0].value / 1000).toFixed(1)}k kg</span>
            </p>
            <p className="text-sm">
              <span className="font-medium text-blue-600">Workouts: </span>
              <span className="text-gray-900 dark:text-white">{payload[0].payload.workouts}</span>
            </p>
            <p className="text-sm">
              <span className="font-medium text-green-600">Calories: </span>
              <span className="text-gray-900 dark:text-white">{payload[0].payload.calories}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Weekly Volume</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Last 8 weeks</p>
        </div>
        <div className="flex items-center gap-2 text-purple-600">
          <TrendingUp className="w-5 h-5" />
        </div>
      </div>

      {/* Stats Grid */}
      {volumeStats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-3">
            <p className="text-xs text-purple-600 dark:text-purple-400 mb-1">Total Volume</p>
            <p className="text-xl font-bold text-purple-700 dark:text-purple-300">{volumeStats.total}k kg</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-3">
            <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">Avg/Week</p>
            <p className="text-xl font-bold text-blue-700 dark:text-blue-300">{volumeStats.average}k kg</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-3">
            <p className="text-xs text-green-600 dark:text-green-400 mb-1">Best Week</p>
            <p className="text-xl font-bold text-green-700 dark:text-green-300">{volumeStats.highest}k kg</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg p-3">
            <p className="text-xs text-orange-600 dark:text-orange-400 mb-1">Workouts</p>
            <p className="text-xl font-bold text-orange-700 dark:text-orange-300">{volumeStats.totalWorkouts}</p>
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <defs>
              <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.9}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.9}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis 
              dataKey="week" 
              stroke="#9CA3AF"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#9CA3AF"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="volume" 
              fill="url(#volumeGradient)" 
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded"></div>
          <span className="text-gray-600 dark:text-gray-400">Volume (kg)</span>
        </div>
      </div>
    </div>
  );
};

export default VolumeChart;