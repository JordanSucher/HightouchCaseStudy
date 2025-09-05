// DestinationModal.js
import React from 'react';

const DestinationModal = ({ 
  showModal, 
  editingDestination, 
  destinationForm, 
  setDestinationForm, 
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
          {editingDestination ? 'Edit Destination' : 'Add New Destination'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Destination Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Destination Name
              </label>
              <input
                type="text"
                value={destinationForm.name}
                onChange={(e) => setDestinationForm({ ...destinationForm, name: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="e.g., Salesforce Marketing Cloud"
                required
              />
            </div>

            {/* Destination Type */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Destination Type
              </label>
              <select
                value={destinationForm.type}
                onChange={(e) => setDestinationForm({ ...destinationForm, type: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="salesforce">Salesforce</option>
                <option value="google-ads">Google Ads</option>
                <option value="facebook">Facebook Ads</option>
                <option value="dynamodb">DynamoDB</option>
                <option value="custom-api">Custom API</option>
                <option value="hubspot">HubSpot</option>
                <option value="klaviyo">Klaviyo</option>
              </select>
            </div>

            {/* Conditional fields based on destination type */}
            {destinationForm.type === 'salesforce' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Instance URL
                  </label>
                  <input
                    type="text"
                    value={destinationForm.instanceUrl}
                    onChange={(e) => setDestinationForm({ ...destinationForm, instanceUrl: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder="https://acme.my.salesforce.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    API Version
                  </label>
                  <input
                    type="text"
                    value={destinationForm.apiVersion}
                    onChange={(e) => setDestinationForm({ ...destinationForm, apiVersion: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder="v58.0"
                  />
                </div>
              </>
            )}

            {(destinationForm.type === 'google-ads' || destinationForm.type === 'facebook') && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Account ID
                  </label>
                  <input
                    type="text"
                    value={destinationForm.accountId}
                    onChange={(e) => setDestinationForm({ ...destinationForm, accountId: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder={destinationForm.type === 'google-ads' ? '123-456-7890' : '1234567890123456'}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Region
                  </label>
                  <select
                    value={destinationForm.region}
                    onChange={(e) => setDestinationForm({ ...destinationForm, region: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  >
                    <option value="us">United States</option>
                    <option value="eu">European Union</option>
                    <option value="apac">Asia Pacific</option>
                  </select>
                </div>
              </>
            )}

            {destinationForm.type === 'dynamodb' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Table Name
                  </label>
                  <input
                    type="text"
                    value={destinationForm.tableName}
                    onChange={(e) => setDestinationForm({ ...destinationForm, tableName: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder="user-preferences"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    AWS Region
                  </label>
                  <select
                    value={destinationForm.awsRegion}
                    onChange={(e) => setDestinationForm({ ...destinationForm, awsRegion: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  >
                    <option value="us-east-1">US East (N. Virginia)</option>
                    <option value="us-west-2">US West (Oregon)</option>
                    <option value="eu-west-1">EU (Ireland)</option>
                    <option value="ap-southeast-1">Asia Pacific (Singapore)</option>
                  </select>
                </div>
              </>
            )}

            {destinationForm.type === 'custom-api' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Endpoint URL
                  </label>
                  <input
                    type="text"
                    value={destinationForm.endpointUrl}
                    onChange={(e) => setDestinationForm({ ...destinationForm, endpointUrl: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder="https://api.acme.com/personalization"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Authentication Method
                  </label>
                  <select
                    value={destinationForm.authMethod}
                    onChange={(e) => setDestinationForm({ ...destinationForm, authMethod: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  >
                    <option value="bearer">Bearer Token</option>
                    <option value="basic">Basic Auth</option>
                    <option value="oauth">OAuth 2.0</option>
                  </select>
                </div>
              </>
            )}

            {/* API Key / Access Token */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                {destinationForm.type === 'salesforce' ? 'Access Token' : 
                 destinationForm.type === 'custom-api' ? 'API Key' : 'Access Token'}
              </label>
              <input
                type="password"
                value={destinationForm.accessToken}
                onChange={(e) => setDestinationForm({ ...destinationForm, accessToken: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="••••••••••••••••"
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
              {editingDestination ? 'Update Destination' : 'Add Destination'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DestinationModal;
