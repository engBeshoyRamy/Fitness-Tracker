import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Trophy, TrendingUp, Award, Star, Filter } from 'lucide-react';

const PersonalRecords = ({ limit }) => {
  const { workoutLogs, exercises } = useApp();
  const [filterCategory, setFilterCategory] = useState('All');

  const personalRecords = useMemo(() => {
    const records = {};

    // Go through all workout logs
    workoutLogs.forEach(log => {
      log.exercises.forEach(exercise => {
        const exerciseId = exercise.exerciseId;
        const exerciseName = exercise.exerciseName;

        if (!records[exerciseId]) {
          records[exerciseId] = {
            exerciseId,
            exerciseName,
            maxWeight: 0,
            maxReps: 0,
            maxVolume: 0,
            totalSets: 0,
            totalReps: 0,
            lastPerformed: log.date,
            category: exercises.find(e => e.id === exerciseId)?.category || 'Unknown'
          };
        }

        // Process each set
        exercise.sets.forEach(set => {
          if (set.completed) {
            const weight = set.weight || 0;
            const reps = set.reps || 0;
            const volume = weight * reps;

            // Update max weight
            if (weight > records[exerciseId].maxWeight) {
              records[exerciseId].maxWeight = weight;
            }

            // Update max reps
            if (reps > records[exerciseId].maxReps) {
              records[exerciseId].maxReps = reps;
            }

            // Update max volume (single set)
            if (volume > records[exerciseId].maxVolume) {
              records[exerciseId].maxVolume = volume;
            }

            records[exerciseId].totalSets++;
            records[exerciseId].totalReps += reps;

            // Update last performed date
            if (new Date(log.date) > new Date(records[exerciseId].lastPerformed)) {
              records[exerciseId].lastPerformed = log.date;
            }
          }
        });
      });
    });

    return Object.values(records).sort((a, b) => b.maxWeight - a.maxWeight);
  }, [workoutLogs, exercises]);

  const filteredRecords = useMemo(() => {
    if (filterCategory === 'All') {
      return limit ? personalRecords.slice(0, limit) : personalRecords;
    }
    const filtered = personalRecords.filter(record => record.category === filterCategory);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [personalRecords, filterCategory, limit]);

  const categories = useMemo(() => {
    const cats = new Set(personalRecords.map(r => r.category));
    return ['All', ...Array.from(cats).sort()];
  }, [personalRecords]);

  const topRecords = useMemo(() => {
    return {
      heaviestLift: personalRecords.reduce((max, record) => 
        record.maxWeight > (max?.maxWeight || 0) ? record : max, null
      ),
      mostReps: personalRecords.reduce((max, record) => 
        record.maxReps > (max?.maxReps || 0) ? record : max, null
      ),
      highestVolume: personalRecords.reduce((max, record) => 
        record.maxVolume > (max?.maxVolume || 0) ? record : max, null
      )
    };
  }, [personalRecords]);

  if (personalRecords.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Personal Records</h2>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">No personal records yet</p>
          <p className="text-sm text-gray-500">Complete workouts to track your personal bests</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Records Highlights */}
      {!limit && topRecords.heaviestLift && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-xl p-4 border-2 border-yellow-200 dark:border-yellow-700">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="w-6 h-6 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-700 dark:text-yellow-400">Heaviest Lift</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {topRecords.heaviestLift.maxWeight} kg
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {topRecords.heaviestLift.exerciseName}
            </p>
          </div>

          {topRecords.mostReps && (
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4 border-2 border-blue-200 dark:border-blue-700">
              <div className="flex items-center gap-3 mb-2">
                <Star className="w-6 h-6 text-blue-600" />
                <span className="text-sm font-medium text-blue-700 dark:text-blue-400">Most Reps</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {topRecords.mostReps.maxReps} reps
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {topRecords.mostReps.exerciseName}
              </p>
            </div>
          )}

          {topRecords.highestVolume && (
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-4 border-2 border-purple-200 dark:border-purple-700">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-6 h-6 text-purple-600" />
                <span className="text-sm font-medium text-purple-700 dark:text-purple-400">Highest Volume</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {topRecords.highestVolume.maxVolume} kg
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {topRecords.highestVolume.exerciseName}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Records List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {limit ? 'Recent Personal Records' : 'All Personal Records'}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Track your best performances for each exercise
            </p>
          </div>
          
          {!limit && (
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {filteredRecords.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No records found for this category</p>
          ) : (
            filteredRecords.map((record, index) => (
              <div
                key={record.exerciseId}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 text-white font-bold rounded-lg">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {record.exerciseName}
                    </h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Trophy className="w-3 h-3" />
                        {record.maxWeight} kg
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {record.maxReps} reps
                      </span>
                      <span className="hidden sm:inline">
                        {record.totalSets} sets completed
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-full mb-1">
                    {record.category}
                  </div>
                  <p className="text-xs text-gray-500">
                    Last: {new Date(record.lastPerformed).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {limit && personalRecords.length > limit && (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500">
              Showing {limit} of {personalRecords.length} records
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalRecords;