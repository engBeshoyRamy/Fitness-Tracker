import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';

const GoalForm = ({ isOpen, onClose, onSave, existingGoal }) => {
  const [formData, setFormData] = useState(existingGoal || {
    title: '',
    type: 'weight_loss',
    current: 0,
    target: 10,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
  });

  const [errors, setErrors] = useState({});

  const goalTypes = [
    { value: 'weight_loss', label: 'Weight Loss' },
    { value: 'muscle_gain', label: 'Muscle Gain' },
    { value: 'strength', label: 'Strength' },
    { value: 'consistency', label: 'Consistency' },
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Goal title is required';
    if (!formData.target || formData.target <= 0) newErrors.target = 'Target must be greater than 0';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      newErrors.endDate = 'End date must be after start date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave({
        ...formData,
        id: existingGoal?.id || Date.now().toString(),
        status: existingGoal?.status || 'active',
      });
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={existingGoal ? 'Edit Goal' : 'Create New Goal'}
      size="md"
    >
      <div className="space-y-4">
        <Input
          label="Goal Title"
          placeholder="e.g., Lose 10 lbs, Bench Press 225 lbs"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          error={errors.title}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Goal Type *
          </label>
          <select
            value={formData.type}
            onChange={(e) => handleChange('type', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            {goalTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Current"
            type="number"
            placeholder="0"
            value={formData.current}
            onChange={(e) => handleChange('current', parseFloat(e.target.value) || 0)}
            min="0"
            step="0.5"
          />
          <Input
            label="Target"
            type="number"
            placeholder="10"
            value={formData.target}
            onChange={(e) => handleChange('target', parseFloat(e.target.value) || 0)}
            error={errors.target}
            required
            min="0.1"
            step="0.5"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start Date"
            type="date"
            value={formData.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            required
          />
          <Input
            label="End Date"
            type="date"
            value={formData.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)}
            error={errors.endDate}
            required
          />
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            💡 <strong>Tip:</strong> Set realistic and achievable goals. Break larger goals into smaller milestones for better motivation!
          </p>
        </div>

        <div className="flex gap-3 pt-4">
          <Button fullWidth variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button fullWidth onClick={handleSubmit}>
            {existingGoal ? 'Update Goal' : 'Create Goal'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default GoalForm;