import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import Card from '../common/Card';
import Input from '../common/Input';
import Button from '../common/Button';
import Badge from '../common/Badge';

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState('imperial'); // imperial or metric
  const [result, setResult] = useState(null);

  const calculateBMI = () => {
    let bmi;
    
    if (unit === 'imperial') {
      // BMI = (weight in pounds / (height in inches)²) × 703
      const heightInches = parseFloat(height);
      const weightLbs = parseFloat(weight);
      bmi = (weightLbs / (heightInches * heightInches)) * 703;
    } else {
      // BMI = weight in kg / (height in meters)²
      const heightMeters = parseFloat(height) / 100;
      const weightKg = parseFloat(weight);
      bmi = weightKg / (heightMeters * heightMeters);
    }

    const category = getBMICategory(bmi);
    setResult({ bmi: bmi.toFixed(1), category });
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'info', description: 'Below normal weight range' };
    if (bmi < 25) return { label: 'Normal', color: 'success', description: 'Healthy weight range' };
    if (bmi < 30) return { label: 'Overweight', color: 'warning', description: 'Above normal weight range' };
    return { label: 'Obese', color: 'danger', description: 'Significantly above normal range' };
  };

  const handleReset = () => {
    setWeight('');
    setHeight('');
    setResult(null);
  };

  return (
    <Card padding="lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
          <Calculator size={24} className="text-blue-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            BMI Calculator
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Calculate your Body Mass Index
          </p>
        </div>
      </div>

      {/* Unit Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setUnit('imperial')}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
            unit === 'imperial'
              ? 'bg-purple-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
        >
          Imperial (lbs, in)
        </button>
        <button
          onClick={() => setUnit('metric')}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
            unit === 'metric'
              ? 'bg-purple-500 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
        >
          Metric (kg, cm)
        </button>
      </div>

      {/* Input Fields */}
      <div className="space-y-4 mb-6">
        <Input
          label={`Weight (${unit === 'imperial' ? 'lbs' : 'kg'})`}
          type="number"
          placeholder={unit === 'imperial' ? '150' : '68'}
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          min="0"
          step="0.1"
        />
        <Input
          label={`Height (${unit === 'imperial' ? 'inches' : 'cm'})`}
          type="number"
          placeholder={unit === 'imperial' ? '68' : '173'}
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          min="0"
          step="0.1"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mb-6">
        <Button
          fullWidth
          onClick={calculateBMI}
          disabled={!weight || !height}
        >
          Calculate BMI
        </Button>
        <Button variant="secondary" onClick={handleReset}>
          Reset
        </Button>
      </div>

      {/* Result */}
      {result && (
        <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border border-purple-200 dark:border-purple-800 animate-scaleIn">
          <div className="text-center mb-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Your BMI</p>
            <p className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {result.bmi}
            </p>
            <Badge variant={result.category.color} size="lg">
              {result.category.label}
            </Badge>
          </div>
          <p className="text-sm text-center text-gray-600 dark:text-gray-400">
            {result.category.description}
          </p>
        </div>
      )}

      {/* BMI Scale Reference */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          BMI Categories
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Underweight</span>
            <span className="font-medium">Below 18.5</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Normal weight</span>
            <span className="font-medium">18.5 - 24.9</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Overweight</span>
            <span className="font-medium">25 - 29.9</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Obese</span>
            <span className="font-medium">30 or greater</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BMICalculator;