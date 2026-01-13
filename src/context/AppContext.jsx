import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getData, setData } from '../services/storageService';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [exercises, setExercises] = useState([]);
  const [workoutPlans, setWorkoutPlans] = useState([]);
  const [workoutLogs, setWorkoutLogs] = useState([]);
  const [measurements, setMeasurements] = useState([]);
  const [goals, setGoals] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [userProfile, setUserProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState([]);

  // Load data from storage on mount
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);

      // Load exercises
      const exercisesData = await getData('exercises');
      if (exercisesData) {
        setExercises(exercisesData);
      } else {
        console.log('No exercises found, using defaults');
        setExercises([]);
      }

      // Load workout plans
      const plansData = await getData('workout-plans');
      if (plansData) {
        setWorkoutPlans(plansData);
      } else {
        console.log('No workout plans found');
        setWorkoutPlans([]);
      }

      // Load workout logs
      const logsData = await getData('workout-logs');
      if (logsData) {
        setWorkoutLogs(logsData);
      } else {
        console.log('No workout logs found');
        setWorkoutLogs([]);
      }

      // Load measurements
      const measurementsData = await getData('measurements');
      if (measurementsData) {
        setMeasurements(measurementsData);
      } else {
        console.log('No measurements found');
        setMeasurements([]);
      }

      // Load goals
      const goalsData = await getData('goals');
      if (goalsData) {
        setGoals(goalsData);
      } else {
        console.log('No goals found');
        setGoals([]);
      }

      // Load achievements
      const achievementsData = await getData('achievements');
      if (achievementsData) {
        setAchievements(achievementsData);
      } else {
        console.log('No achievements found');
        setAchievements([]);
      }

      // Load user profile
      const profileData = await getData('user-profile');
      if (profileData) {
        setUserProfile(profileData);
      } else {
        console.log('No user profile found');
        setUserProfile({
          name: 'Athlete',
          darkMode: false,
          notifications: true,
          measurementUnit: 'kg'
        });
      }

    } catch (error) {
      console.error('Error loading data:', error);
      showToast('Error loading data', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Save functions
  const saveExercises = useCallback(async (newExercises) => {
    try {
      await setData('exercises', newExercises);
      setExercises(newExercises);
      return true;
    } catch (error) {
      console.error('Error saving exercises:', error);
      showToast('Error saving exercises', 'error');
      return false;
    }
  }, []);

  const saveWorkoutPlans = useCallback(async (plans) => {
    try {
      await setData('workout-plans', plans);
      setWorkoutPlans(plans);
      return true;
    } catch (error) {
      console.error('Error saving workout plans:', error);
      showToast('Error saving workout plans', 'error');
      return false;
    }
  }, []);

  const saveWorkoutLogs = useCallback(async (logs) => {
    try {
      await setData('workout-logs', logs);
      setWorkoutLogs(logs);
      return true;
    } catch (error) {
      console.error('Error saving workout logs:', error);
      showToast('Error saving workout logs', 'error');
      return false;
    }
  }, []);

  const saveMeasurements = useCallback(async (newMeasurements) => {
    try {
      await setData('measurements', newMeasurements);
      setMeasurements(newMeasurements);
      return true;
    } catch (error) {
      console.error('Error saving measurements:', error);
      showToast('Error saving measurements', 'error');
      return false;
    }
  }, []);

  const saveGoals = useCallback(async (newGoals) => {
    try {
      await setData('goals', newGoals);
      setGoals(newGoals);
      return true;
    } catch (error) {
      console.error('Error saving goals:', error);
      showToast('Error saving goals', 'error');
      return false;
    }
  }, []);

  const saveAchievements = useCallback(async (newAchievements) => {
    try {
      await setData('achievements', newAchievements);
      setAchievements(newAchievements);
      return true;
    } catch (error) {
      console.error('Error saving achievements:', error);
      showToast('Error saving achievements', 'error');
      return false;
    }
  }, []);

  const saveUserProfile = useCallback(async (profile) => {
    try {
      await setData('user-profile', profile);
      setUserProfile(profile);
      return true;
    } catch (error) {
      console.error('Error saving user profile:', error);
      showToast('Error saving user profile', 'error');
      return false;
    }
  }, []);

  // Add functions
  const addExercise = useCallback(async (exercise) => {
    const newExercises = [...exercises, { ...exercise, id: Date.now().toString() }];
    const success = await saveExercises(newExercises);
    if (success) {
      showToast('Exercise added successfully', 'success');
    }
    return success;
  }, [exercises, saveExercises]);

  const addWorkoutPlan = useCallback(async (plan) => {
    const newPlan = { ...plan, id: Date.now().toString(), createdAt: new Date().toISOString() };
    const newPlans = [...workoutPlans, newPlan];
    const success = await saveWorkoutPlans(newPlans);
    if (success) {
      showToast('Workout plan created successfully', 'success');
    }
    return success;
  }, [workoutPlans, saveWorkoutPlans]);

  const addWorkoutLog = useCallback(async (log) => {
    const newLog = { ...log, id: Date.now().toString() };
    const newLogs = [newLog, ...workoutLogs];
    const success = await saveWorkoutLogs(newLogs);
    if (success) {
      showToast('Workout logged successfully', 'success');
      // Check for achievements
      checkAchievements(newLogs);
    }
    return success;
  }, [workoutLogs, saveWorkoutLogs]);

  const addMeasurement = useCallback(async (measurement) => {
    const newMeasurement = { ...measurement, id: Date.now().toString() };
    const newMeasurements = [newMeasurement, ...measurements];
    const success = await saveMeasurements(newMeasurements);
    if (success) {
      showToast('Measurement recorded successfully! 📊', 'success');
    }
    return success;
  }, [measurements, saveMeasurements]);

  const addGoal = useCallback(async (goal) => {
    const newGoal = { 
      ...goal, 
      id: Date.now().toString(), 
      startDate: new Date().toISOString(),
      isCompleted: false 
    };
    const newGoals = [...goals, newGoal];
    const success = await saveGoals(newGoals);
    if (success) {
      showToast('Goal created successfully', 'success');
    }
    return success;
  }, [goals, saveGoals]);

  // Update functions
  const updateExercise = useCallback(async (id, updates) => {
    const newExercises = exercises.map(ex => ex.id === id ? { ...ex, ...updates } : ex);
    const success = await saveExercises(newExercises);
    if (success) {
      showToast('Exercise updated successfully', 'success');
    }
    return success;
  }, [exercises, saveExercises]);

  const updateWorkoutPlan = useCallback(async (id, updates) => {
    const newPlans = workoutPlans.map(plan => plan.id === id ? { ...plan, ...updates } : plan);
    const success = await saveWorkoutPlans(newPlans);
    if (success) {
      showToast('Workout plan updated successfully', 'success');
    }
    return success;
  }, [workoutPlans, saveWorkoutPlans]);

  const updateGoal = useCallback(async (id, updates) => {
    const newGoals = goals.map(goal => goal.id === id ? { ...goal, ...updates } : goal);
    const success = await saveGoals(newGoals);
    if (success && updates.isCompleted) {
      showToast('Goal completed! 🎉', 'success');
    }
    return success;
  }, [goals, saveGoals]);

  // Delete functions
  const deleteWorkoutPlan = useCallback(async (id) => {
    const newPlans = workoutPlans.filter(plan => plan.id !== id);
    const success = await saveWorkoutPlans(newPlans);
    if (success) {
      showToast('Workout plan deleted', 'success');
    }
    return success;
  }, [workoutPlans, saveWorkoutPlans]);

  const deleteWorkoutLog = useCallback(async (id) => {
    const newLogs = workoutLogs.filter(log => log.id !== id);
    const success = await saveWorkoutLogs(newLogs);
    if (success) {
      showToast('Workout log deleted', 'success');
    }
    return success;
  }, [workoutLogs, saveWorkoutLogs]);

  const deleteGoal = useCallback(async (id) => {
    const newGoals = goals.filter(goal => goal.id !== id);
    const success = await saveGoals(newGoals);
    if (success) {
      showToast('Goal deleted', 'success');
    }
    return success;
  }, [goals, saveGoals]);

  // Achievement checking
  const checkAchievements = useCallback(async (logs) => {
    const newAchievements = [...achievements];
    let updated = false;

    // First workout achievement
    if (logs.length === 1 && !achievements.find(a => a.id === 'first-workout' && a.isUnlocked)) {
      const achievement = {
        id: 'first-workout',
        title: 'First Steps',
        description: 'Completed your first workout',
        icon: '🎯',
        unlockedAt: new Date().toISOString(),
        isUnlocked: true
      };
      newAchievements.push(achievement);
      updated = true;
      showToast('Achievement Unlocked: First Steps! 🎯', 'success');
    }

    // 10 workouts achievement
    if (logs.length === 10 && !achievements.find(a => a.id === 'ten-workouts' && a.isUnlocked)) {
      const achievement = {
        id: 'ten-workouts',
        title: 'Dedicated',
        description: 'Completed 10 workouts',
        icon: '💪',
        unlockedAt: new Date().toISOString(),
        isUnlocked: true
      };
      newAchievements.push(achievement);
      updated = true;
      showToast('Achievement Unlocked: Dedicated! 💪', 'success');
    }

    if (updated) {
      await saveAchievements(newAchievements);
    }
  }, [achievements, saveAchievements]);

  // Toast notifications
  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now().toString();
    const toast = { id, message, type };
    setToasts(prev => [...prev, toast]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const value = {
    // State
    exercises,
    workoutPlans,
    workoutLogs,
    measurements,
    goals,
    achievements,
    userProfile,
    loading,
    toasts,

    // Actions
    addExercise,
    addWorkoutPlan,
    addWorkoutLog,
    addMeasurement,
    addGoal,
    updateExercise,
    updateWorkoutPlan,
    updateGoal,
    deleteWorkoutPlan,
    deleteWorkoutLog,
    deleteGoal,
    saveExercises,
    saveWorkoutPlans,
    saveWorkoutLogs,
    saveMeasurements,
    saveGoals,
    saveAchievements,
    saveUserProfile,
    showToast,
    loadAllData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;