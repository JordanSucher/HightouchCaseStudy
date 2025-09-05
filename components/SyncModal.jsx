import React from 'react';

const SyncModal = ({ 
  showModal, 
  editingSync, 
  syncForm, 
  setSyncForm, 
  onSave, 
  onClose,
  currentWorkspace
}) => {
  if (!showModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {editingSync ? 'Edit Sync' : 'Create New Sync'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Sync Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Sync Name
              </label>
              <input
                type="text"
                value={syncForm.name}
                onChange={(e) => setSyncForm({ ...syncForm, name: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="e.g., User Sync to Salesforce"
                required
              />
            </div>

            {/* Model Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Model
              </label>
              <select
                value={syncForm.modelId}
                onChange={(e) => setSyncForm({ ...syncForm, modelId: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                required
              >
                <option value="">Select a model</option>
                {currentWorkspace?.models?.map(model => (
                  <option key={model.id} value={model.id}>{model.name}</option>
                ))}
              </select>
            </div>

            {/* Destination Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Destination
              </label>
              <select
                value={syncForm.destinationId}
                onChange={(e) => setSyncForm({ ...syncForm, destinationId: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                required
              >
                <option value="">Select a destination</option>
                {currentWorkspace?.destinations?.map(destination => (
                  <option key={destination.id} value={destination.id}>{destination.name}</option>
                ))}
              </select>
            </div>

            {/* Sync Mode */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Sync Mode
              </label>
              <select
                value={syncForm.mode}
                onChange={(e) => setSyncForm({ ...syncForm, mode: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="upsert">Upsert</option>
                <option value="insert">Insert</option>
                <option value="update">Update</option>
              </select>
            </div>

            {/* Primary Key */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Primary Key
              </label>
              <input
                type="text"
                value={syncForm.primaryKey}
                onChange={(e) => setSyncForm({ ...syncForm, primaryKey: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="e.g., user_id, email"
              />
            </div>

            {/* Schedule */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Schedule
              </label>
              <select
                value={syncForm.schedule}
                onChange={(e) => setSyncForm({ ...syncForm, schedule: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="manual">Manual</option>
                <option value="hourly">Every Hour</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md"
            >
              {editingSync ? 'Update Sync' : 'Create Sync'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SyncModal;