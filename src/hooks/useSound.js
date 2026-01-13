// useSound Hook - Custom hook for audio/sound effects

import { useCallback, useRef } from 'react';

/**
 * Custom hook for playing sounds
 * @returns {Object} Sound functions
 */
export const useSound = () => {
  const audioContextRef = useRef(null);

  // Initialize audio context
  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  /**
   * Play a beep sound
   * @param {number} frequency - Frequency in Hz
   * @param {number} duration - Duration in ms
   * @param {number} volume - Volume (0-1)
   */
  const playBeep = useCallback((frequency = 440, duration = 200, volume = 0.3) => {
    try {
      const context = getAudioContext();
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(context.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(volume, context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + duration / 1000);

      oscillator.start(context.currentTime);
      oscillator.stop(context.currentTime + duration / 1000);
    } catch (error) {
      console.error('Error playing beep:', error);
    }
  }, [getAudioContext]);

  /**
   * Play timer complete sound
   */
  const playTimerComplete = useCallback(() => {
    playBeep(880, 100, 0.3);
    setTimeout(() => playBeep(1047, 100, 0.3), 150);
    setTimeout(() => playBeep(1319, 200, 0.3), 300);
  }, [playBeep]);

  /**
   * Play success sound
   */
  const playSuccess = useCallback(() => {
    playBeep(523, 100, 0.2);
    setTimeout(() => playBeep(659, 100, 0.2), 100);
    setTimeout(() => playBeep(784, 150, 0.2), 200);
  }, [playBeep]);

  /**
   * Play error sound
   */
  const playError = useCallback(() => {
    playBeep(200, 300, 0.3);
  }, [playBeep]);

  /**
   * Play click sound
   */
  const playClick = useCallback(() => {
    playBeep(800, 50, 0.1);
  }, [playBeep]);

  /**
   * Play achievement unlock sound
   */
  const playAchievement = useCallback(() => {
    playBeep(523, 80, 0.2);
    setTimeout(() => playBeep(659, 80, 0.2), 80);
    setTimeout(() => playBeep(784, 80, 0.2), 160);
    setTimeout(() => playBeep(1047, 150, 0.2), 240);
  }, [playBeep]);

  /**
   * Play notification sound
   */
  const playNotification = useCallback(() => {
    playBeep(660, 100, 0.2);
    setTimeout(() => playBeep(660, 100, 0.2), 150);
  }, [playBeep]);

  return {
    playBeep,
    playTimerComplete,
    playSuccess,
    playError,
    playClick,
    playAchievement,
    playNotification
  };
};

export default useSound;