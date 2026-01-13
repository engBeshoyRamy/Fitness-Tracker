// Workout Service - Business logic for workouts

import { getData, setData } from "./storageService";
import { STORAGE_KEYS } from "../utils/constants";
import { calculateVolumeLoad } from "../utils/volumeCalculator";
import { estimateCaloriesBurned } from "../utils/calorieEstimator";
import workoutTemplates from "../data/workoutTemplates";

/**
 * Initialize workout templates
 * @returns {Promise<boolean>} Success status
 */
export const initializeWorkoutTemplates = async () => {
  try {
    const existingPlans = await getData(STORAGE_KEYS.WORKOUT_PLANS);

    if (!existingPlans || existingPlans.length === 0) {
      const templatesWithDate = workoutTemplates.map((template) => ({
        ...template,
        createdAt: new Date().toISOString(),
        lastUsed: null,
      }));
      await setData(STORAGE_KEYS.WORKOUT_PLANS, templatesWithDate);
      return true;
    }

    return false;
  } catch (error) {
    console.error("Error initializing workout templates:", error);
    return false;
  }
};

/**
 * Get all workout plans
 * @returns {Promise<Array>} Array of workout plans
 */
export const getAllWorkoutPlans = async () => {
  try {
    const plans = await getData(STORAGE_KEYS.WORKOUT_PLANS);
    return plans || [];
  } catch (error) {
    console.error("Error getting workout plans:", error);
    return [];
  }
};

/**
 * Get workout plan by ID
 * @param {string} id - Workout plan ID
 * @returns {Promise<Object|null>} Workout plan or null
 */
export const getWorkoutPlanById = async (id) => {
  try {
    const plans = await getAllWorkoutPlans();
    return plans.find((plan) => plan.id === id) || null;
  } catch (error) {
    console.error("Error getting workout plan:", error);
    return null;
  }
};

/**
 * Create workout plan
 * @param {Object} plan - Workout plan object
 * @returns {Promise<Object|null>} Created plan or null
 */
export const createWorkoutPlan = async (plan) => {
  try {
    const plans = await getAllWorkoutPlans();
    const newPlan = {
      ...plan,
      id: `workout-${Date.now()}`,
      createdAt: new Date().toISOString(),
      lastUsed: null,
    };

    plans.push(newPlan);
    await setData(STORAGE_KEYS.WORKOUT_PLANS, plans);
    return newPlan;
  } catch (error) {
    console.error("Error creating workout plan:", error);
    return null;
  }
};

/**
 * Update workout plan
 * @param {string} id - Workout plan ID
 * @param {Object} updates - Updates to apply
 * @returns {Promise<Object|null>} Updated plan or null
 */
export const updateWorkoutPlan = async (id, updates) => {
  try {
    const plans = await getAllWorkoutPlans();
    const index = plans.findIndex((plan) => plan.id === id);

    if (index === -1) return null;

    plans[index] = { ...plans[index], ...updates };
    await setData(STORAGE_KEYS.WORKOUT_PLANS, plans);
    return plans[index];
  } catch (error) {
    console.error("Error updating workout plan:", error);
    return null;
  }
};

/**
 * Delete workout plan
 * @param {string} id - Workout plan ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteWorkoutPlan = async (id) => {
  try {
    const plans = await getAllWorkoutPlans();
    const filtered = plans.filter((plan) => plan.id !== id);
    await setData(STORAGE_KEYS.WORKOUT_PLANS, filtered);
    return true;
  } catch (error) {
    console.error("Error deleting workout plan:", error);
    return false;
  }
};

/**
 * Duplicate workout plan
 * @param {string} id - Workout plan ID
 * @returns {Promise<Object|null>} Duplicated plan or null
 */
export const duplicateWorkoutPlan = async (id) => {
  try {
    const plan = await getWorkoutPlanById(id);
    if (!plan) return null;

    const duplicated = {
      ...plan,
      id: `workout-${Date.now()}`,
      name: `${plan.name} (Copy)`,
      createdAt: new Date().toISOString(),
      lastUsed: null,
    };

    const plans = await getAllWorkoutPlans();
    plans.push(duplicated);
    await setData(STORAGE_KEYS.WORKOUT_PLANS, plans);
    return duplicated;
  } catch (error) {
    console.error("Error duplicating workout plan:", error);
    return null;
  }
};

/**
 * Get workout logs
 * @returns {Promise<Array>} Array of workout logs
 */
export const getAllWorkoutLogs = async () => {
  try {
    const logs = await getData(STORAGE_KEYS.WORKOUT_LOGS);
    return logs || [];
  } catch (error) {
    console.error("Error getting workout logs:", error);
    return [];
  }
};

/**
 * Get workout log by ID
 * @param {string} id - Workout log ID
 * @returns {Promise<Object|null>} Workout log or null
 */
export const getWorkoutLogById = async (id) => {
  try {
    const logs = await getAllWorkoutLogs();
    return logs.find((log) => log.id === id) || null;
  } catch (error) {
    console.error("Error getting workout log:", error);
    return null;
  }
};

/**
 * Create workout log
 * @param {Object} log - Workout log object
 * @returns {Promise<Object|null>} Created log or null
 */
export const createWorkoutLog = async (log) => {
  try {
    const logs = await getAllWorkoutLogs();

    // Calculate volume if not provided
    if (!log.totalVolume) {
      log.totalVolume = calculateVolumeLoad(log.exercises || []);
    }

    // Calculate calories if not provided
    if (!log.caloriesBurned && log.duration) {
      log.caloriesBurned = estimateCaloriesBurned(log.duration, "strength");
    }

    const newLog = {
      ...log,
      id: `log-${Date.now()}`,
    };

    logs.unshift(newLog); // Add to beginning
    await setData(STORAGE_KEYS.WORKOUT_LOGS, logs);
    return newLog;
  } catch (error) {
    console.error("Error creating workout log:", error);
    return null;
  }
};

/**
 * Update workout log
 * @param {string} id - Workout log ID
 * @param {Object} updates - Updates to apply
 * @returns {Promise<Object|null>} Updated log or null
 */
export const updateWorkoutLog = async (id, updates) => {
  try {
    const logs = await getAllWorkoutLogs();
    const index = logs.findIndex((log) => log.id === id);

    if (index === -1) return null;

    logs[index] = { ...logs[index], ...updates };
    await setData(STORAGE_KEYS.WORKOUT_LOGS, logs);
    return logs[index];
  } catch (error) {
    console.error("Error updating workout log:", error);
    return null;
  }
};

/**
 * Delete workout log
 * @param {string} id - Workout log ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteWorkoutLog = async (id) => {
  try {
    const logs = await getAllWorkoutLogs();
    const filtered = logs.filter((log) => log.id !== id);
    await setData(STORAGE_KEYS.WORKOUT_LOGS, filtered);
    return true;
  } catch (error) {
    console.error("Error deleting workout log:", error);
    return false;
  }
};

/**
 * Get workout logs by date range
 * @param {string} startDate - Start date (ISO string)
 * @param {string} endDate - End date (ISO string)
 * @returns {Promise<Array>} Filtered workout logs
 */
export const getWorkoutLogsByDateRange = async (startDate, endDate) => {
  try {
    const logs = await getAllWorkoutLogs();
    const start = new Date(startDate);
    const end = new Date(endDate);

    return logs.filter((log) => {
      const logDate = new Date(log.date);
      return logDate >= start && logDate <= end;
    });
  } catch (error) {
    console.error("Error getting workout logs by date range:", error);
    return [];
  }
};

/**
 * Get workout logs for current week
 * @returns {Promise<Array>} This week's workout logs
 */
export const getThisWeeksWorkouts = async () => {
  try {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 7);

    return await getWorkoutLogsByDateRange(
      startOfWeek.toISOString(),
      endOfWeek.toISOString()
    );
  } catch (error) {
    console.error("Error getting this week's workouts:", error);
    return [];
  }
};

/**
 * Get workout statistics
 * @returns {Promise<Object>} Workout statistics
 */
export const getWorkoutStats = async () => {
  try {
    const logs = await getAllWorkoutLogs();
    const plans = await getAllWorkoutPlans();

    const totalWorkouts = logs.length;
    const totalVolume = logs.reduce(
      (sum, log) => sum + (log.totalVolume || 0),
      0
    );
    const totalDuration = logs.reduce(
      (sum, log) => sum + (log.duration || 0),
      0
    );
    const totalCalories = logs.reduce(
      (sum, log) => sum + (log.caloriesBurned || 0),
      0
    );

    const avgDuration =
      totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0;
    const avgVolume =
      totalWorkouts > 0 ? Math.round(totalVolume / totalWorkouts) : 0;

    return {
      totalWorkouts,
      totalPlans: plans.length,
      totalVolume,
      totalDuration,
      totalCalories,
      avgDuration,
      avgVolume,
      lastWorkout: logs.length > 0 ? logs[0].date : null,
    };
  } catch (error) {
    console.error("Error getting workout stats:", error);
    return {
      totalWorkouts: 0,
      totalPlans: 0,
      totalVolume: 0,
      totalDuration: 0,
      totalCalories: 0,
      avgDuration: 0,
      avgVolume: 0,
      lastWorkout: null,
    };
  }
};

/**
 * Get most used workout plans
 * @param {number} limit - Number of plans to return
 * @returns {Promise<Array>} Most used plans
 */
export const getMostUsedPlans = async (limit = 5) => {
  try {
    const plans = await getAllWorkoutPlans();
    const logs = await getAllWorkoutLogs();

    const planUsage = {};
    logs.forEach((log) => {
      if (log.workoutPlanId) {
        planUsage[log.workoutPlanId] = (planUsage[log.workoutPlanId] || 0) + 1;
      }
    });

    const plansWithUsage = plans.map((plan) => ({
      ...plan,
      usageCount: planUsage[plan.id] || 0,
    }));

    return plansWithUsage
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, limit);
  } catch (error) {
    console.error("Error getting most used plans:", error);
    return [];
  }
};

export default {
  initializeWorkoutTemplates,
  getAllWorkoutPlans,
  getWorkoutPlanById,
  createWorkoutPlan,
  updateWorkoutPlan,
  deleteWorkoutPlan,
  duplicateWorkoutPlan,
  getAllWorkoutLogs,
  getWorkoutLogById,
  createWorkoutLog,
  updateWorkoutLog,
  deleteWorkoutLog,
  getWorkoutLogsByDateRange,
  getThisWeeksWorkouts,
  getWorkoutStats,
  getMostUsedPlans,
};
