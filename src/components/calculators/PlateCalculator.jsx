import React, { useState } from 'react';
import { Disc } from 'lucide-react';
import Card from '../common/Card';
import Input from '../common/Input';
import Button from '../common/Button';

const PlateCalculator = () => {
  const [targetWeight, setTargetWeight] = useState('');
  const [barWeight, setBarWeight] = useState('45');
  const [result, setResult] = useState(null);

  // Standard plate weights (in lbs)
  const plateWeights = [45, 35, 25, 10, 5, 2.5];

  const calculatePlates = () => {
    const target = parseFloat(targetWeight);
    const bar = parseFloat(barWeight);
    
    if (target <= bar) {
      setResult({ error: 'Target weight must be greater than bar weight' });
      return;
    }
    
    const weightNeeded = (target - bar) / 2; // Divide by 2 for each side
    const plates = [];
    let remaining = weightNeeded;
    
    // Greedy algorithm to calculate plates
    for (const plate of plateWeights) {
      const count = Math.floor(remaining / plate);
      if (count > 0) {
        plates.push({ weight: plate, count });
        remaining -= plate * count;
      }
    }
    
    // Check if we can make exact weight
    const totalPlateWeight = plates.reduce((sum, p) => sum + (p.weight * p.count), 0);
    const actualWeight = bar + (totalPlateWeight * 2);
    
    setResult({
      plates,
      totalPerSide: totalPlateWeight,
      actualWeight,
      difference: target - actualWeight,
    });
  };

  const handleReset = () => {
    setTargetWeight('');
    setResult(null);
  };

  const getPlateColor = (weight) => {
    const colors = {
      45: 'bg-red-500',
      35: 'bg-yellow-500',
      25: 'bg-green-500',
      10: 'bg-blue-500',
      5: 'bg-gray-500',
      2.5: 'bg-purple-500',
    };
    return colors[weight] || 'bg-gray-400';
  };

  return (
    <Card padding="lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
          <Disc size={24} className="text-purple-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Plate Calculator
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Calculate barbell plate loading
          </p>
        </div>
      </div>

      {/* Input Fields */}
      <div className="space-y-4 mb-6">
        <Input
          label="Target Weight (lbs)"
          type="number"
          placeholder="225"
          value={targetWeight}
          onChange={(e) => setTargetWeight(e.target.value)}
          min="0"
          step="5"
        />
        <Input
          label="Bar Weight (lbs)"
          type="number"
          placeholder="45"
          value={barWeight}
          onChange={(e) => setBarWeight(e.target.value)}
          min="0"
          step="5"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mb-6">
        <Button
          fullWidth
          onClick={calculatePlates}
          disabled={!targetWeight || !barWeight}
        >
          Calculate Plates
        </Button>
        <Button variant="secondary" onClick={handleReset}>
          Reset
        </Button>
      </div>

      {/* Result */}
      {result && !result.error && (
        <div className="space-y-6 animate-scaleIn">
          {/* Weight Display */}
          <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Total Weight
              </p>
              <p className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {result.actualWeight} lbs
              </p>
              {result.difference !== 0 && (
                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                  ({result.difference > 0 ? '-' : '+'}{Math.abs(result.difference).toFixed(1)} lbs from target)
                </p>
              )}
            </div>
          </div>

          {/* Plate Breakdown */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Plates Per Side ({result.totalPerSide} lbs each)
            </h3>
            <div className="space-y-3">
              {result.plates.map((plate, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${getPlateColor(plate.weight)} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {plate.weight}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {plate.weight} lbs plate
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        × {plate.count}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Representation */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Visual Guide (each side)
            </h3>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {/* Bar collar */}
              <div className="w-8 h-16 bg-gray-400 rounded-sm flex-shrink-0" />
              {/* Plates */}
              {result.plates.map((plate, index) =>
                Array.from({ length: plate.count }).map((_, i) => (
                  <div
                    key={`${index}-${i}`}
                    className={`${getPlateColor(plate.weight)} rounded-sm flex-shrink-0`}
                    style={{
                      width: `${plate.weight / 5}px`,
                      height: `${Math.min(80, 40 + plate.weight)}px`,
                    }}
                  />
                ))
              )}
            </div>
          </div>

          {/* Info */}
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>💡 Tip:</strong> Always load plates from largest to smallest and secure them with collars for safety.
            </p>
          </div>
        </div>
      )}

      {result && result.error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-800 dark:text-red-200">
            {result.error}
          </p>
        </div>
      )}
    </Card>
  );
};

export default PlateCalculator;