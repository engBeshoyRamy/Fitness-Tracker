import React from 'react';
import { Check } from 'lucide-react';
import Badge from '../common/Badge';

const ExerciseStep = ({ exercise, currentSet, isSetCompleted }) => {
  return (
    <div className="space-y-6">
      {/* Exercise Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {exercise.name}
        </h2>
        <div className="flex flex-wrap gap-2">
          <Badge variant="primary">Set {currentSet} of {exercise.sets}</Badge>
          <Badge variant="default">{exercise.reps} reps</Badge>
          <Badge variant="default">{exercise.weight} lbs</Badge>
          <Badge variant="info">Rest: {exercise.restTime}s</Badge>
        </div>
      </div>

      {/* Set Tracker */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: exercise.sets }).map((_, index) => {
          const setNumber = index + 1;
          const isCompleted = isSetCompleted(exercise.id, setNumber);
          const isCurrent = setNumber === currentSet;

          return (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                isCompleted
                  ? 'bg-green-500 border-green-600 text-white'
                  : isCurrent
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                  : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              <div className="text-sm font-medium mb-1">Set {setNumber}</div>
              <div className="text-lg font-bold">
                {isCompleted ? (
                  <Check size={24} className="mx-auto" />
                ) : (
                  `${exercise.reps} reps`
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Instructions */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Instructions
        </h3>
        <ol className="list-decimal list-inside space-y-1 text-gray-600 dark:text-gray-400">
          <li>Set up the equipment properly and ensure proper form</li>
          <li>Perform the movement with controlled tempo</li>
          <li>Focus on the target muscle group throughout</li>
          <li>Complete the full range of motion</li>
          <li>Breathe properly - exhale on exertion, inhale on release</li>
        </ol>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>💡 Tip:</strong> Maintain proper form over heavy weight. Quality reps build muscle safely!
        </p>
      </div>
    </div>
  );
};

export default ExerciseStep;