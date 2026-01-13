// useWorkouts Hook - Custom hook for workout plan operations

import { useState, useEffect, useCallback } from 'react';
import * as workoutService from '../services/workoutService';
import { useToast } from './useToast';

export const useWorkouts = () => {
  const [workoutPlans, setWorkoutPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toast = useToast();

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await workoutService.initializeWorkoutTemplates();
      const data = await workoutService.getAllWorkoutPlans();
      setWorkoutPlans(data);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load workouts');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const createWorkoutPlan = useCallback(async (plan) => {
    try {
      const newPlan = await workoutService.createWorkoutPlan(plan);
      if (newPlan) {
        setWorkoutPlans(prev => [...prev, newPlan]);
        toast.success('Workout plan created successfully');
        return newPlan;
      }
      return null;
    } catch (err) {
      toast.error('Failed to create workout plan');
      return null;
    }
  }, [toast]);

  const updateWorkoutPlan = useCallback(async (id, updates) => {
    try {
      const updated = await workoutService.updateWorkoutPlan(id, updates);
      if (updated) {
        setWorkoutPlans(prev => prev.map(plan => plan.id === id ? updated : plan));
        toast.success('Workout plan updated successfully');
        return updated;
      }
      return null;
    } catch (err) {
      toast.error('Failed to update workout plan');
      return null;
    }
  }, [toast]);

  const deleteWorkoutPlan = useCallback(async (id) => {
    try {
      const success = await workoutService.deleteWorkoutPlan(id);
      if (success) {
        setWorkoutPlans(prev => prev.filter(plan => plan.id !== id));
        toast.success('Workout plan deleted successfully');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Failed to delete workout plan');
      return false;
    }
  }, [toast]);

  const duplicateWorkoutPlan = useCallback(async (id) => {
    try {
      const duplicated = await workoutService.duplicateWorkoutPlan(id);
      if (duplicated) {
        setWorkoutPlans(prev => [...prev, duplicated]);
        toast.success('Workout plan duplicated successfully');
        return duplicated;
      }
      return null;
    } catch (err) {
      toast.error('Failed to duplicate workout plan');
      return null;
    }
  }, [toast]);

  return {
    workoutPlans,
    loading,
    error,
    createWorkoutPlan,
    updateWorkoutPlan,
    deleteWorkoutPlan,
    duplicateWorkoutPlan,
    refresh: loadWorkouts
  };
};

export default useWorkouts;