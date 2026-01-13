// Exercise Service - Business logic for exercises

import { getData, setData } from './storageService';
import { STORAGE_KEYS } from '../utils/constants';
import exerciseLibrary from '../data/exerciseLibrary';

/**
 * Initialize exercise library
 * @returns {Promise<boolean>} Success status
 */
export const initializeExercises = async () => {
  try {
    const existingExercises = await getData(STORAGE_KEYS.EXERCISES);
    
    if (!existingExercises || existingExercises.length === 0) {
      await setData(STORAGE_KEYS.EXERCISES, exerciseLibrary);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Error initializing exercises:', error);
    return false;
  }
};

/**
 * Get all exercises
 * @returns {Promise<Array>} Array of exercises
 */
export const getAllExercises = async () => {
  try {
    const exercises = await getData(STORAGE_KEYS.EXERCISES);
    return exercises || [];
  } catch (error) {
    console.error('Error getting exercises:', error);
    return [];
  }
};

/**
 * Get exercise by ID
 * @param {string} id - Exercise ID
 * @returns {Promise<Object|null>} Exercise object or null
 */
export const getExerciseById = async (id) => {
  try {
    const exercises = await getAllExercises();
    return exercises.find(ex => ex.id === id) || null;
  } catch (error) {
    console.error('Error getting exercise by ID:', error);
    return null;
  }
};

/**
 * Get exercises by category
 * @param {string} category - Exercise category
 * @returns {Promise<Array>} Filtered exercises
 */
export const getExercisesByCategory = async (category) => {
  try {
    const exercises = await getAllExercises();
    return exercises.filter(ex => ex.category === category);
  } catch (error) {
    console.error('Error getting exercises by category:', error);
    return [];
  }
};

/**
 * Get exercises by muscle group
 * @param {string} muscleGroup - Muscle group
 * @returns {Promise<Array>} Filtered exercises
 */
export const getExercisesByMuscleGroup = async (muscleGroup) => {
  try {
    const exercises = await getAllExercises();
    return exercises.filter(ex => ex.muscleGroup === muscleGroup);
  } catch (error) {
    console.error('Error getting exercises by muscle group:', error);
    return [];
  }
};

/**
 * Get favorite exercises
 * @returns {Promise<Array>} Favorite exercises
 */
export const getFavoriteExercises = async () => {
  try {
    const exercises = await getAllExercises();
    return exercises.filter(ex => ex.isFavorite === true);
  } catch (error) {
    console.error('Error getting favorite exercises:', error);
    return [];
  }
};

/**
 * Get custom exercises
 * @returns {Promise<Array>} Custom exercises
 */
export const getCustomExercises = async () => {
  try {
    const exercises = await getAllExercises();
    return exercises.filter(ex => ex.isCustom === true);
  } catch (error) {
    console.error('Error getting custom exercises:', error);
    return [];
  }
};

/**
 * Add new exercise
 * @param {Object} exercise - Exercise object
 * @returns {Promise<Object|null>} Created exercise or null
 */
export const addExercise = async (exercise) => {
  try {
    const exercises = await getAllExercises();
    const newExercise = {
      ...exercise,
      id: `ex-custom-${Date.now()}`,
      isCustom: true,
      isFavorite: false
    };
    
    exercises.push(newExercise);
    await setData(STORAGE_KEYS.EXERCISES, exercises);
    return newExercise;
  } catch (error) {
    console.error('Error adding exercise:', error);
    return null;
  }
};

/**
 * Update exercise
 * @param {string} id - Exercise ID
 * @param {Object} updates - Updates to apply
 * @returns {Promise<Object|null>} Updated exercise or null
 */
export const updateExercise = async (id, updates) => {
  try {
    const exercises = await getAllExercises();
    const index = exercises.findIndex(ex => ex.id === id);
    
    if (index === -1) return null;
    
    exercises[index] = { ...exercises[index], ...updates };
    await setData(STORAGE_KEYS.EXERCISES, exercises);
    return exercises[index];
  } catch (error) {
    console.error('Error updating exercise:', error);
    return null;
  }
};

/**
 * Delete exercise
 * @param {string} id - Exercise ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteExercise = async (id) => {
  try {
    const exercises = await getAllExercises();
    const exercise = exercises.find(ex => ex.id === id);
    
    // Only allow deleting custom exercises
    if (!exercise || !exercise.isCustom) return false;
    
    const filtered = exercises.filter(ex => ex.id !== id);
    await setData(STORAGE_KEYS.EXERCISES, filtered);
    return true;
  } catch (error) {
    console.error('Error deleting exercise:', error);
    return false;
  }
};

/**
 * Toggle exercise favorite status
 * @param {string} id - Exercise ID
 * @returns {Promise<boolean>} Success status
 */
export const toggleFavorite = async (id) => {
  try {
    const exercises = await getAllExercises();
    const index = exercises.findIndex(ex => ex.id === id);
    
    if (index === -1) return false;
    
    exercises[index].isFavorite = !exercises[index].isFavorite;
    await setData(STORAGE_KEYS.EXERCISES, exercises);
    return true;
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return false;
  }
};

/**
 * Search exercises
 * @param {string} query - Search query
 * @returns {Promise<Array>} Matching exercises
 */
export const searchExercises = async (query) => {
  try {
    const exercises = await getAllExercises();
    const lowerQuery = query.toLowerCase();
    
    return exercises.filter(ex => 
      ex.name.toLowerCase().includes(lowerQuery) ||
      ex.category.toLowerCase().includes(lowerQuery) ||
      ex.muscleGroup.toLowerCase().includes(lowerQuery) ||
      ex.equipment.toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error('Error searching exercises:', error);
    return [];
  }
};

/**
 * Filter exercises
 * @param {Object} filters - Filter criteria
 * @returns {Promise<Array>} Filtered exercises
 */
export const filterExercises = async (filters = {}) => {
  try {
    let exercises = await getAllExercises();
    
    if (filters.category && filters.category !== 'All') {
      exercises = exercises.filter(ex => ex.category === filters.category);
    }
    
    if (filters.difficulty && filters.difficulty !== 'All') {
      exercises = exercises.filter(ex => ex.difficulty === filters.difficulty);
    }
    
    if (filters.equipment && filters.equipment !== 'All') {
      exercises = exercises.filter(ex => ex.equipment === filters.equipment);
    }
    
    if (filters.muscleGroup && filters.muscleGroup !== 'All') {
      exercises = exercises.filter(ex => ex.muscleGroup === filters.muscleGroup);
    }
    
    if (filters.favoritesOnly) {
      exercises = exercises.filter(ex => ex.isFavorite === true);
    }
    
    if (filters.customOnly) {
      exercises = exercises.filter(ex => ex.isCustom === true);
    }
    
    return exercises;
  } catch (error) {
    console.error('Error filtering exercises:', error);
    return [];
  }
};

/**
 * Get exercise statistics
 * @returns {Promise<Object>} Exercise statistics
 */
export const getExerciseStats = async () => {
  try {
    const exercises = await getAllExercises();
    
    const stats = {
      total: exercises.length,
      favorites: exercises.filter(ex => ex.isFavorite).length,
      custom: exercises.filter(ex => ex.isCustom).length,
      byCategory: {},
      byDifficulty: {},
      byEquipment: {}
    };
    
    exercises.forEach(ex => {
      // By category
      stats.byCategory[ex.category] = (stats.byCategory[ex.category] || 0) + 1;
      
      // By difficulty
      stats.byDifficulty[ex.difficulty] = (stats.byDifficulty[ex.difficulty] || 0) + 1;
      
      // By equipment
      stats.byEquipment[ex.equipment] = (stats.byEquipment[ex.equipment] || 0) + 1;
    });
    
    return stats;
  } catch (error) {
    console.error('Error getting exercise stats:', error);
    return {
      total: 0,
      favorites: 0,
      custom: 0,
      byCategory: {},
      byDifficulty: {},
      byEquipment: {}
    };
  }
};

export default {
  initializeExercises,
  getAllExercises,
  getExerciseById,
  getExercisesByCategory,
  getExercisesByMuscleGroup,
  getFavoriteExercises,
  getCustomExercises,
  addExercise,
  updateExercise,
  deleteExercise,
  toggleFavorite,
  searchExercises,
  filterExercises,
  getExerciseStats
};