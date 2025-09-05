// SourceModal.js
import React from 'react';

const SourceModal = ({ 
  showModal, 
  editingSource, 
  sourceForm, 
  setSourceForm, 
  onSave, 
  onClose 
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
          {editingSource ? 'Edit Source' : 'Add New Source'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Source Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Source Name
              </label>
              <input
                type="text"
                value={sourceForm.name}
                onChange={(e) => setSourceForm({ ...sourceForm, name: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="e.g., Snowflake Production"
                required
              />
            </div>

            {/* Source Type */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Source Type
              </label>
              <select
                value={sourceForm.type}
                onChange={(e) => setSourceForm({ ...sourceForm, type: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="snowflake">Snowflake</option>
                <option value="google-analytics">Google Analytics</option>
                <option value="bigquery">BigQuery</option>
                <option value="postgres">PostgreSQL</option>
              </select>
            </div>

            {/* Conditional fields based on source type */}
            {sourceForm.type === 'snowflake' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Host
                  </label>
                  <input
                    type="text"
                    value={sourceForm.host}
                    onChange={(e) => setSourceForm({ ...sourceForm, host: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder="acme.snowflakecomputing.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Database
                  </label>
                  <input
                    type="text"
                    value={sourceForm.database}
                    onChange={(e) => setSourceForm({ ...sourceForm, database: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder="PROD_DB"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Warehouse
                  </label>
                  <input
                    type="text"
                    value={sourceForm.warehouse}
                    onChange={(e) => setSourceForm({ ...sourceForm, warehouse: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder="COMPUTE_WH"
                  />
                </div>
              </>
            )}

            {sourceForm.type === 'google-analytics' && (
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Property ID
                </label>
                <input
                  type="text"
                  value={sourceForm.propertyId}
                  onChange={(e) => setSourceForm({ ...sourceForm, propertyId: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  placeholder="GA-12345"
                />
              </div>
            )}

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Username
              </label>
              <input
                type="text"
                value={sourceForm.username}
                onChange={(e) => setSourceForm({ ...sourceForm, username: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="username"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Password
              </label>
              <input
                type="password"
                value={sourceForm.password}
                onChange={(e) => setSourceForm({ ...sourceForm, password: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="••••••••"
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
              {editingSource ? 'Update Source' : 'Add Source'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SourceModal;
