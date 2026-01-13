  // Storage Service - Using localStorage instead of window.storage

  /**
   * Get data from localStorage
   * @param {string} key - Storage key
   * @returns {Promise<any>} Retrieved data or null
   */
  export const getData = async (key) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(`Error getting data for key "${key}":`, error);
      return null;
    }
  };

  /**
   * Set data in localStorage
   * @param {string} key - Storage key
   * @param {any} data - Data to store
   * @param {boolean} shared - Whether data is shared (not used in localStorage)
   * @returns {Promise<boolean>} Success status
   */
  export const setData = async (key, data, shared = false) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error(`Error setting data for key "${key}":`, error);
      return false;
    }
  };

  /**
   * Delete data from localStorage
   * @param {string} key - Storage key
   * @param {boolean} shared - Whether data is shared (not used in localStorage)
   * @returns {Promise<boolean>} Success status
   */
  export const deleteData = async (key, shared = false) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error deleting data for key "${key}":`, error);
      return false;
    }
  };

  /**
   * List all keys with optional prefix
   * @param {string} prefix - Optional key prefix
   * @param {boolean} shared - Whether to list shared keys (not used in localStorage)
   * @returns {Promise<string[]>} Array of keys
   */
  export const listKeys = async (prefix = '', shared = false) => {
    try {
      const keys = Object.keys(localStorage);
      return prefix ? keys.filter(key => key.startsWith(prefix)) : keys;
    } catch (error) {
      console.error('Error listing keys:', error);
      return [];
    }
  };

  /**
   * Clear all data for a specific prefix
   * @param {string} prefix - Key prefix to clear
   * @returns {Promise<boolean>} Success status
   */
  export const clearPrefix = async (prefix) => {
    try {
      const keys = await listKeys(prefix);
      keys.forEach(key => localStorage.removeItem(key));
      return true;
    } catch (error) {
      console.error(`Error clearing prefix "${prefix}":`, error);
      return false;
    }
  };

  /**
   * Check if a key exists
   * @param {string} key - Storage key
   * @returns {Promise<boolean>} True if key exists
   */
  export const keyExists = async (key) => {
    try {
      return localStorage.getItem(key) !== null;
    } catch (error) {
      return false;
    }
  };

  /**
   * Get multiple keys at once
   * @param {string[]} keys - Array of keys to retrieve
   * @returns {Promise<Object>} Object with key-value pairs
   */
  export const getMultiple = async (keys) => {
    try {
      const data = {};
      keys.forEach(key => {
        const value = localStorage.getItem(key);
        data[key] = value ? JSON.parse(value) : null;
      });
      return data;
    } catch (error) {
      console.error('Error getting multiple keys:', error);
      return {};
    }
  };

  /**
   * Set multiple key-value pairs at once
   * @param {Object} dataObject - Object with key-value pairs
   * @returns {Promise<boolean>} Success status
   */
  export const setMultiple = async (dataObject) => {
    try {
      Object.entries(dataObject).forEach(([key, value]) => {
        localStorage.setItem(key, JSON.stringify(value));
      });
      return true;
    } catch (error) {
      console.error('Error setting multiple keys:', error);
      return false;
    }
  };

  /**
   * Update partial data for a key
   * @param {string} key - Storage key
   * @param {Object} updates - Partial updates to apply
   * @returns {Promise<boolean>} Success status
   */
  export const updateData = async (key, updates) => {
    try {
      const currentData = await getData(key);
      if (!currentData) {
        return await setData(key, updates);
      }
      
      const updatedData = { ...currentData, ...updates };
      return await setData(key, updatedData);
    } catch (error) {
      console.error(`Error updating data for key "${key}":`, error);
      return false;
    }
  };

  /**
   * Append item to array in storage
   * @param {string} key - Storage key
   * @param {any} item - Item to append
   * @returns {Promise<boolean>} Success status
   */
  export const appendToArray = async (key, item) => {
    try {
      const currentData = await getData(key);
      const array = Array.isArray(currentData) ? currentData : [];
      array.push(item);
      return await setData(key, array);
    } catch (error) {
      console.error(`Error appending to array for key "${key}":`, error);
      return false;
    }
  };

  /**
   * Remove item from array in storage
   * @param {string} key - Storage key
   * @param {Function} predicate - Function to identify item to remove
   * @returns {Promise<boolean>} Success status
   */
  export const removeFromArray = async (key, predicate) => {
    try {
      const currentData = await getData(key);
      if (!Array.isArray(currentData)) return false;
      
      const filteredArray = currentData.filter(item => !predicate(item));
      return await setData(key, filteredArray);
    } catch (error) {
      console.error(`Error removing from array for key "${key}":`, error);
      return false;
    }
  };

  /**
   * Get storage size estimate
   * @returns {Promise<Object>} Storage statistics
   */
  export const getStorageStats = async () => {
    try {
      const keys = Object.keys(localStorage);
      let totalSize = 0;
      
      keys.forEach(key => {
        const value = localStorage.getItem(key);
        if (value) totalSize += value.length;
      });
      
      return {
        totalKeys: keys.length,
        estimatedSizeBytes: totalSize,
        estimatedSizeKB: (totalSize / 1024).toFixed(2),
        estimatedSizeMB: (totalSize / (1024 * 1024)).toFixed(2)
      };
    } catch (error) {
      console.error('Error getting storage stats:', error);
      return {
        totalKeys: 0,
        estimatedSizeBytes: 0,
        estimatedSizeKB: '0',
        estimatedSizeMB: '0'
      };
    }
  };

  /**
   * Export all data
   * @returns {Promise<Object>} All data from storage
   */
  export const exportAllData = async () => {
    try {
      const keys = Object.keys(localStorage);
      const data = {};
      
      keys.forEach(key => {
        const value = localStorage.getItem(key);
        data[key] = value ? JSON.parse(value) : null;
      });
      
      return data;
    } catch (error) {
      console.error('Error exporting data:', error);
      return {};
    }
  };

  /**
   * Import data (overwrites existing)
   * @param {Object} data - Data to import
   * @returns {Promise<boolean>} Success status
   */
  export const importData = async (data) => {
    try {
      Object.entries(data).forEach(([key, value]) => {
        localStorage.setItem(key, JSON.stringify(value));
      });
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  };

  export default {
    getData,
    setData,
    deleteData,
    listKeys,
    clearPrefix,
    keyExists,
    getMultiple,
    setMultiple,
    updateData,
    appendToArray,
    removeFromArray,
    getStorageStats,
    exportAllData,
    importData
  };