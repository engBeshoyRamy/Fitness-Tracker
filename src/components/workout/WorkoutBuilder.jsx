import React, { useState } from 'react';
import { Plus, Save, X } from 'lucide-react';
import WorkoutForm from './WorkoutForm';
import ExercisePicker from './ExercisePicker';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';

const WorkoutBuilder = ({ onSave, onCancel, existingWorkout }) => {
  const [workoutData, setWorkoutData] = useState(existingWorkout || {
    name: '',
    description: '',
    category: 'Push',
    difficulty: 'Intermediate',
    exercises: [],
  });

  const [showExercisePicker, setShowExercisePicker] = useState(false);
  const [errors, setErrors] = useState({});

  const handleWorkoutInfoChange = (field, value) => {
    setWorkoutData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAddExercise = (exercise) => {
    const newExercise = {
      exerciseId: exercise.id,
      name: exercise.name,
      sets: 3,
      reps: 10,
      weight: 0,
      restTime: 60,
    };
    setWorkoutData(prev => ({
      ...prev,
      exercises: [...prev.exercises, newExercise],
    }));
    setShowExercisePicker(false);
  };

  const handleUpdateExercise = (index, field, value) => {
    setWorkoutData(prev => ({
      ...prev,
      exercises: prev.exercises.map((ex, i) => 
        i === index ? { ...ex, [field]: value } : ex
      ),
    }));
  };

  const handleRemoveExercise = (index) => {
    setWorkoutData(prev => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index),
    }));
  };

  const handleMoveExercise = (index, direction) => {
    const newExercises = [...workoutData.exercises];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex >= 0 && newIndex < newExercises.length) {
      [newExercises[index], newExercises[newIndex]] = [newExercises[newIndex], newExercises[index]];
      setWorkoutData(prev => ({ ...prev, exercises: newExercises }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!workoutData.name.trim()) newErrors.name = 'Workout name is required';
    if (workoutData.exercises.length === 0) newErrors.exercises = 'Add at least one exercise';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      onSave(workoutData);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {existingWorkout ? 'Edit Workout' : 'Create New Workout'}
        </h2>
        <div className="flex gap-2">
          <Button variant="secondary" icon={X} onClick={onCancel}>
            Cancel
          </Button>
          <Button icon={Save} onClick={handleSave}>
            Save Workout
          </Button>
        </div>
      </div>

      {/* Workout Info Form */}
      <WorkoutForm
        workoutData={workoutData}
        onChange={handleWorkoutInfoChange}
        errors={errors}
      />

      {/* Exercises Section */}
      <Card padding="lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Exercises
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {workoutData.exercises.length} exercise{workoutData.exercises.length !== 1 ? 's' : ''} added
            </p>
          </div>
          <Button icon={Plus} onClick={() => setShowExercisePicker(true)}>
            Add Exercise
          </Button>
        </div>

        {errors.exercises && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-800 dark:text-red-200">{errors.exercises}</p>
          </div>
        )}

        {workoutData.exercises.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              No exercises added yet
            </p>
            <Button variant="outline" icon={Plus} onClick={() => setShowExercisePicker(true)}>
              Add Your First Exercise
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {workoutData.exercises.map((exercise, index) => (
              <Card key={index} padding="default">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                          {exercise.name}
                        </h4>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleMoveExercise(index, 'up')}
                        disabled={index === 0}
                        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30"
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => handleMoveExercise(index, 'down')}
                        disabled={index === workoutData.exercises.length - 1}
                        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30"
                      >
                        ↓
                      </button>
                      <button
                        onClick={() => handleRemoveExercise(index)}
                        className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/20 text-red-500"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Sets
                      </label>
                      <input
                        type="number"
                        value={exercise.sets}
                        onChange={(e) => handleUpdateExercise(index, 'sets', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        min="1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Reps
                      </label>
                      <input
                        type="number"
                        value={exercise.reps}
                        onChange={(e) => handleUpdateExercise(index, 'reps', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        min="1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Weight (lbs)
                      </label>
                      <input
                        type="number"
                        value={exercise.weight}
                        onChange={(e) => handleUpdateExercise(index, 'weight', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        min="0"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                        Rest (sec)
                      </label>
                      <input
                        type="number"
                        value={exercise.restTime}
                        onChange={(e) => handleUpdateExercise(index, 'restTime', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        min="0"
                        step="15"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* Exercise Picker Modal */}
      <ExercisePicker
        isOpen={showExercisePicker}
        onClose={() => setShowExercisePicker(false)}
        onSelectExercise={handleAddExercise}
      />
    </div>
  );
};

export default WorkoutBuilder;