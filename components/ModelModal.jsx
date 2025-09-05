import React from 'react';

const ModelModal = ({ 
  showModal, 
  editingModel, 
  modelForm, 
  setModelForm, 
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
      <div className="bg-white rounded-lg p-6 w-full max-w-lg mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {editingModel ? 'Edit Model' : 'Create New Model'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Model Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Model Name
              </label>
              <input
                type="text"
                value={modelForm.name}
                onChange={(e) => setModelForm({ ...modelForm, name: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="e.g., Users Model"
                required
              />
            </div>

            {/* Source Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Source
              </label>
              <select
                value={modelForm.sourceId}
                onChange={(e) => setModelForm({ ...modelForm, sourceId: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                required
              >
                <option value="">Select a source</option>
                {currentWorkspace?.sources?.map(source => (
                  <option key={source.id} value={source.id}>{source.name}</option>
                ))}
              </select>
            </div>

            {/* Model Type */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Model Type
              </label>
              <select
                value={modelForm.type}
                onChange={(e) => setModelForm({ ...modelForm, type: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="sql">SQL Query</option>
                <option value="table">Table</option>
                <option value="view">View</option>
              </select>
            </div>

            {/* SQL Query */}
            {modelForm.type === 'sql' && (
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  SQL Query
                </label>
                <textarea
                  value={modelForm.query}
                  onChange={(e) => setModelForm({ ...modelForm, query: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  rows={6}
                  placeholder="SELECT * FROM users WHERE created_at >= '2023-01-01'"
                />
              </div>
            )}

            {/* Table/View Name */}
            {(modelForm.type === 'table' || modelForm.type === 'view') && (
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  {modelForm.type === 'table' ? 'Table Name' : 'View Name'}
                </label>
                <input
                  type="text"
                  value={modelForm.tableName}
                  onChange={(e) => setModelForm({ ...modelForm, tableName: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  placeholder={modelForm.type === 'table' ? "users" : "user_view"}
                />
              </div>
            )}

            {/* Primary Key */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Primary Key Column
              </label>
              <input
                type="text"
                value={modelForm.primaryKey}
                onChange={(e) => setModelForm({ ...modelForm, primaryKey: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="user_id"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Description (Optional)
              </label>
              <textarea
                value={modelForm.description}
                onChange={(e) => setModelForm({ ...modelForm, description: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                rows={3}
                placeholder="Description of what this model represents..."
              />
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
              {editingModel ? 'Update Model' : 'Create Model'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModelModal;