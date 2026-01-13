// Date Helper Functions

/**
 * Format a date to a readable string
 * @param {string|Date} date - The date to format
 * @param {string} format - The format type ('short', 'long', 'time', 'datetime')
 * @returns {string} Formatted date string
 */
export const formatDate = (date, format = 'short') => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (!(dateObj instanceof Date) || isNaN(dateObj)) {
    return 'Invalid Date';
  }

  const options = {
    short: { month: 'short', day: 'numeric', year: 'numeric' },
    long: { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' },
    time: { hour: '2-digit', minute: '2-digit' },
    datetime: { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' },
    monthYear: { month: 'long', year: 'numeric' },
    dayMonth: { day: 'numeric', month: 'short' }
  };

  return dateObj.toLocaleDateString('en-US', options[format] || options.short);
};

/**
 * Get relative time string (e.g., "2 days ago", "in 3 hours")
 * @param {string|Date} date - The date to compare
 * @returns {string} Relative time string
 */
export const getRelativeTime = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now - dateObj;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 60) return 'just now';
  if (diffMin < 60) return `${diffMin} ${diffMin === 1 ? 'minute' : 'minutes'} ago`;
  if (diffHour < 24) return `${diffHour} ${diffHour === 1 ? 'hour' : 'hours'} ago`;
  if (diffDay < 7) return `${diffDay} ${diffDay === 1 ? 'day' : 'days'} ago`;
  if (diffWeek < 4) return `${diffWeek} ${diffWeek === 1 ? 'week' : 'weeks'} ago`;
  if (diffMonth < 12) return `${diffMonth} ${diffMonth === 1 ? 'month' : 'months'} ago`;
  return `${diffYear} ${diffYear === 1 ? 'year' : 'years'} ago`;
};

/**
 * Check if a date is today
 * @param {string|Date} date - The date to check
 * @returns {boolean}
 */
export const isToday = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  return dateObj.toDateString() === today.toDateString();
};

/**
 * Check if a date is this week
 * @param {string|Date} date - The date to check
 * @returns {boolean}
 */
export const isThisWeek = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  weekStart.setHours(0, 0, 0, 0);
  
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 7);
  
  return dateObj >= weekStart && dateObj < weekEnd;
};

/**
 * Get the start of the week for a given date
 * @param {Date} date - The date
 * @returns {Date} Start of the week
 */
export const getWeekStart = (date = new Date()) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  return new Date(d.setDate(diff));
};

/**
 * Get the end of the week for a given date
 * @param {Date} date - The date
 * @returns {Date} End of the week
 */
export const getWeekEnd = (date = new Date()) => {
  const start = getWeekStart(date);
  return new Date(start.setDate(start.getDate() + 6));
};

/**
 * Calculate days between two dates
 * @param {string|Date} startDate
 * @param {string|Date} endDate
 * @returns {number} Number of days
 */
export const daysBetween = (startDate, endDate) => {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Get date range for the current week
 * @returns {Object} { start: Date, end: Date }
 */
export const getCurrentWeekRange = () => {
  const today = new Date();
  const start = getWeekStart(today);
  const end = getWeekEnd(today);
  return { start, end };
};

/**
 * Get date range for the current month
 * @returns {Object} { start: Date, end: Date }
 */
export const getCurrentMonthRange = () => {
  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), 1);
  const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  return { start, end };
};

/**
 * Format duration in seconds to readable string
 * @param {number} seconds - Duration in seconds
 * @returns {string} Formatted duration (e.g., "1h 23m", "45m", "30s")
 */
export const formatDuration = (seconds) => {
  if (seconds < 60) return `${seconds}s`;
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
  
  return secs > 0 ? `${minutes}m ${secs}s` : `${minutes}m`;
};

/**
 * Format duration in minutes to readable string
 * @param {number} minutes - Duration in minutes
 * @returns {string} Formatted duration
 */
export const formatMinutes = (minutes) => {
  if (minutes < 60) return `${minutes} min`;
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

/**
 * Get array of dates for the current week
 * @returns {Date[]} Array of 7 dates
 */
export const getWeekDates = () => {
  const dates = [];
  const start = getWeekStart();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    dates.push(date);
  }
  
  return dates;
};

/**
 * Get time of day category
 * @param {string|Date} date - The date/time to check
 * @returns {string} Time of day ('early_morning', 'morning', 'afternoon', 'evening', 'night')
 */
export const getTimeOfDay = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const hour = dateObj.getHours();
  
  if (hour < 7) return 'early_morning';
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  if (hour < 20) return 'evening';
  return 'night';
};

/**
 * Check if date is in the past
 * @param {string|Date} date
 * @returns {boolean}
 */
export const isPast = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj < new Date();
};

/**
 * Check if date is in the future
 * @param {string|Date} date
 * @returns {boolean}
 */
export const isFuture = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj > new Date();
};

/**
 * Add days to a date
 * @param {Date} date
 * @param {number} days
 * @returns {Date}
 */
export const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

/**
 * Subtract days from a date
 * @param {Date} date
 * @param {number} days
 * @returns {Date}
 */
export const subtractDays = (date, days) => {
  return addDays(date, -days);
};

/**
 * Get ISO date string (YYYY-MM-DD)
 * @param {Date} date
 * @returns {string}
 */
export const toISODateString = (date = new Date()) => {
  return date.toISOString().split('T')[0];
};

/**
 * Calculate workout streak
 * @param {Array} workoutDates - Array of workout date strings
 * @returns {number} Current streak
 */
export const calculateStreak = (workoutDates) => {
  if (!workoutDates || workoutDates.length === 0) return 0;
  
  const sortedDates = workoutDates
    .map(d => new Date(d))
    .sort((a, b) => b - a);
  
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  
  for (const date of sortedDates) {
    date.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((currentDate - date) / (1000 * 60 * 60 * 24));
    
    if (diffDays === streak) {
      streak++;
    } else if (diffDays === streak + 1) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

export default {
  formatDate,
  getRelativeTime,
  isToday,
  isThisWeek,
  getWeekStart,
  getWeekEnd,
  daysBetween,
  getCurrentWeekRange,
  getCurrentMonthRange,
  formatDuration,
  formatMinutes,
  getWeekDates,
  getTimeOfDay,
  isPast,
  isFuture,
  addDays,
  subtractDays,
  toISODateString,
  calculateStreak
};