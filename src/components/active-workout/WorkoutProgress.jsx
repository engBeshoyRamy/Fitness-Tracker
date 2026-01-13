import React from 'react';
import { Timer, CheckCircle, Dumbbell } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';

const WorkoutProgress = ({ 
  workoutName, 
  currentExerciseIndex, 
  totalExercises, 
  workoutTimer, 
  completedSetsCount,
  isPaused = false
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((currentExerciseIndex / totalExercises) * 100).toFixed(0);

  return (
    <Card padding="lg" gradient>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {workoutName}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Exercise {currentExerciseIndex + 1} of {totalExercises}
            </p>
          </div>
        </div>

        {/* Stats Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <Badge 
            variant={isPaused ? 'warning' : 'primary'} 
            icon={Timer}
            size="md"
          >
            {formatTime(workoutTimer)}
          </Badge>
          <Badge variant="success" icon={CheckCircle} size="md">
            {completedSetsCount} sets completed
          </Badge>
          <Badge variant="default" icon={Dumbbell} size="md">
            {progress}% complete
          </Badge>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Workout Progress
            </span>
            <span className="text-sm font-bold text-purple-500">
              {progress}%
            </span>
          </div>
          <ProgressBar 
            value={parseInt(progress)} 
            color="success" 
            size="lg"
            showLabel={false}
            animated={!isPaused}
          />
        </div>

        {/* Exercise Indicator */}
        <div className="flex justify-between items-center pt-2">
          <div className="flex gap-1">
            {Array.from({ length: totalExercises }).map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index < currentExerciseIndex
                    ? 'bg-green-500 w-8'
                    : index === currentExerciseIndex
                    ? 'bg-purple-500 w-12'
                    : 'bg-gray-300 dark:bg-gray-600 w-6'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {totalExercises - currentExerciseIndex - 1} exercises remaining
          </p>
        </div>
      </div>
    </Card>
  );
};

export default WorkoutProgress;