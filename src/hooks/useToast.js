// useToast Hook - Custom hook for toast notifications

import { useCallback } from 'react';
import { useApp } from '../context/AppContext';

/**
 * Custom hook for toast notifications
 * @returns {Object} Toast functions
 */
export const useToast = () => {
  const { showToast } = useApp();

  const success = useCallback((message) => {
    showToast(message, 'success');
  }, [showToast]);

  const error = useCallback((message) => {
    showToast(message, 'error');
  }, [showToast]);

  const info = useCallback((message) => {
    showToast(message, 'info');
  }, [showToast]);

  const warning = useCallback((message) => {
    showToast(message, 'warning');
  }, [showToast]);

  return {
    showToast,
    success,
    error,
    info,
    warning
  };
};

export default useToast;