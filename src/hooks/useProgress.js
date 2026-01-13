// useProgress Hook - Custom hook for progress tracking

import { useState, useEffect, useCallback } from 'react';
import { getData, setData } from '../services/storageService';
import { STORAGE_KEYS } from '../utils/constants';
import { useToast } from './useToast';

export const useProgress = () => {
  const [measurements, setMeasurements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toast = useToast();

  useEffect(() => {
    loadMeasurements();
  }, []);

  const loadMeasurements = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getData(STORAGE_KEYS.MEASUREMENTS);
      setMeasurements(data || []);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load measurements');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const addMeasurement = useCallback(async (measurement) => {
    try {
      const newMeasurement = {
        ...measurement,
        id: `measure-${Date.now()}`
      };
      const updated = [newMeasurement, ...measurements];
      await setData(STORAGE_KEYS.MEASUREMENTS, updated);
      setMeasurements(updated);
      toast.success('Measurement recorded successfully');
      return newMeasurement;
    } catch (err) {
      toast.error('Failed to record measurement');
      return null;
    }
  }, [measurements, toast]);

  const updateMeasurement = useCallback(async (id, updates) => {
    try {
      const updated = measurements.map(m => m.id === id ? { ...m, ...updates } : m);
      await setData(STORAGE_KEYS.MEASUREMENTS, updated);
      setMeasurements(updated);
      toast.success('Measurement updated successfully');
      return true;
    } catch (err) {
      toast.error('Failed to update measurement');
      return false;
    }
  }, [measurements, toast]);

  const deleteMeasurement = useCallback(async (id) => {
    try {
      const updated = measurements.filter(m => m.id !== id);
      await setData(STORAGE_KEYS.MEASUREMENTS, updated);
      setMeasurements(updated);
      toast.success('Measurement deleted successfully');
      return true;
    } catch (err) {
      toast.error('Failed to delete measurement');
      return false;
    }
  }, [measurements, toast]);

  const getLatestMeasurement = useCallback(() => {
    return measurements.length > 0 ? measurements[0] : null;
  }, [measurements]);

  const getMeasurementsByDateRange = useCallback((startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return measurements.filter(m => {
      const date = new Date(m.date);
      return date >= start && date <= end;
    });
  }, [measurements]);

  return {
    measurements,
    loading,
    error,
    addMeasurement,
    updateMeasurement,
    deleteMeasurement,
    getLatestMeasurement,
    getMeasurementsByDateRange,
    refresh: loadMeasurements
  };
};

export default useProgress;