// useStorage Hook - Custom hook for window.storage operations

import { useState, useCallback, useEffect } from 'react';
import * as storageService from '../services/storageService';

/**
 * Custom hook for storage operations
 * @param {string} key - Storage key
 * @param {any} initialValue - Initial value
 * @returns {[any, Function, boolean, string]} [data, setData, loading, error]
 */
export const useStorage = (key, initialValue = null) => {
  const [data, setDataState] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load data on mount
  useEffect(() => {
    loadData();
  }, [key]);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await storageService.getData(key);
      setDataState(result || initialValue);
    } catch (err) {
      setError(err.message);
      setDataState(initialValue);
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  const setData = useCallback(async (value) => {
    try {
      setError(null);
      const newValue = typeof value === 'function' ? value(data) : value;
      setDataState(newValue);
      await storageService.setData(key, newValue);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, [key, data]);

  const deleteData = useCallback(async () => {
    try {
      setError(null);
      await storageService.deleteData(key);
      setDataState(initialValue);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, [key, initialValue]);

  const refresh = useCallback(() => {
    loadData();
  }, [loadData]);

  return { data, setData, loading, error, deleteData, refresh };
};

export default useStorage;