// Validation Service - Centralized validation logic

import * as validators from '../utils/validators';

/**
 * Validate exercise data
 * @param {Object} exercise - Exercise object
 * @returns {Object} {isValid, errors}
 */
export const validateExercise = (exercise) => {
  return validators.validateExercise(exercise);
};

/**
 * Validate workout plan
 * @param {Object} workoutPlan - Workout plan object
 * @returns {Object} {isValid, errors}
 */
export const validateWorkoutPlan = (workoutPlan) => {
  return validators.validateWorkoutPlan(workoutPlan);
};

/**
 * Validate set data
 * @param {Object} setData - Set data object
 * @returns {Object} {isValid, errors}
 */
export const validateSet = (setData) => {
  return validators.validateSet(setData);
};

/**
 * Validate measurement data
 * @param {Object} measurement - Measurement object
 * @returns {Object} {isValid, errors}
 */
export const validateMeasurement = (measurement) => {
  return validators.validateMeasurement(measurement);
};

/**
 * Validate goal data
 * @param {Object} goal - Goal object
 * @returns {Object} {isValid, errors}
 */
export const validateGoal = (goal) => {
  return validators.validateGoal(goal);
};

/**
 * Validate email address
 * @param {string} email - Email address
 * @returns {boolean} Is valid
 */
export const validateEmail = (email) => {
  return validators.validateEmail(email);
};

/**
 * Validate password strength
 * @param {string} password - Password
 * @returns {Object} {isValid, strength, message}
 */
export const validatePassword = (password) => {
  return validators.validatePassword(password);
};

/**
 * Validate file size
 * @param {File} file - File object
 * @param {number} maxSize - Max size in bytes
 * @returns {boolean} Is valid
 */
export const validateFileSize = (file, maxSize) => {
  return validators.validateFileSize(file, maxSize);
};

/**
 * Validate file type
 * @param {File} file - File object
 * @param {Array} allowedTypes - Allowed MIME types
 * @returns {boolean} Is valid
 */
export const validateFileType = (file, allowedTypes) => {
  return validators.validateFileType(file, allowedTypes);
};

/**
 * Validate date range
 * @param {string} startDate - Start date
 * @param {string} endDate - End date
 * @returns {Object} {isValid, error}
 */
export const validateDateRange = (startDate, endDate) => {
  return validators.validateDateRange(startDate, endDate);
};

/**
 * Validate user profile
 * @param {Object} profile - User profile object
 * @returns {Object} {isValid, errors}
 */
export const validateUserProfile = (profile) => {
  return validators.validateUserProfile(profile);
};

/**
 * Validate workout log
 * @param {Object} log - Workout log object
 * @returns {Object} {isValid, errors}
 */
export const validateWorkoutLog = (log) => {
  const errors = {};
  
  if (!log.workoutName || log.workoutName.trim().length === 0) {
    errors.workoutName = 'Workout name is required';
  }
  
  if (!log.date) {
    errors.date = 'Date is required';
  }
  
  if (!log.exercises || log.exercises.length === 0) {
    errors.exercises = 'At least one exercise is required';
  }
  
  if (log.duration && (isNaN(log.duration) || log.duration <= 0)) {
    errors.duration = 'Duration must be a positive number';
  }
  
  if (log.rating && (isNaN(log.rating) || log.rating < 1 || log.rating > 5)) {
    errors.rating = 'Rating must be between 1 and 5';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate achievement data
 * @param {Object} achievement - Achievement object
 * @returns {Object} {isValid, errors}
 */
export const validateAchievement = (achievement) => {
  const errors = {};
  
  if (!achievement.title || achievement.title.trim().length === 0) {
    errors.title = 'Title is required';
  }
  
  if (!achievement.description || achievement.description.trim().length === 0) {
    errors.description = 'Description is required';
  }
  
  if (!achievement.icon || achievement.icon.trim().length === 0) {
    errors.icon = 'Icon is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Sanitize user input
 * @param {string} input - User input
 * @returns {string} Sanitized input
 */
export const sanitizeInput = (input) => {
  return validators.sanitizeInput(input);
};

/**
 * Validate form data
 * @param {Object} formData - Form data object
 * @param {Object} rules - Validation rules
 * @returns {Object} {isValid, errors}
 */
export const validateForm = (formData, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach(field => {
    const value = formData[field];
    const fieldRules = rules[field];
    
    // Required validation
    if (fieldRules.required && (!value || value.toString().trim().length === 0)) {
      errors[field] = fieldRules.requiredMessage || `${field} is required`;
      return;
    }
    
    // Skip other validations if field is empty and not required
    if (!value && !fieldRules.required) return;
    
    // Min length validation
    if (fieldRules.minLength && value.length < fieldRules.minLength) {
      errors[field] = fieldRules.minLengthMessage || `${field} must be at least ${fieldRules.minLength} characters`;
      return;
    }
    
    // Max length validation
    if (fieldRules.maxLength && value.length > fieldRules.maxLength) {
      errors[field] = fieldRules.maxLengthMessage || `${field} must not exceed ${fieldRules.maxLength} characters`;
      return;
    }
    
    // Min value validation
    if (fieldRules.min !== undefined && parseFloat(value) < fieldRules.min) {
      errors[field] = fieldRules.minMessage || `${field} must be at least ${fieldRules.min}`;
      return;
    }
    
    // Max value validation
    if (fieldRules.max !== undefined && parseFloat(value) > fieldRules.max) {
      errors[field] = fieldRules.maxMessage || `${field} must not exceed ${fieldRules.max}`;
      return;
    }
    
    // Pattern validation
    if (fieldRules.pattern && !fieldRules.pattern.test(value)) {
      errors[field] = fieldRules.patternMessage || `${field} format is invalid`;
      return;
    }
    
    // Custom validation
    if (fieldRules.validate) {
      const customError = fieldRules.validate(value, formData);
      if (customError) {
        errors[field] = customError;
        return;
      }
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate numeric input
 * @param {any} value - Value to validate
 * @param {Object} options - {min, max, integer}
 * @returns {Object} {isValid, error}
 */
export const validateNumeric = (value, options = {}) => {
  const num = parseFloat(value);
  
  if (isNaN(num)) {
    return { isValid: false, error: 'Must be a valid number' };
  }
  
  if (options.integer && !Number.isInteger(num)) {
    return { isValid: false, error: 'Must be an integer' };
  }
  
  if (options.min !== undefined && num < options.min) {
    return { isValid: false, error: `Must be at least ${options.min}` };
  }
  
  if (options.max !== undefined && num > options.max) {
    return { isValid: false, error: `Must not exceed ${options.max}` };
  }
  
  return { isValid: true, error: null };
};

/**
 * Validate array
 * @param {any} value - Value to validate
 * @param {Object} options - {minLength, maxLength, itemValidator}
 * @returns {Object} {isValid, error}
 */
export const validateArray = (value, options = {}) => {
  if (!Array.isArray(value)) {
    return { isValid: false, error: 'Must be an array' };
  }
  
  if (options.minLength !== undefined && value.length < options.minLength) {
    return { isValid: false, error: `Must have at least ${options.minLength} items` };
  }
  
  if (options.maxLength !== undefined && value.length > options.maxLength) {
    return { isValid: false, error: `Must not exceed ${options.maxLength} items` };
  }
  
  if (options.itemValidator) {
    for (let i = 0; i < value.length; i++) {
      const itemValidation = options.itemValidator(value[i], i);
      if (!itemValidation.isValid) {
        return { isValid: false, error: `Item ${i + 1}: ${itemValidation.error}` };
      }
    }
  }
  
  return { isValid: true, error: null };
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
  validateUserProfile,
  validateWorkoutLog,
  validateAchievement,
  sanitizeInput,
  validateForm,
  validateNumeric,
  validateArray
};