// Validation Utilities

import { VALIDATION_RULES } from './constants';

/**
 * Validate exercise input
 * @param {Object} exercise
 * @returns {Object} {isValid, errors}
 */
export const validateExercise = (exercise) => {
  const errors = {};
  
  if (!exercise.name || exercise.name.trim().length === 0) {
    errors.name = 'Exercise name is required';
  }
  
  if (!exercise.category) {
    errors.category = 'Category is required';
  }
  
  if (!exercise.muscleGroup) {
    errors.muscleGroup = 'Muscle group is required';
  }
  
  if (!exercise.difficulty) {
    errors.difficulty = 'Difficulty level is required';
  }
  
  if (!exercise.equipment) {
    errors.equipment = 'Equipment type is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate workout plan
 * @param {Object} workoutPlan
 * @returns {Object} {isValid, errors}
 */
export const validateWorkoutPlan = (workoutPlan) => {
  const errors = {};
  
  if (!workoutPlan.name || workoutPlan.name.trim().length === 0) {
    errors.name = 'Workout name is required';
  }
  
  if (!workoutPlan.exercises || workoutPlan.exercises.length === 0) {
    errors.exercises = 'At least one exercise is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate set data
 * @param {Object} setData - {reps, weight, restTime}
 * @returns {Object} {isValid, errors}
 */
export const validateSet = (setData) => {
  const errors = {};
  
  if (setData.reps !== undefined) {
    if (isNaN(setData.reps) || setData.reps < VALIDATION_RULES.MIN_REPS || setData.reps > VALIDATION_RULES.MAX_REPS) {
      errors.reps = `Reps must be between ${VALIDATION_RULES.MIN_REPS} and ${VALIDATION_RULES.MAX_REPS}`;
    }
  }
  
  if (setData.weight !== undefined) {
    if (isNaN(setData.weight) || setData.weight < VALIDATION_RULES.MIN_WEIGHT || setData.weight > VALIDATION_RULES.MAX_WEIGHT) {
      errors.weight = `Weight must be between ${VALIDATION_RULES.MIN_WEIGHT} and ${VALIDATION_RULES.MAX_WEIGHT} kg`;
    }
  }
  
  if (setData.restTime !== undefined) {
    if (isNaN(setData.restTime) || setData.restTime < VALIDATION_RULES.MIN_REST_TIME || setData.restTime > VALIDATION_RULES.MAX_REST_TIME) {
      errors.restTime = `Rest time must be between ${VALIDATION_RULES.MIN_REST_TIME} and ${VALIDATION_RULES.MAX_REST_TIME} seconds`;
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate measurement data
 * @param {Object} measurement
 * @returns {Object} {isValid, errors}
 */
export const validateMeasurement = (measurement) => {
  const errors = {};
  
  if (!measurement.date) {
    errors.date = 'Date is required';
  }
  
  if (!measurement.weight || isNaN(measurement.weight) || measurement.weight <= 0) {
    errors.weight = 'Valid weight is required';
  }
  
  if (measurement.bodyFat && (isNaN(measurement.bodyFat) || measurement.bodyFat < 0 || measurement.bodyFat > 100)) {
    errors.bodyFat = 'Body fat percentage must be between 0 and 100';
  }
  
  const measurementFields = ['chest', 'waist', 'hips', 'arms', 'legs'];
  measurementFields.forEach(field => {
    if (measurement[field] && (isNaN(measurement[field]) || measurement[field] <= 0)) {
      errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} must be a positive number`;
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate goal
 * @param {Object} goal
 * @returns {Object} {isValid, errors}
 */
export const validateGoal = (goal) => {
  const errors = {};
  
  if (!goal.title || goal.title.trim().length === 0) {
    errors.title = 'Goal title is required';
  }
  
  if (!goal.type) {
    errors.type = 'Goal type is required';
  }
  
  if (goal.target === undefined || isNaN(goal.target) || goal.target <= 0) {
    errors.target = 'Valid target value is required';
  }
  
  if (goal.endDate && new Date(goal.endDate) < new Date()) {
    errors.endDate = 'End date must be in the future';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate email
 * @param {string} email
 * @returns {boolean}
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Validate password strength
 * @param {string} password
 * @returns {Object} {isValid, strength, message}
 */
export const validatePassword = (password) => {
  if (!password || password.length < 8) {
    return {
      isValid: false,
      strength: 'weak',
      message: 'Password must be at least 8 characters'
    };
  }
  
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const score = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar].filter(Boolean).length;
  
  if (score < 2) {
    return {
      isValid: false,
      strength: 'weak',
      message: 'Password is too weak'
    };
  }
  
  if (score === 2) {
    return {
      isValid: true,
      strength: 'medium',
      message: 'Password strength is medium'
    };
  }
  
  return {
    isValid: true,
    strength: 'strong',
    message: 'Password is strong'
  };
};

/**
 * Validate file size
 * @param {File} file
 * @param {number} maxSize - Max size in bytes
 * @returns {boolean}
 */
export const validateFileSize = (file, maxSize = 5 * 1024 * 1024) => {
  return file.size <= maxSize;
};

/**
 * Validate file type
 * @param {File} file
 * @param {Array} allowedTypes
 * @returns {boolean}
 */
export const validateFileType = (file, allowedTypes = ['image/jpeg', 'image/png', 'image/webp']) => {
  return allowedTypes.includes(file.type);
};

/**
 * Validate date range
 * @param {string} startDate
 * @param {string} endDate
 * @returns {Object} {isValid, error}
 */
export const validateDateRange = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (isNaN(start.getTime())) {
    return { isValid: false, error: 'Invalid start date' };
  }
  
  if (isNaN(end.getTime())) {
    return { isValid: false, error: 'Invalid end date' };
  }
  
  if (end < start) {
    return { isValid: false, error: 'End date must be after start date' };
  }
  
  return { isValid: true, error: null };
};

/**
 * Sanitize input string
 * @param {string} input
 * @returns {string}
 */
export const sanitizeInput = (input) => {
  if (!input) return '';
  return input.trim().replace(/[<>]/g, '');
};

/**
 * Validate user profile
 * @param {Object} profile
 * @returns {Object} {isValid, errors}
 */
export const validateUserProfile = (profile) => {
  const errors = {};
  
  if (!profile.name || profile.name.trim().length === 0) {
    errors.name = 'Name is required';
  }
  
  if (profile.age && (isNaN(profile.age) || profile.age < 13 || profile.age > 120)) {
    errors.age = 'Age must be between 13 and 120';
  }
  
  if (profile.height && (isNaN(profile.height) || profile.height < 100 || profile.height > 250)) {
    errors.height = 'Height must be between 100 and 250 cm';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export default {
  validateExercise,
  validateWorkoutPlan,
  validateSet,
  validateMeasurement,
  validateGoal,
  validateEmail,
  validatePassword,
  validateFileSize,
  validateFileType,
  validateDateRange,
  sanitizeInput,
  validateUserProfile
};