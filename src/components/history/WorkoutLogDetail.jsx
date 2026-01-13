import React from 'react';
import { Star, Clock, TrendingUp, Flame, Dumbbell } from 'lucide-react';
import Modal from '../common/Modal';
import Card from '../common/Card';
import Badge from '../common/Badge';

const WorkoutLogDetail = ({ log, isOpen, onClose }) => {
  if (!log) return null;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={20}
        className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}
      />
    ));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={log.workoutName}
      size="lg"
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <Clock size={24} className="mx-auto mb-2 text-blue-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {log.duration} min
            </p>
          </div>

          <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <Dumbbell size={24} className="mx-auto mb-2 text-purple-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Exercises</p>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {log.exercises}
            </p>
          </div>

          <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <TrendingUp size={24} className="mx-auto mb-2 text-green-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Volume</p>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {log.totalVolume.toLocaleString()} lbs
            </p>
          </div>

          <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <Flame size={24} className="mx-auto mb-2 text-orange-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">Calories</p>
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {log.caloriesBurned}
            </p>
          </div>
        </div>

        {/* Date and Time */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
            <p className="font-semibold text-gray-900 dark:text-gray-100">
              {new Date(log.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Rating</p>
            <div className="flex gap-1 mt-1">{renderStars(log.rating)}</div>
          </div>
        </div>

        {/* Exercise Details */}
        {log.exerciseDetails && log.exerciseDetails.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Exercise Breakdown
            </h3>
            <div className="space-y-2">
              {log.exerciseDetails.map((ex, i) => (
                <Card key={i} padding="sm">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {ex.name}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {ex.sets} × {ex.reps} @ {ex.weight} lbs
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {log.notes && (
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Notes
            </h3>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <p className="text-gray-900 dark:text-gray-100">{log.notes}</p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default WorkoutLogDetail;