import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Save, Camera, Upload } from 'lucide-react';

const MeasurementForm = ({ onClose, editMeasurement }) => {
  const { addMeasurement, showToast } = useApp();

  const [formData, setFormData] = useState({
    date: editMeasurement?.date || new Date().toISOString().split('T')[0],
    weight: editMeasurement?.weight || '',
    bodyFat: editMeasurement?.bodyFat || '',
    chest: editMeasurement?.chest || '',
    waist: editMeasurement?.waist || '',
    hips: editMeasurement?.hips || '',
    arms: editMeasurement?.arms || '',
    legs: editMeasurement?.legs || '',
    notes: editMeasurement?.notes || ''
  });

  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handlePhotoUpload = (e, type) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(prev => [...prev, { url: reader.result, type }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.weight) {
      newErrors.weight = 'Weight is required';
    } else if (isNaN(formData.weight) || parseFloat(formData.weight) <= 0) {
      newErrors.weight = 'Please enter a valid weight';
    }

    // Optional fields validation
    if (formData.bodyFat && (isNaN(formData.bodyFat) || parseFloat(formData.bodyFat) < 0 || parseFloat(formData.bodyFat) > 100)) {
      newErrors.bodyFat = 'Please enter a valid body fat percentage (0-100)';
    }

    if (formData.chest && (isNaN(formData.chest) || parseFloat(formData.chest) <= 0)) {
      newErrors.chest = 'Please enter a valid measurement';
    }

    if (formData.waist && (isNaN(formData.waist) || parseFloat(formData.waist) <= 0)) {
      newErrors.waist = 'Please enter a valid measurement';
    }

    if (formData.hips && (isNaN(formData.hips) || parseFloat(formData.hips) <= 0)) {
      newErrors.hips = 'Please enter a valid measurement';
    }

    if (formData.arms && (isNaN(formData.arms) || parseFloat(formData.arms) <= 0)) {
      newErrors.arms = 'Please enter a valid measurement';
    }

    if (formData.legs && (isNaN(formData.legs) || parseFloat(formData.legs) <= 0)) {
      newErrors.legs = 'Please enter a valid measurement';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }

    setSaving(true);

    try {
      const measurement = {
        date: formData.date,
        weight: parseFloat(formData.weight),
        bodyFat: formData.bodyFat ? parseFloat(formData.bodyFat) : null,
        chest: formData.chest ? parseFloat(formData.chest) : null,
        waist: formData.waist ? parseFloat(formData.waist) : null,
        hips: formData.hips ? parseFloat(formData.hips) : null,
        arms: formData.arms ? parseFloat(formData.arms) : null,
        legs: formData.legs ? parseFloat(formData.legs) : null,
        notes: formData.notes,
        photos: photos
      };

      const success = await addMeasurement(measurement);

      if (success) {
        onClose();
      }
    } catch (error) {
      console.error('Error saving measurement:', error);
      showToast('Error saving measurement', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {editMeasurement ? 'Edit Measurement' : 'Add Measurement'}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Track your body measurements and progress photos
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Date *
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                errors.date ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
          </div>

          {/* Weight */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Weight (kg) *
            </label>
            <input
              type="number"
              step="0.1"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="70.0"
              className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                errors.weight ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight}</p>}
          </div>

          {/* Body Fat Percentage */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Body Fat % (optional)
            </label>
            <input
              type="number"
              step="0.1"
              name="bodyFat"
              value={formData.bodyFat}
              onChange={handleChange}
              placeholder="15.0"
              className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                errors.bodyFat ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {errors.bodyFat && <p className="text-red-500 text-sm mt-1">{errors.bodyFat}</p>}
          </div>

          {/* Body Measurements */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Body Measurements (cm)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Chest
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="chest"
                  value={formData.chest}
                  onChange={handleChange}
                  placeholder="100.0"
                  className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    errors.chest ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {errors.chest && <p className="text-red-500 text-sm mt-1">{errors.chest}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Waist
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="waist"
                  value={formData.waist}
                  onChange={handleChange}
                  placeholder="80.0"
                  className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    errors.waist ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {errors.waist && <p className="text-red-500 text-sm mt-1">{errors.waist}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Hips
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="hips"
                  value={formData.hips}
                  onChange={handleChange}
                  placeholder="95.0"
                  className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    errors.hips ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {errors.hips && <p className="text-red-500 text-sm mt-1">{errors.hips}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Arms
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="arms"
                  value={formData.arms}
                  onChange={handleChange}
                  placeholder="35.0"
                  className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    errors.arms ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {errors.arms && <p className="text-red-500 text-sm mt-1">{errors.arms}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Legs
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="legs"
                  value={formData.legs}
                  onChange={handleChange}
                  placeholder="55.0"
                  className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    errors.legs ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {errors.legs && <p className="text-red-500 text-sm mt-1">{errors.legs}</p>}
              </div>
            </div>
          </div>

          {/* Progress Photos */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Progress Photos (optional)
            </h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Before
                </label>
                <label className="flex items-center justify-center h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-purple-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(e, 'before')}
                    className="hidden"
                  />
                  <Upload className="w-8 h-8 text-gray-400" />
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Progress
                </label>
                <label className="flex items-center justify-center h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(e, 'progress')}
                    className="hidden"
                  />
                  <Camera className="w-8 h-8 text-gray-400" />
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  After
                </label>
                <label className="flex items-center justify-center h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-green-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(e, 'after')}
                    className="hidden"
                  />
                  <Upload className="w-8 h-8 text-gray-400" />
                </label>
              </div>
            </div>

            {/* Photo Preview */}
            {photos.length > 0 && (
              <div className="grid grid-cols-3 gap-4">
                {photos.map((photo, index) => (
                  <div key={index} className="relative">
                    <img
                      src={photo.url}
                      alt={photo.type}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <span className="absolute bottom-1 left-1 px-2 py-1 bg-black bg-opacity-50 text-white text-xs rounded">
                      {photo.type}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notes (optional)
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              placeholder="Any additional notes about your progress..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              <span>{saving ? 'Saving...' : 'Save Measurement'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MeasurementForm;