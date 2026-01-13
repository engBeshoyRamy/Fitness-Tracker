import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import WeightChart from './WeightChart';
import VolumeChart from './VolumeChart';
import BodyMeasurements from './BodyMeasurements';
import PhotoComparison from './PhotoComparison';
import PersonalRecords from './PersonalRecords';
import MeasurementForm from './MeasurementForm';
import { TrendingUp, Scale, Camera, Trophy, Plus } from 'lucide-react';

const ProgressTracker = () => {
  const { measurements, workoutLogs } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [showMeasurementForm, setShowMeasurementForm] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'measurements', label: 'Measurements', icon: Scale },
    { id: 'photos', label: 'Photos', icon: Camera },
    { id: 'records', label: 'Personal Records', icon: Trophy }
  ];

  const getLatestMeasurement = () => {
    if (measurements.length === 0) return null;
    return measurements[0];
  };

  const getWeightChange = () => {
    if (measurements.length < 2) return null;
    const latest = measurements[0].weight;
    const oldest = measurements[measurements.length - 1].weight;
    const change = latest - oldest;
    return {
      amount: Math.abs(change).toFixed(1),
      direction: change > 0 ? 'up' : 'down',
      percentage: ((Math.abs(change) / oldest) * 100).toFixed(1)
    };
  };

  const getTotalVolume = () => {
    return workoutLogs.reduce((total, log) => total + (log.totalVolume || 0), 0);
  };

  const latest = getLatestMeasurement();
  const weightChange = getWeightChange();
  const totalVolume = getTotalVolume();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Progress Tracker
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Track your fitness journey and celebrate your achievements
            </p>
          </div>
          <button
            onClick={() => setShowMeasurementForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Add Measurement</span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Scale className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Current Weight</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {latest ? `${latest.weight} kg` : 'N/A'}
                </p>
                {weightChange && (
                  <p className={`text-sm ${weightChange.direction === 'down' ? 'text-green-600' : 'text-orange-600'}`}>
                    {weightChange.direction === 'down' ? '↓' : '↑'} {weightChange.amount} kg ({weightChange.percentage}%)
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Volume</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {(totalVolume / 1000).toFixed(1)}k kg
                </p>
                <p className="text-sm text-gray-500">All time</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <Trophy className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Workouts Logged</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {workoutLogs.length}
                </p>
                <p className="text-sm text-gray-500">Total sessions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <>
            <WeightChart />
            <VolumeChart />
            <PersonalRecords limit={5} />
          </>
        )}

        {activeTab === 'measurements' && <BodyMeasurements />}

        {activeTab === 'photos' && <PhotoComparison />}

        {activeTab === 'records' && <PersonalRecords />}
      </div>

      {/* Measurement Form Modal */}
      {showMeasurementForm && (
        <MeasurementForm onClose={() => setShowMeasurementForm(false)} />
      )}
    </div>
  );
};

export default ProgressTracker;