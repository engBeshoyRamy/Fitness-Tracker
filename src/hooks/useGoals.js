// useGoals Hook - Custom hook for goals and achievements

import { useState, useEffect, useCallback } from 'react';
import { getData, setData } from '../services/storageService';
import { STORAGE_KEYS } from '../utils/constants';
import { useToast } from './useToast';

export const useGoals = () => {
  const [goals, setGoals] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toast = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const goalsData = await getData(STORAGE_KEYS.GOALS);
      const achievementsData = await getData(STORAGE_KEYS.ACHIEVEMENTS);
      setGoals(goalsData || []);
      setAchievements(achievementsData || []);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load goals');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const addGoal = useCallback(async (goal) => {
    try {
      const newGoal = {
        ...goal,
        id: `goal-${Date.now()}`,
        startDate: new Date().toISOString(),
        isCompleted: false
      };
      const updated = [...goals, newGoal];
      await setData(STORAGE_KEYS.GOALS, updated);
      setGoals(updated);
      toast.success('Goal created successfully');
      return newGoal;
    } catch (err) {
      toast.error('Failed to create goal');
      return null;
    }
  }, [goals, toast]);

  const updateGoal = useCallback(async (id, updates) => {
    try {
      const updated = goals.map(g => g.id === id ? { ...g, ...updates } : g);
      await setData(STORAGE_KEYS.GOALS, updated);
      setGoals(updated);
      
      if (updates.isCompleted && !goals.find(g => g.id === id).isCompleted) {
        toast.success('Goal completed! 🎉');
      } else {
        toast.success('Goal updated successfully');
      }
      
      return true;
    } catch (err) {
      toast.error('Failed to update goal');
      return false;
    }
  }, [goals, toast]);

  const deleteGoal = useCallback(async (id) => {
    try {
      const updated = goals.filter(g => g.id !== id);
      await setData(STORAGE_KEYS.GOALS, updated);
      setGoals(updated);
      toast.success('Goal deleted successfully');
      return true;
    } catch (err) {
      toast.error('Failed to delete goal');
      return false;
    }
  }, [goals, toast]);

  const unlockAchievement = useCallback(async (achievementId) => {
    try {
      const achievement = achievements.find(a => a.id === achievementId);
      if (!achievement || achievement.isUnlocked) return false;

      const updated = achievements.map(a => 
        a.id === achievementId 
          ? { ...a, isUnlocked: true, unlockedAt: new Date().toISOString() }
          : a
      );
      
      await setData(STORAGE_KEYS.ACHIEVEMENTS, updated);
      setAchievements(updated);
      toast.success(`Achievement Unlocked: ${achievement.title}! 🏆`);
      return true;
    } catch (err) {
      toast.error('Failed to unlock achievement');
      return false;
    }
  }, [achievements, toast]);

  const getActiveGoals = useCallback(() => {
    return goals.filter(g => !g.isCompleted);
  }, [goals]);

  const getCompletedGoals = useCallback(() => {
    return goals.filter(g => g.isCompleted);
  }, [goals]);

  const getUnlockedAchievements = useCallback(() => {
    return achievements.filter(a => a.isUnlocked);
  }, [achievements]);

  const getLockedAchievements = useCallback(() => {
    return achievements.filter(a => !a.isUnlocked);
  }, [achievements]);

  return {
    goals,
    achievements,
    loading,
    error,
    addGoal,
    updateGoal,
    deleteGoal,
    unlockAchievement,
    getActiveGoals,
    getCompletedGoals,
    getUnlockedAchievements,
    getLockedAchievements,
    refresh: loadData
  };
};

export default useGoals;