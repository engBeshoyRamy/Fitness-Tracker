import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Ruler, TrendingDown, TrendingUp } from 'lucide-react';

const BodyMeasurements = () => {
  const { measurements } = useApp();

  const measurementTypes = [
    { key: 'chest', label: 'Chest', color: '#8B5CF6' },
    { key: 'waist', label: 'Waist', color: '#3B82F6' },
    { key: 'hips', label: 'Hips', color: '#10B981' },
    { key: 'arms', label: 'Arms', color: '#F59E0B' },
    { key: 'legs', label: 'Legs', color: '#EF4444' }
  ];

  const chartData = useMemo(() => {
    if (!measurements || measurements.length === 0) return [];

    const sorted = [...measurements].sort((a, b) => 
      new Date(a.date) - new Date(b.date)
    );

    return sorted.map(m => ({
      date: new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      chest: m.chest || null,
      waist: m.waist || null,
      hips: m.hips || null,
      arms: m.arms || null,
      legs: m.legs || null,
      fullDate: m.date
    }));
  }, [measurements]);

  const getLatestMeasurements = useMemo(() => {
    if (measurements.length === 0) return null;
    return measurements[0];
  }, [measurements]);

  const getMeasurementChange = (key) => {
    if (measurements.length < 2) return null;
    
    const latest = measurements[0][key];
    const previous = measurements[1][key];
    
    if (!latest || !previous) return null;
    
    const change = latest - previous;
    return {
      value: Math.abs(change).toFixed(1),
      direction: change > 0 ? 'up' : 'down',
      percentage: ((Math.abs(change) / previous) * 100).toFixed(1)
    };
  };

  const latest = getLatestMeasurements;

  if (measurements.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Body Measurements</h2>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Ruler className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">No measurements yet</p>
          <p className="text-sm text-gray-500">Add your first measurement to start tracking</p>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{payload[0].payload.date}</p>
          <div className="space-y-1">
            {payload.map((entry, index) => (
              entry.value && (
                <p key={index} className="text-sm">
                  <span className="font-medium" style={{ color: entry.color }}>{entry.name}: </span>
                  <span className="text-gray-900 dark:text-white">{entry.value} cm</span>
                </p>
              )
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Current Measurements */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Current Measurements</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {measurementTypes.map((type) => {
            const value = latest?.[type.key];
            const change = getMeasurementChange(type.key);
            
            return (
              <div 
                key={type.key}
                className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{type.label}</span>
                  <Ruler className="w-4 h-4 text-gray-400" />
                </div>
                
                {value ? (
                  <>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {value} <span className="text-sm font-normal text-gray-500">cm</span>
                    </p>
                    {change && (
                      <div className={`flex items-center gap-1 text-sm ${
                        change.direction === 'down' ? 'text-green-600' : 'text-orange-600'
                      }`}>
                        {change.direction === 'down' ? (
                          <TrendingDown className="w-4 h-4" />
                        ) : (
                          <TrendingUp className="w-4 h-4" />
                        )}
                        <span>{change.direction === 'down' ? '-' : '+'}{change.value} cm</span>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-gray-400 text-sm">Not measured</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Body Fat Percentage */}
        {latest?.bodyFat && (
          <div className="mt-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Body Fat %</span>
              <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {latest.bodyFat}%
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Measurement Trends Chart */}
      {chartData.length > 1 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Measurement Trends</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis 
                  dataKey="date" 
                  stroke="#9CA3AF"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                {measurementTypes.map((type) => (
                  <Line 
                    key={type.key}
                    type="monotone" 
                    dataKey={type.key} 
                    stroke={type.color}
                    strokeWidth={2}
                    name={type.label}
                    dot={{ fill: type.color, r: 4 }}
                    activeDot={{ r: 6 }}
                    connectNulls
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Measurement History */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Measurement History</h2>
        
        <div className="space-y-3">
          {measurements.slice(0, 5).map((measurement, index) => (
            <div 
              key={measurement.id}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {new Date(measurement.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {measurement.weight && <span>Weight: {measurement.weight} kg</span>}
                  {measurement.bodyFat && <span>BF%: {measurement.bodyFat}%</span>}
                  {measurement.chest && <span>Chest: {measurement.chest} cm</span>}
                  {measurement.waist && <span>Waist: {measurement.waist} cm</span>}
                </div>
              </div>
              {index === 0 && (
                <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-full">
                  Latest
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BodyMeasurements;