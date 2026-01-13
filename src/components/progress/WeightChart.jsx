import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';

const WeightChart = () => {
  const { measurements } = useApp();

  const chartData = useMemo(() => {
    if (!measurements || measurements.length === 0) return [];

    // Sort by date (oldest first)
    const sorted = [...measurements].sort((a, b) => 
      new Date(a.date) - new Date(b.date)
    );

    return sorted.map(m => ({
      date: new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      weight: m.weight,
      fullDate: m.date
    }));
  }, [measurements]);

  const getWeightStats = useMemo(() => {
    if (chartData.length === 0) return null;

    const weights = chartData.map(d => d.weight);
    const latest = weights[weights.length - 1];
    const oldest = weights[0];
    const highest = Math.max(...weights);
    const lowest = Math.min(...weights);
    const change = latest - oldest;

    return {
      current: latest,
      change: change,
      changePercentage: ((change / oldest) * 100).toFixed(1),
      highest,
      lowest,
      average: (weights.reduce((a, b) => a + b, 0) / weights.length).toFixed(1),
      trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable'
    };
  }, [chartData]);

  const stats = getWeightStats;

  if (measurements.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Weight Progress</h2>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">No weight data yet</p>
          <p className="text-sm text-gray-500">Start tracking your weight to see your progress</p>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">{payload[0].payload.date}</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {payload[0].value.toFixed(1)} kg
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Weight Progress</h2>
        {stats && (
          <div className="flex items-center gap-2">
            {stats.trend === 'up' && (
              <div className="flex items-center gap-1 text-orange-600">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-medium">+{Math.abs(stats.change).toFixed(1)} kg</span>
              </div>
            )}
            {stats.trend === 'down' && (
              <div className="flex items-center gap-1 text-green-600">
                <TrendingDown className="w-5 h-5" />
                <span className="text-sm font-medium">-{Math.abs(stats.change).toFixed(1)} kg</span>
              </div>
            )}
            {stats.trend === 'stable' && (
              <div className="flex items-center gap-1 text-gray-600">
                <Minus className="w-5 h-5" />
                <span className="text-sm font-medium">Stable</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-3">
            <p className="text-xs text-purple-600 dark:text-purple-400 mb-1">Current</p>
            <p className="text-xl font-bold text-purple-700 dark:text-purple-300">{stats.current} kg</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-3">
            <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">Change</p>
            <p className="text-xl font-bold text-blue-700 dark:text-blue-300">
              {stats.change > 0 ? '+' : ''}{stats.change.toFixed(1)} kg
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-3">
            <p className="text-xs text-green-600 dark:text-green-400 mb-1">Lowest</p>
            <p className="text-xl font-bold text-green-700 dark:text-green-300">{stats.lowest} kg</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg p-3">
            <p className="text-xs text-orange-600 dark:text-orange-400 mb-1">Highest</p>
            <p className="text-xl font-bold text-orange-700 dark:text-orange-300">{stats.highest} kg</p>
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis 
              dataKey="date" 
              stroke="#9CA3AF"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#9CA3AF"
              style={{ fontSize: '12px' }}
              domain={['dataMin - 2', 'dataMax + 2']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="weight" 
              stroke="#8B5CF6" 
              strokeWidth={3}
              fill="url(#weightGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeightChart;