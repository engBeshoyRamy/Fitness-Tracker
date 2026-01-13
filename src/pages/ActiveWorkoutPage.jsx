import React, { useState, useEffect } from 'react';
import { Play, Pause, X, Check, SkipForward, Timer } from 'lucide-react';
import { createWorkoutLog } from '../services/workoutService';

const ActiveWorkoutPage = ({ workout, onComplete = () => {}, onCancel = () => {} }) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [restTimer, setRestTimer] = useState(0);
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [completedSets, setCompletedSets] = useState({});
  const [exerciseData, setExerciseData] = useState({});

  const workoutData = {
    id: workout?.id || 1,
    name: workout?.name || 'Push Day',
    category: workout?.category || 'Push',
    exercises: workout?.exercises || [
      { id: 1, name: 'Bench Press', sets: 4, reps: 10, weight: 185, restTime: 120 },
      { id: 2, name: 'Incline Dumbbell Press', sets: 3, reps: 12, weight: 70, restTime: 90 },
      { id: 3, name: 'Cable Flyes', sets: 3, reps: 15, weight: 40, restTime: 60 },
      { id: 4, name: 'Overhead Press', sets: 4, reps: 8, weight: 135, restTime: 120 },
      { id: 5, name: 'Lateral Raises', sets: 3, reps: 15, weight: 25, restTime: 60 },
      { id: 6, name: 'Tricep Pushdowns', sets: 3, reps: 12, weight: 60, restTime: 60 },
    ],
  };

  const currentExercise = workoutData.exercises[currentExerciseIndex];
  const totalExercises = workoutData.exercises.length;
  const progress = ((currentExerciseIndex / totalExercises) * 100).toFixed(0);

  // Workout timer
  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setWorkoutTimer(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  // Rest timer
  useEffect(() => {
    if (isResting && restTimer > 0) {
      const interval = setInterval(() => {
        setRestTimer(prev => {
          if (prev <= 1) {
            setIsResting(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isResting, restTimer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const completeSet = () => {
    const key = `${currentExercise.id}-${currentSet}`;
    setCompletedSets(prev => ({ ...prev, [key]: true }));

    // Save set data
    const exerciseKey = currentExercise.id;
    if (!exerciseData[exerciseKey]) {
      exerciseData[exerciseKey] = {
        name: currentExercise.name,
        sets: []
      };
    }
    exerciseData[exerciseKey].sets.push({
      weight: currentExercise.weight,
      reps: currentExercise.reps
    });

    if (currentSet < currentExercise.sets) {
      setCurrentSet(prev => prev + 1);
      setRestTimer(currentExercise.restTime);
      setIsResting(true);
    } else {
      if (currentExerciseIndex < totalExercises - 1) {
        setCurrentExerciseIndex(prev => prev + 1);
        setCurrentSet(1);
        setRestTimer(workoutData.exercises[currentExerciseIndex + 1].restTime);
        setIsResting(true);
      } else {
        handleCompleteWorkout();
      }
    }
  };

  const handleCompleteWorkout = async () => {
    try {
      // Convert exerciseData to array format
      const exercises = Object.values(exerciseData);

      // Create workout log
      const workoutLog = {
        workoutPlanId: workoutData.id,
        name: workoutData.name,
        category: workoutData.category,
        date: new Date().toISOString(),
        duration: Math.floor(workoutTimer / 60), // Convert to minutes
        exercises: exercises,
        completed: true,
        notes: ''
      };

      // Save to storage
      await createWorkoutLog(workoutLog);
      
      console.log('Workout saved successfully:', workoutLog);
      onComplete();
    } catch (error) {
      console.error('Error saving workout:', error);
      alert('Failed to save workout. Please try again.');
    }
  };

  const skipRestTimer = () => {
    setIsResting(false);
    setRestTimer(0);
  };

  const nextExercise = () => {
    if (currentExerciseIndex < totalExercises - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentSet(1);
      setIsResting(false);
      setRestTimer(0);
    }
  };

  const isSetCompleted = (exerciseId, setNumber) => {
    return completedSets[`${exerciseId}-${setNumber}`] || false;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {workoutData.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Exercise {currentExerciseIndex + 1} of {totalExercises}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-700 dark:text-gray-300"
              >
                {isPaused ? <Play size={20} /> : <Pause size={20} />}
              </button>
              <button
                onClick={() => setShowCancelModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <X size={20} />
                End
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-semibold">
              <Timer size={16} />
              {formatTime(workoutTimer)}
            </div>
            <div className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-semibold">
              {Object.keys(completedSets).length} sets completed
            </div>
          </div>

          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Rest Timer */}
        {isResting && (
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl shadow-lg p-8">
            <div className="text-center">
              <Timer size={48} className="mx-auto mb-4" />
              <h2 className="text-4xl font-bold mb-2">{formatTime(restTimer)}</h2>
              <p className="text-xl mb-4">Rest Time</p>
              <button
                onClick={skipRestTimer}
                className="px-6 py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Skip Rest
              </button>
            </div>
          </div>
        )}

        {/* Current Exercise */}
        {!isResting && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {currentExercise.name}
                </h2>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-semibold">
                    Set {currentSet} of {currentExercise.sets}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-semibold">
                    {currentExercise.reps} reps
                  </span>
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-semibold">
                    {currentExercise.weight} lbs
                  </span>
                </div>
              </div>

              {/* Set Tracker */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Array.from({ length: currentExercise.sets }).map((_, index) => {
                  const setNumber = index + 1;
                  const isCompleted = isSetCompleted(currentExercise.id, setNumber);
                  const isCurrent = setNumber === currentSet;

                  return (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-2 text-center transition-all ${
                        isCompleted
                          ? 'bg-green-500 border-green-600 text-white'
                          : isCurrent
                          ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 text-gray-900 dark:text-gray-100'
                          : 'border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100'
                      }`}
                    >
                      <div className="text-sm font-medium mb-1">Set {setNumber}</div>
                      <div className="text-lg font-bold">
                        {isCompleted ? <Check size={24} className="mx-auto" /> : `${currentExercise.reps} reps`}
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
                  <li>Set up the equipment properly</li>
                  <li>Perform the movement with controlled tempo</li>
                  <li>Focus on the target muscle group</li>
                  <li>Complete the full range of motion</li>
                </ol>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={completeSet}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
                >
                  <Check size={20} />
                  Complete Set
                </button>
                {currentExerciseIndex < totalExercises - 1 && (
                  <button
                    onClick={nextExercise}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <SkipForward size={20} />
                    Skip
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Exercise List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-4">
            Exercises
          </h3>
          <div className="space-y-2">
            {workoutData.exercises.map((exercise, index) => {
              const completed = Array.from({ length: exercise.sets }).every((_, setIndex) =>
                isSetCompleted(exercise.id, setIndex + 1)
              );
              const isCurrent = index === currentExerciseIndex;

              return (
                <div
                  key={exercise.id}
                  className={`p-3 rounded-lg flex items-center justify-between ${
                    completed
                      ? 'bg-green-50 dark:bg-green-900/20'
                      : isCurrent
                      ? 'bg-purple-50 dark:bg-purple-900/20 border border-purple-500'
                      : 'bg-gray-50 dark:bg-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      completed ? 'bg-green-500 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-gray-100'
                    }`}>
                      {completed ? <Check size={16} /> : index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">
                        {exercise.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {exercise.sets} × {exercise.reps} @ {exercise.weight} lbs
                      </p>
                    </div>
                  </div>
                  {completed && (
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-semibold">
                      Complete
                    </span>
                  )}
                  {isCurrent && (
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-semibold">
                      Current
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Cancel Workout Modal */}
        {showCancelModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                End Workout?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Are you sure you want to end this workout? Your progress will not be saved.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  Continue Workout
                </button>
                <button
                  onClick={onCancel}
                  className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  End Workout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveWorkoutPage;