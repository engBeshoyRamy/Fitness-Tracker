import React, { useEffect, useState } from 'react';
import { Timer, SkipForward, Plus, Minus } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';

const RestTimer = ({ timeRemaining, onSkip, totalRestTime }) => {
  const [additionalTime, setAdditionalTime] = useState(0);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const totalTime = (totalRestTime || 120) + additionalTime;
  const progress = ((totalTime - timeRemaining) / totalTime) * 100;

  const addTime = (seconds) => {
    setAdditionalTime(prev => prev + seconds);
  };

  // Play sound when timer completes
  useEffect(() => {
    if (timeRemaining === 0) {
      // Create a simple beep sound
      try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
      } catch (error) {
        console.log('Audio not supported');
      }
    }
  }, [timeRemaining]);

  return (
    <Card padding="lg" className="bg-gradient-to-r from-orange-500 to-red-500 text-white animate-scaleIn">
      <div className="space-y-6">
        {/* Timer Display */}
        <div className="text-center">
          <Timer size={48} className="mx-auto mb-4 animate-pulse" />
          <h2 className="text-6xl font-bold mb-2 tabular-nums">
            {formatTime(timeRemaining)}
          </h2>
          <p className="text-xl mb-4">Rest Time</p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white/20 rounded-full h-2 overflow-hidden">
          <div
            className="bg-white h-full transition-all duration-1000 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Time Adjustment */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => addTime(-15)}
            className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            disabled={timeRemaining <= 15}
          >
            <Minus size={20} />
          </button>
          <div className="text-center">
            <p className="text-sm opacity-80">Adjust Rest Time</p>
            <p className="text-lg font-semibold">±15s</p>
          </div>
          <button
            onClick={() => addTime(15)}
            className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            fullWidth
            variant="secondary"
            size="lg"
            icon={SkipForward}
            onClick={onSkip}
          >
            Skip Rest
          </Button>
        </div>

        {/* Motivational Message */}
        <div className="text-center text-sm opacity-90">
          {timeRemaining > 60 ? (
            <p>💪 Take your time to recover properly</p>
          ) : timeRemaining > 30 ? (
            <p>⚡ Get ready for the next set!</p>
          ) : timeRemaining > 10 ? (
            <p>🔥 Almost there, prepare yourself!</p>
          ) : (
            <p className="text-lg font-bold animate-bounce">🎯 Time to go! Let's do this!</p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default RestTimer;