// useExercises Hook - Custom hook for exercise operations

import { useState, useEffect, useCallback } from 'react';
import * as exerciseService from '../services/exerciseService';
import { useToast } from './useToast';

export const useExercises = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toast = useToast();

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await exerciseService.initializeExercises();
      const data = await exerciseService.getAllExercises();
      setExercises(data);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load exercises');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const addExercise = useCallback(async (exercise) => {
    try {
      const newExercise = await exerciseService.addExercise(exercise);
      if (newExercise) {
        setExercises(prev => [...prev, newExercise]);
        toast.success('Exercise added successfully');
        return newExercise;
      }
      return null;
    } catch (err) {
      toast.error('Failed to add exercise');
      return null;
    }
  }, [toast]);

  const updateExercise = useCallback(async (id, updates) => {
    try {
      const updated = await exerciseService.updateExercise(id, updates);
      if (updated) {
        setExercises(prev => prev.map(ex => ex.id === id ? updated : ex));
        toast.success('Exercise updated successfully');
        return updated;
      }
      return null;
    } catch (err) {
      toast.error('Failed to update exercise');
      return null;
    }
  }, [toast]);

  const deleteExercise = useCallback(async (id) => {
    try {
      const success = await exerciseService.deleteExercise(id);
      if (success) {
        setExercises(prev => prev.filter(ex => ex.id !== id));
        toast.success('Exercise deleted successfully');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Failed to delete exercise');
      return false;
    }
  }, [toast]);

  const toggleFavorite = useCallback(async (id) => {
    try {
      const success = await exerciseService.toggleFavorite(id);
      if (success) {
        setExercises(prev => prev.map(ex => 
          ex.id === id ? { ...ex, isFavorite: !ex.isFavorite } : ex
        ));
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Failed to toggle favorite');
      return false;
    }
  }, [toast]);

  const searchExercises = useCallback(async (query) => {
    try {
      return await exerciseService.searchExercises(query);
    } catch (err) {
      toast.error('Search failed');
      return [];
    }
  }, [toast]);

  const filterExercises = useCallback(async (filters) => {
    try {
      return await exerciseService.filterExercises(filters);
    } catch (err) {
      toast.error('Filter failed');
      return [];
    }
  }, [toast]);

  return {
    exercises,
    loading,
    error,
    addExercise,
    updateExercise,
    deleteExercise,
    toggleFavorite,
    searchExercises,
    filterExercises,
    refresh: loadExercises
  };
};

export default useExercises;