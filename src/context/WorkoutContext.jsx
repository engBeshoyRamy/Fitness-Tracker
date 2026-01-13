import React, { createContext, useContext, useState, useCallback } from 'react';
import { useApp } from './AppContext';

const WorkoutContext = createContext();

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error('useWorkout must be used within WorkoutProvider');
  }
  return context;
};

export const WorkoutProvider = ({ children }) => {
  const { addWorkoutLog, workoutPlans, updateWorkoutPlan, showToast } = useApp();

  const [activeWorkout, setActiveWorkout] = useState(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [workoutStartTime, setWorkoutStartTime] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [completedSets, setCompletedSets] = useState({});
  const [workoutNotes, setWorkoutNotes] = useState('');
  const [restTimerActive, setRestTimerActive] = useState(false);
  const [restTimeRemaining, setRestTimeRemaining] = useState(0);

  // Start a workout
  const startWorkout = useCallback((workoutPlan) => {
    if (!workoutPlan || !workoutPlan.exercises || workoutPlan.exercises.length === 0) {
      showToast('Cannot start workout: No exercises found', 'error');
      return false;
    }

    const initialSets = {};
    workoutPlan.exercises.forEach((exercise, exerciseIndex) => {
      initialSets[exerciseIndex] = Array(exercise.sets || 3).fill(null).map(() => ({
        reps: exercise.reps || 0,
        weight: exercise.weight || 0,
        completed: false,
        notes: ''
      }));
    });

    setActiveWorkout(workoutPlan);
    setCurrentExerciseIndex(0);
    setWorkoutStartTime(new Date());
    setIsPaused(false);
    setCompletedSets(initialSets);
    setWorkoutNotes('');
    setRestTimerActive(false);
    setRestTimeRemaining(0);

    // Update last used date
    if (workoutPlan.id) {
      updateWorkoutPlan(workoutPlan.id, { lastUsed: new Date().toISOString() });
    }

    showToast('Workout started! Let\'s go! 💪', 'success');
    return true;
  }, [updateWorkoutPlan, showToast]);

  // Pause workout
  const pauseWorkout = useCallback(() => {
    setIsPaused(true);
    showToast('Workout paused', 'info');
  }, [showToast]);

  // Resume workout
  const resumeWorkout = useCallback(() => {
    setIsPaused(false);
    showToast('Workout resumed', 'success');
  }, [showToast]);

  // Complete a set
  const completeSet = useCallback((exerciseIndex, setIndex, data) => {
    setCompletedSets(prev => {
      const updated = { ...prev };
      if (!updated[exerciseIndex]) {
        updated[exerciseIndex] = [];
      }
      updated[exerciseIndex][setIndex] = {
        ...updated[exerciseIndex][setIndex],
        ...data,
        completed: true
      };
      return updated;
    });
  }, []);

  // Update set data
  const updateSetData = useCallback((exerciseIndex, setIndex, data) => {
    setCompletedSets(prev => {
      const updated = { ...prev };
      if (!updated[exerciseIndex]) {
        updated[exerciseIndex] = [];
      }
      updated[exerciseIndex][setIndex] = {
        ...updated[exerciseIndex][setIndex],
        ...data
      };
      return updated;
    });
  }, []);

  // Move to next exercise
  const nextExercise = useCallback(() => {
    if (!activeWorkout) return;

    if (currentExerciseIndex < activeWorkout.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      showToast('Moving to next exercise', 'info');
    } else {
      showToast('This is the last exercise', 'info');
    }
  }, [activeWorkout, currentExerciseIndex, showToast]);

  // Move to previous exercise
  const previousExercise = useCallback(() => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
      showToast('Moving to previous exercise', 'info');
    } else {
      showToast('This is the first exercise', 'info');
    }
  }, [currentExerciseIndex, showToast]);

  // Skip exercise
  const skipExercise = useCallback(() => {
    if (!activeWorkout) return;

    if (currentExerciseIndex < activeWorkout.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      showToast('Exercise skipped', 'info');
    } else {
      showToast('No more exercises to skip to', 'info');
    }
  }, [activeWorkout, currentExerciseIndex, showToast]);

  // Start rest timer
  const startRestTimer = useCallback((seconds) => {
    setRestTimerActive(true);
    setRestTimeRemaining(seconds);
  }, []);

  // Stop rest timer
  const stopRestTimer = useCallback(() => {
    setRestTimerActive(false);
    setRestTimeRemaining(0);
  }, []);

  // Calculate workout statistics
  const calculateWorkoutStats = useCallback(() => {
    if (!activeWorkout || !workoutStartTime) return null;

    const endTime = new Date();
    const duration = Math.floor((endTime - workoutStartTime) / 1000 / 60); // minutes

    let totalVolume = 0;
    let totalSets = 0;
    let completedSetsCount = 0;

    Object.keys(completedSets).forEach(exerciseIndex => {
      const sets = completedSets[exerciseIndex];
      sets.forEach(set => {
        totalSets++;
        if (set.completed) {
          completedSetsCount++;
          totalVolume += (set.reps || 0) * (set.weight || 0);
        }
      });
    });

    // Estimate calories (rough estimate: 5-10 calories per minute based on intensity)
    const caloriesBurned = Math.floor(duration * 7);

    return {
      duration,
      totalVolume,
      totalSets,
      completedSetsCount,
      caloriesBurned,
      completionRate: totalSets > 0 ? Math.round((completedSetsCount / totalSets) * 100) : 0
    };
  }, [activeWorkout, workoutStartTime, completedSets]);

  // Complete workout and save log
  const completeWorkout = useCallback(async (rating = 5) => {
    if (!activeWorkout || !workoutStartTime) {
      showToast('No active workout to complete', 'error');
      return null;
    }

    const stats = calculateWorkoutStats();
    const endTime = new Date();

    // Build exercises array for log
    const exercisesLog = activeWorkout.exercises.map((exercise, index) => ({
      exerciseId: exercise.exerciseId,
      exerciseName: exercise.exerciseName || exercise.name,
      sets: completedSets[index] || []
    }));

    const workoutLog = {
      workoutPlanId: activeWorkout.id || 'quick-workout',
      workoutName: activeWorkout.name || 'Quick Workout',
      date: new Date().toISOString().split('T')[0],
      startTime: workoutStartTime.toISOString(),
      endTime: endTime.toISOString(),
      duration: stats.duration,
      exercises: exercisesLog,
      totalVolume: stats.totalVolume,
      caloriesBurned: stats.caloriesBurned,
      notes: workoutNotes,
      rating: rating
    };

    // Save the workout log
    const success = await addWorkoutLog(workoutLog);

    if (success) {
      // Reset workout state
      setActiveWorkout(null);
      setCurrentExerciseIndex(0);
      setWorkoutStartTime(null);
      setIsPaused(false);
      setCompletedSets({});
      setWorkoutNotes('');
      setRestTimerActive(false);
      setRestTimeRemaining(0);

      showToast('Workout completed! Great job! 🎉', 'success');
      return workoutLog;
    } else {
      showToast('Error saving workout log', 'error');
      return null;
    }
  }, [activeWorkout, workoutStartTime, completedSets, workoutNotes, calculateWorkoutStats, addWorkoutLog, showToast]);

  // Cancel/abandon workout
  const cancelWorkout = useCallback(() => {
    setActiveWorkout(null);
    setCurrentExerciseIndex(0);
    setWorkoutStartTime(null);
    setIsPaused(false);
    setCompletedSets({});
    setWorkoutNotes('');
    setRestTimerActive(false);
    setRestTimeRemaining(0);
    showToast('Workout cancelled', 'info');
  }, [showToast]);

  // Get current exercise
  const getCurrentExercise = useCallback(() => {
    if (!activeWorkout || !activeWorkout.exercises || currentExerciseIndex >= activeWorkout.exercises.length) {
      return null;
    }
    return activeWorkout.exercises[currentExerciseIndex];
  }, [activeWorkout, currentExerciseIndex]);

  // Get workout progress
  const getWorkoutProgress = useCallback(() => {
    if (!activeWorkout) return { current: 0, total: 0, percentage: 0 };

    const total = activeWorkout.exercises.length;
    const current = currentExerciseIndex + 1;
    const percentage = Math.round((current / total) * 100);

    return { current, total, percentage };
  }, [activeWorkout, currentExerciseIndex]);

  // Get last workout
  const getLastWorkout = useCallback(() => {
    if (!workoutPlans || workoutPlans.length === 0) return null;

    const sorted = [...workoutPlans].sort((a, b) => {
      const dateA = a.lastUsed ? new Date(a.lastUsed) : new Date(a.createdAt);
      const dateB = b.lastUsed ? new Date(b.lastUsed) : new Date(b.createdAt);
      return dateB - dateA;
    });

    return sorted[0];
  }, [workoutPlans]);

  const value = {
    // State
    activeWorkout,
    currentExerciseIndex,
    workoutStartTime,
    isPaused,
    completedSets,
    workoutNotes,
    restTimerActive,
    restTimeRemaining,

    // Actions
    startWorkout,
    pauseWorkout,
    resumeWorkout,
    completeSet,
    updateSetData,
    nextExercise,
    previousExercise,
    skipExercise,
    startRestTimer,
    stopRestTimer,
    completeWorkout,
    cancelWorkout,
    setWorkoutNotes,

    // Getters
    getCurrentExercise,
    getWorkoutProgress,
    calculateWorkoutStats,
    getLastWorkout
  };

  return <WorkoutContext.Provider value={value}>{children}</WorkoutContext.Provider>;
};

export default WorkoutContext;