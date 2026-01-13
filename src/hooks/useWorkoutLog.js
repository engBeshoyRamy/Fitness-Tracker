// useWorkoutLog Hook - Custom hook for workout log operations

import { useState, useEffect, useCallback } from 'react';
import * as workoutService from '../services/workoutService';
import { useToast } from './useToast';

export const useWorkoutLog = () => {
  const [workoutLogs, setWorkoutLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toast = useToast();

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await workoutService.getAllWorkoutLogs();
      setWorkoutLogs(data);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load workout logs');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const createLog = useCallback(async (log) => {
    try {
      const newLog = await workoutService.createWorkoutLog(log);
      if (newLog) {
        setWorkoutLogs(prev => [newLog, ...prev]);
        toast.success('Workout logged successfully');
        return newLog;
      }
      return null;
    } catch (err) {
      toast.error('Failed to log workout');
      return null;
    }
  }, [toast]);

  const updateLog = useCallback(async (id, updates) => {
    try {
      const updated = await workoutService.updateWorkoutLog(id, updates);
      if (updated) {
        setWorkoutLogs(prev => prev.map(log => log.id === id ? updated : log));
        toast.success('Workout log updated successfully');
        return updated;
      }
      return null;
    } catch (err) {
      toast.error('Failed to update workout log');
      return null;
    }
  }, [toast]);

  const deleteLog = useCallback(async (id) => {
    try {
      const success = await workoutService.deleteWorkoutLog(id);
      if (success) {
        setWorkoutLogs(prev => prev.filter(log => log.id !== id));
        toast.success('Workout log deleted successfully');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Failed to delete workout log');
      return false;
    }
  }, [toast]);

  const getLogsByDateRange = useCallback(async (startDate, endDate) => {
    try {
      return await workoutService.getWorkoutLogsByDateRange(startDate, endDate);
    } catch (err) {
      toast.error('Failed to filter logs');
      return [];
    }
  }, [toast]);

  const getThisWeeksLogs = useCallback(async () => {
    try {
      return await workoutService.getThisWeeksWorkouts();
    } catch (err) {
      toast.error('Failed to get this week\'s logs');
      return [];
    }
  }, [toast]);

  return {
    workoutLogs,
    loading,
    error,
    createLog,
    updateLog,
    deleteLog,
    getLogsByDateRange,
    getThisWeeksLogs,
    refresh: loadLogs
  };
};

export default useWorkoutLog;