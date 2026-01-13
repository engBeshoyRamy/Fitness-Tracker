import React, { useState, useEffect } from 'react';
import ExerciseStep from './ExerciseStep';
import SetLogger from './SetLogger';
import RestTimer from './RestTimer';
import WorkoutControls from './WorkoutControls';
import WorkoutProgress from './WorkoutProgress';
import WorkoutSummary from './WorkoutSummary';
import Card from '../common/Card';
import Modal from '../common/Modal';

const ActiveWorkout = ({ workoutId, workoutData, onComplete, onCancel }) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [restTimer, setRestTimer] = useState(0);
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [completedSets, setCompletedSets] = useState({});
  const [setNotes, setSetNotes] = useState({});
  const [showSummary, setShowSummary] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  const workout = workoutData || {
    id: workoutId,
    name: 'Push Day',
    exercises: [
      { id: 1, name: 'Bench Press', sets: 4, reps: 10, weight: 185, restTime: 120 },
      { id: 2, name: 'Incline Dumbbell Press', sets: 3, reps: 12, weight: 70, restTime: 90 },
      { id: 3, name: 'Cable Flyes', sets: 3, reps: 15, weight: 40, restTime: 60 },
      { id: 4, name: 'Overhead Press', sets: 4, reps: 8, weight: 135, restTime: 120 },
      { id: 5, name: 'Lateral Raises', sets: 3, reps: 15, weight: 25, restTime: 60 },
      { id: 6, name: 'Tricep Pushdowns', sets: 3, reps: 12, weight: 60, restTime: 60 },
    ],
  };

  const currentExercise = workout.exercises[currentExerciseIndex];
  const totalExercises = workout.exercises.length;

  // Workout timer
  useEffect(() => {
    if (!isPaused && !showSummary) {
      const interval = setInterval(() => {
        setWorkoutTimer(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPaused, showSummary]);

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

  const handleCompleteSet = (notes = '') => {
    const key = `${currentExercise.id}-${currentSet}`;
    setCompletedSets(prev => ({ ...prev, [key]: true }));
    if (notes) {
      setSetNotes(prev => ({ ...prev, [key]: notes }));
    }

    if (currentSet < currentExercise.sets) {
      setCurrentSet(prev => prev + 1);
      setRestTimer(currentExercise.restTime);
      setIsResting(true);
    } else {
      if (currentExerciseIndex < totalExercises - 1) {
        setCurrentExerciseIndex(prev => prev + 1);
        setCurrentSet(1);
        setRestTimer(workout.exercises[currentExerciseIndex + 1].restTime);
        setIsResting(true);
      } else {
        // Workout complete
        setShowSummary(true);
      }
    }
  };

  const handleSkipRest = () => {
    setIsResting(false);
    setRestTimer(0);
  };

  const handleNextExercise = () => {
    if (currentExerciseIndex < totalExercises - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentSet(1);
      setIsResting(false);
      setRestTimer(0);
    }
  };

  const handlePreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
      setCurrentSet(1);
      setIsResting(false);
      setRestTimer(0);
    }
  };

  const isSetCompleted = (exerciseId, setNumber) => {
    return completedSets[`${exerciseId}-${setNumber}`] || false;
  };

  const calculateTotalVolume = () => {
    return Object.keys(completedSets).reduce((total, key) => {
      const [exerciseId, setNum] = key.split('-');
      const exercise = workout.exercises.find(e => e.id === parseInt(exerciseId));
      if (exercise) {
        return total + (exercise.weight * exercise.reps);
      }
      return total;
    }, 0);
  };

  if (showSummary) {
    return (
      <WorkoutSummary
        workoutName={workout.name}
        duration={workoutTimer}
        exercises={workout.exercises}
        completedSets={completedSets}
        setNotes={setNotes}
        totalVolume={calculateTotalVolume()}
        onFinish={onComplete}
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Workout Progress */}
      <WorkoutProgress
        workoutName={workout.name}
        currentExerciseIndex={currentExerciseIndex}
        totalExercises={totalExercises}
        workoutTimer={workoutTimer}
        completedSetsCount={Object.keys(completedSets).length}
        isPaused={isPaused}
      />

      {/* Rest Timer */}
      {isResting && (
        <RestTimer
          timeRemaining={restTimer}
          onSkip={handleSkipRest}
        />
      )}

      {/* Current Exercise */}
      {!isResting && (
        <Card padding="lg">
          <ExerciseStep
            exercise={currentExercise}
            currentSet={currentSet}
            isSetCompleted={isSetCompleted}
          />

          <SetLogger
            exercise={currentExercise}
            currentSet={currentSet}
            onCompleteSet={handleCompleteSet}
          />
        </Card>
      )}

      {/* Workout Controls */}
      <WorkoutControls
        onPause={() => setIsPaused(!isPaused)}
        isPaused={isPaused}
        onCancel={() => setShowCancelModal(true)}
        onPrevious={handlePreviousExercise}
        onNext={handleNextExercise}
        canGoPrevious={currentExerciseIndex > 0}
        canGoNext={currentExerciseIndex < totalExercises - 1}
      />

      {/* Exercise List */}
      <Card padding="lg">
        <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-4">
          Exercises
        </h3>
        <div className="space-y-2">
          {workout.exercises.map((exercise, index) => {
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
                    completed ? 'bg-green-500 text-white' : 'bg-gray-300 dark:bg-gray-600'
                  }`}>
                    {index + 1}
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
              </div>
            );
          })}
        </div>
      </Card>

      {/* Cancel Workout Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="End Workout?"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Are you sure you want to end this workout? Your progress will not be saved.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setShowCancelModal(false)}
              className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Continue Workout
            </button>
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              End Workout
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ActiveWorkout;