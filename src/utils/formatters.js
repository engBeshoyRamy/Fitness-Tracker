// Formatting Utilities

/**
 * Format weight with unit
 * @param {number} weight - Weight value
 * @param {string} unit - Unit ('kg' or 'lbs')
 * @returns {string} Formatted weight
 */
export const formatWeight = (weight, unit = 'kg') => {
  if (weight === null || weight === undefined) return 'N/A';
  return `${weight} ${unit}`;
};

/**
 * Format number with commas
 * @param {number} number
 * @returns {string}
 */
export const formatNumber = (number) => {
  if (number === null || number === undefined) return '0';
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

/**
 * Format percentage
 * @param {number} value
 * @param {number} decimals
 * @returns {string}
 */
export const formatPercentage = (value, decimals = 1) => {
  if (value === null || value === undefined) return '0%';
  return `${value.toFixed(decimals)}%`;
};

/**
 * Format volume (total weight lifted)
 * @param {number} volume - Volume in kg
 * @returns {string}
 */
export const formatVolume = (volume) => {
  if (volume === null || volume === undefined) return '0 kg';
  if (volume >= 1000) {
    return `${(volume / 1000).toFixed(1)}k kg`;
  }
  return `${volume} kg`;
};

/**
 * Format calories
 * @param {number} calories
 * @returns {string}
 */
export const formatCalories = (calories) => {
  if (calories === null || calories === undefined) return '0 kcal';
  return `${Math.round(calories)} kcal`;
};

/**
 * Format exercise set notation (e.g., "4x8")
 * @param {number} sets
 * @param {number} reps
 * @returns {string}
 */
export const formatSetNotation = (sets, reps) => {
  return `${sets}×${reps}`;
};

/**
 * Format workout summary
 * @param {Object} workout - Workout object
 * @returns {string}
 */
export const formatWorkoutSummary = (workout) => {
  const exercises = workout.exercises?.length || 0;
  const duration = workout.duration || 0;
  const volume = workout.totalVolume || 0;
  
  return `${exercises} exercises • ${duration} min • ${formatVolume(volume)}`;
};

/**
 * Capitalize first letter
 * @param {string} string
 * @returns {string}
 */
export const capitalize = (string) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
};

/**
 * Truncate text
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export const truncate = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text || '';
  return text.substring(0, maxLength) + '...';
};

/**
 * Format phone number
 * @param {string} phone
 * @returns {string}
 */
export const formatPhone = (phone) => {
  const cleaned = ('' + phone).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3];
  }
  return phone;
};

/**
 * Format measurement value
 * @param {number} value
 * @param {string} unit
 * @returns {string}
 */
export const formatMeasurement = (value, unit = 'cm') => {
  if (value === null || value === undefined) return 'N/A';
  return `${value} ${unit}`;
};

/**
 * Format body fat percentage
 * @param {number} bodyFat
 * @returns {string}
 */
export const formatBodyFat = (bodyFat) => {
  if (bodyFat === null || bodyFat === undefined) return 'N/A';
  return `${bodyFat}%`;
};

/**
 * Format streak
 * @param {number} days
 * @returns {string}
 */
export const formatStreak = (days) => {
  if (days === 0) return 'No streak';
  if (days === 1) return '1 day';
  return `${days} days`;
};

/**
 * Format goal progress
 * @param {number} current
 * @param {number} target
 * @returns {string}
 */
export const formatGoalProgress = (current, target) => {
  const percentage = Math.min(100, (current / target) * 100).toFixed(0);
  return `${current}/${target} (${percentage}%)`;
};

/**
 * Format exercise name for display
 * @param {string} name
 * @returns {string}
 */
export const formatExerciseName = (name) => {
  if (!name) return '';
  // Remove any prefixes and capitalize properly
  return name.split('-').map(word => capitalize(word)).join(' ');
};

/**
 * Format rating (1-5 stars)
 * @param {number} rating
 * @returns {string}
 */
export const formatRating = (rating) => {
  if (!rating) return '☆☆☆☆☆';
  const filled = '★'.repeat(Math.floor(rating));
  const empty = '☆'.repeat(5 - Math.floor(rating));
  return filled + empty;
};

/**
 * Format compact number (e.g., 1.2k, 3.5M)
 * @param {number} num
 * @returns {string}
 */
export const formatCompactNumber = (num) => {
  if (num < 1000) return num.toString();
  if (num < 1000000) return (num / 1000).toFixed(1) + 'k';
  return (num / 1000000).toFixed(1) + 'M';
};

export default {
  formatWeight,
  formatNumber,
  formatPercentage,
  formatVolume,
  formatCalories,
  formatSetNotation,
  formatWorkoutSummary,
  capitalize,
  truncate,
  formatPhone,
  formatMeasurement,
  formatBodyFat,
  formatStreak,
  formatGoalProgress,
  formatExerciseName,
  formatRating,
  formatCompactNumber
};