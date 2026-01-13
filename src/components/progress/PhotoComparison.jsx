import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Camera, Upload, ArrowLeftRight, Calendar, Image as ImageIcon } from 'lucide-react';

const PhotoComparison = () => {
  const { measurements } = useApp();
  const [selectedPhotos, setSelectedPhotos] = useState({ before: null, after: null });
  const [comparisonMode, setComparisonMode] = useState(false);

  const allPhotos = useMemo(() => {
    const photos = [];
    measurements.forEach(measurement => {
      if (measurement.photos && measurement.photos.length > 0) {
        measurement.photos.forEach(photo => {
          photos.push({
            ...photo,
            date: measurement.date,
            measurementId: measurement.id
          });
        });
      }
    });
    return photos.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [measurements]);

  const photosByType = useMemo(() => {
    return {
      before: allPhotos.filter(p => p.type === 'before'),
      progress: allPhotos.filter(p => p.type === 'progress'),
      after: allPhotos.filter(p => p.type === 'after')
    };
  }, [allPhotos]);

  const handlePhotoSelect = (photo, position) => {
    setSelectedPhotos(prev => ({
      ...prev,
      [position]: photo
    }));
  };

  const toggleComparison = () => {
    setComparisonMode(!comparisonMode);
  };

  if (allPhotos.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Progress Photos</h2>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Camera className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">No progress photos yet</p>
          <p className="text-sm text-gray-500 mb-4">
            Track your transformation by adding photos when you log measurements
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Upload className="w-4 h-4" />
            <span>Photos can be added when recording measurements</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Photo Comparison Tool */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Photo Comparison</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Compare your progress photos side by side
            </p>
          </div>
          {selectedPhotos.before && selectedPhotos.after && (
            <button
              onClick={toggleComparison}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>{comparisonMode ? 'Exit' : 'Compare'}</span>
            </button>
          )}
        </div>

        {/* Comparison View */}
        {comparisonMode && selectedPhotos.before && selectedPhotos.after ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-3">
                <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-1">Before</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {new Date(selectedPhotos.before.date).toLocaleDateString()}
                </p>
              </div>
              <div className="relative aspect-[3/4] bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                <img
                  src={selectedPhotos.before.url}
                  alt="Before"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-3">
                <p className="text-sm font-medium text-green-600 dark:text-green-400 mb-1">After</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {new Date(selectedPhotos.after.date).toLocaleDateString()}
                </p>
              </div>
              <div className="relative aspect-[3/4] bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                <img
                  src={selectedPhotos.after.url}
                  alt="After"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Before Photo Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Select "Before" Photo
              </label>
              <select
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                value={selectedPhotos.before?.url || ''}
                onChange={(e) => {
                  const photo = allPhotos.find(p => p.url === e.target.value);
                  handlePhotoSelect(photo, 'before');
                }}
              >
                <option value="">Choose a photo...</option>
                {allPhotos.map((photo, index) => (
                  <option key={index} value={photo.url}>
                    {new Date(photo.date).toLocaleDateString()} - {photo.type}
                  </option>
                ))}
              </select>
              
              {selectedPhotos.before && (
                <div className="relative aspect-[3/4] bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src={selectedPhotos.before.url}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* After Photo Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Select "After" Photo
              </label>
              <select
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                value={selectedPhotos.after?.url || ''}
                onChange={(e) => {
                  const photo = allPhotos.find(p => p.url === e.target.value);
                  handlePhotoSelect(photo, 'after');
                }}
              >
                <option value="">Choose a photo...</option>
                {allPhotos.map((photo, index) => (
                  <option key={index} value={photo.url}>
                    {new Date(photo.date).toLocaleDateString()} - {photo.type}
                  </option>
                ))}
              </select>
              
              {selectedPhotos.after && (
                <div className="relative aspect-[3/4] bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src={selectedPhotos.after.url}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Photo Gallery by Type */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Photo Gallery</h2>
        
        <div className="space-y-6">
          {/* Before Photos */}
          {photosByType.before.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-3 flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Before Photos ({photosByType.before.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {photosByType.before.map((photo, index) => (
                  <div key={index} className="group relative aspect-[3/4] bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <img
                      src={photo.url}
                      alt="Before"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-end p-2">
                      <div className="flex items-center gap-2 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(photo.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Progress Photos */}
          {photosByType.progress.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-3 flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Progress Photos ({photosByType.progress.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {photosByType.progress.map((photo, index) => (
                  <div key={index} className="group relative aspect-[3/4] bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <img
                      src={photo.url}
                      alt="Progress"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-end p-2">
                      <div className="flex items-center gap-2 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(photo.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* After Photos */}
          {photosByType.after.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
                <Camera className="w-5 h-5" />
                After Photos ({photosByType.after.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {photosByType.after.map((photo, index) => (
                  <div key={index} className="group relative aspect-[3/4] bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <img
                      src={photo.url}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-end p-2">
                      <div className="flex items-center gap-2 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(photo.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
          📸 Photo Tips
        </h3>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <li>• Take photos in the same location with similar lighting</li>
          <li>• Wear the same or similar clothing for consistency</li>
          <li>• Take photos at the same time of day</li>
          <li>• Include front, side, and back angles</li>
          <li>• Be patient - changes take time!</li>
        </ul>
      </div>
    </div>
  );
};

export default PhotoComparison;