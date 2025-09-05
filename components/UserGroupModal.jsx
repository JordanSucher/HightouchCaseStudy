import React, { useState } from 'react';

const UserGroupModal = ({ 
  showModal, 
  editingUserGroup, 
  userGroupForm, 
  setUserGroupForm, 
  onSave, 
  onClose,
  currentWorkspace
}) => {
  const [activeTab, setActiveTab] = useState('basic');

  if (!showModal) return null;
  if (!userGroupForm) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave();
  };

  const toggleResourceAccess = (resourceType, resourceId) => {
    const current = userGroupForm?.resourceAccess?.[resourceType] || [];
    const updated = current.includes(resourceId)
      ? current.filter(id => id !== resourceId)
      : [...current, resourceId];
    
    setUserGroupForm({
      ...userGroupForm,
      resourceAccess: {
        ...userGroupForm.resourceAccess,
        [resourceType]: updated
      }
    });
  };

  const renderResourceSection = (resourceType, resources, title) => (
    <div className="mb-6">
      <h4 className="text-sm font-medium text-gray-900 mb-3">{title}</h4>
      <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
        {resources?.map(resource => (
          <label key={resource.id} className="flex items-center">
            <input
              type="checkbox"
              checked={userGroupForm?.resourceAccess?.[resourceType]?.includes(resource.id) || false}
              onChange={() => toggleResourceAccess(resourceType, resource.id)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2"
            />
            <span className="text-sm text-gray-900 truncate">{resource.name}</span>
          </label>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-1">
        Select which {title.toLowerCase()} this group can access
      </p>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {editingUserGroup ? 'Edit User Group' : 'Create New User Group'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              <button
                type="button"
                onClick={() => setActiveTab('basic')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'basic'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Basic Info
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('resources')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'resources'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Resource Access
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('governance')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'governance'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Governance Rules
              </button>
            </nav>
          </div>

          {/* Basic Info Tab */}
          {activeTab === 'basic' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Group Name
                </label>
                <input
                  type="text"
                  value={userGroupForm?.name || ''}
                  onChange={(e) => setUserGroupForm({ ...userGroupForm, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  placeholder="e.g., Marketing Team, Data Analysts"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Description
                </label>
                <textarea
                  value={userGroupForm?.description || ''}
                  onChange={(e) => setUserGroupForm({ ...userGroupForm, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  rows={3}
                  placeholder="Describe the purpose and scope of this user group..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Base Permission Level
                </label>
                <select
                  value={userGroupForm?.baseRole || 'viewer'}
                  onChange={(e) => setUserGroupForm({ ...userGroupForm, baseRole: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                >
                  <option value="viewer">Viewer - Read-only access to assigned resources</option>
                  <option value="editor">Editor - Create and edit assigned resources</option>
                  <option value="admin">Admin - Full access including user management</option>
                </select>
                <p className="text-xs text-gray-600 mt-1">
                  This defines the base permission level for all group members on their assigned resources.
                </p>
              </div>
            </div>
          )}

          {/* Resource Access Tab */}
          {activeTab === 'resources' && (
            <div>
              <p className="text-sm text-gray-600 mb-6">
                Select which specific resources members of this group can access. 
                This works in addition to governance rules to provide granular control.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  {renderResourceSection('sources', currentWorkspace?.sources, 'Sources')}
                  {renderResourceSection('models', currentWorkspace?.models, 'Models')}
                </div>
                <div>
                  {renderResourceSection('destinations', currentWorkspace?.destinations, 'Destinations')}
                  {renderResourceSection('syncs', currentWorkspace?.syncs, 'Syncs')}
                </div>
              </div>
            </div>
          )}

          {/* Governance Rules Tab */}
          {activeTab === 'governance' && (
            <div>
              <p className="text-sm text-gray-600 mb-6">
                Set data governance rules that apply to all members of this group.
                Individual user rules will be combined with group rules.
              </p>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Governance Rules</h4>
                <p className="text-xs text-gray-600 mb-4">
                  Create specific rules that apply to individual sources or destinations. Each rule targets one resource and can include data filtering conditions.
                </p>
                
                {/* Source Rules */}
                <div className="mb-6">
                  <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Source Access Rules
                  </h5>
                  
                  {userGroupForm?.sourceRules?.map((rule, ruleIndex) => (
                    <div key={ruleIndex} className="bg-white border border-gray-200 rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-sm font-medium text-gray-900">Source Rule {ruleIndex + 1}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updatedRules = userGroupForm.sourceRules.filter((_, i) => i !== ruleIndex);
                            setUserGroupForm({ ...userGroupForm, sourceRules: updatedRules });
                          }}
                          className="text-red-600 hover:text-red-800 text-xs px-2 py-1 rounded hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </div>
                      
                      {/* Rule Description */}
                      <div className="mb-3">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Rule Description</label>
                        <input
                          type="text"
                          value={rule?.description || ''}
                          onChange={(e) => {
                            const updatedRules = [...userGroupForm.sourceRules];
                            updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], description: e.target.value };
                            setUserGroupForm({ ...userGroupForm, sourceRules: updatedRules });
                          }}
                          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="e.g., For Snowflake Production: only access US customer data"
                        />
                      </div>

                      {/* Target Source */}
                      <div className="mb-3">
                        <label className="block text-xs font-medium text-gray-700 mb-2">Target Source</label>
                        <select
                          value={rule?.allowedItems?.[0] || ''}
                          onChange={(e) => {
                            const updatedRules = [...userGroupForm.sourceRules];
                            updatedRules[ruleIndex] = {
                              ...updatedRules[ruleIndex],
                              allowedItems: e.target.value ? [parseInt(e.target.value)] : []
                            };
                            setUserGroupForm({ ...userGroupForm, sourceRules: updatedRules });
                          }}
                          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="">Select a source...</option>
                          {currentWorkspace?.sources?.map(source => (
                            <option key={source.id} value={source.id}>
                              {source.name} ({source.type})
                            </option>
                          ))}
                        </select>
                        <p className="text-xs text-gray-500 mt-1">This rule will apply only to the selected source</p>
                      </div>

                      {/* Data Conditions */}
                      <div className="mb-2">
                        <label className="block text-xs font-medium text-gray-700 mb-2">Data Filtering Conditions</label>
                        {rule?.conditions?.map((condition, condIndex) => (
                          <div key={condIndex} className="flex items-center gap-1 mb-2 p-2 bg-gray-50 rounded">
                            <input
                              type="text"
                              value={condition?.field || ''}
                              onChange={(e) => {
                                const updatedRules = [...userGroupForm.sourceRules];
                                const updatedConditions = [...(updatedRules[ruleIndex].conditions || [])];
                                updatedConditions[condIndex] = { ...updatedConditions[condIndex], field: e.target.value };
                                updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], conditions: updatedConditions };
                                setUserGroupForm({ ...userGroupForm, sourceRules: updatedRules });
                              }}
                              placeholder="field"
                              className="text-xs border border-gray-300 rounded px-1.5 py-1 flex-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                            <select
                              value={condition?.operator || 'equals'}
                              onChange={(e) => {
                                const updatedRules = [...userGroupForm.sourceRules];
                                const updatedConditions = [...(updatedRules[ruleIndex].conditions || [])];
                                updatedConditions[condIndex] = { ...updatedConditions[condIndex], operator: e.target.value };
                                updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], conditions: updatedConditions };
                                setUserGroupForm({ ...userGroupForm, sourceRules: updatedRules });
                              }}
                              className="text-xs border border-gray-300 rounded px-1 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            >
                              <option value="equals">=</option>
                              <option value="not_equals">≠</option>
                              <option value="contains">contains</option>
                              <option value="in">in</option>
                              <option value="greater_than">&gt;</option>
                              <option value="less_than">&lt;</option>
                            </select>
                            <input
                              type="text"
                              value={condition?.value || ''}
                              onChange={(e) => {
                                const updatedRules = [...userGroupForm.sourceRules];
                                const updatedConditions = [...(updatedRules[ruleIndex].conditions || [])];
                                updatedConditions[condIndex] = { ...updatedConditions[condIndex], value: e.target.value };
                                updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], conditions: updatedConditions };
                                setUserGroupForm({ ...userGroupForm, sourceRules: updatedRules });
                              }}
                              placeholder="value"
                              className="text-xs border border-gray-300 rounded px-1.5 py-1 flex-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updatedRules = [...userGroupForm.sourceRules];
                                const updatedConditions = (updatedRules[ruleIndex].conditions || []).filter((_, i) => i !== condIndex);
                                updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], conditions: updatedConditions };
                                setUserGroupForm({ ...userGroupForm, sourceRules: updatedRules });
                              }}
                              className="text-red-600 hover:text-red-800 text-xs px-1 hover:bg-red-50 rounded"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const updatedRules = [...userGroupForm.sourceRules];
                            const newCondition = { id: Date.now(), field: '', operator: 'equals', value: '' };
                            updatedRules[ruleIndex] = {
                              ...updatedRules[ruleIndex],
                              conditions: [...(updatedRules[ruleIndex].conditions || []), newCondition]
                            };
                            setUserGroupForm({ ...userGroupForm, sourceRules: updatedRules });
                          }}
                          className="text-blue-600 hover:text-blue-800 text-xs"
                        >
                          + Add Condition
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => {
                      const newRule = {
                        id: Date.now(),
                        description: '',
                        conditions: [],
                        allowedItems: []
                      };
                      setUserGroupForm({
                        ...userGroupForm,
                        sourceRules: [...(userGroupForm.sourceRules || []), newRule]
                      });
                    }}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium px-2 py-1 rounded hover:bg-blue-50"
                  >
                    + Add Source Rule
                  </button>
                </div>

                {/* Destination Rules */}
                <div className="mb-2">
                  <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    Destination Access Rules
                  </h5>
                  
                  {userGroupForm?.destinationRules?.map((rule, ruleIndex) => (
                    <div key={ruleIndex} className="bg-white border border-gray-200 rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-sm font-medium text-gray-900">Destination Rule {ruleIndex + 1}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updatedRules = userGroupForm.destinationRules.filter((_, i) => i !== ruleIndex);
                            setUserGroupForm({ ...userGroupForm, destinationRules: updatedRules });
                          }}
                          className="text-red-600 hover:text-red-800 text-xs px-2 py-1 rounded hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </div>
                      
                      {/* Rule Description */}
                      <div className="mb-3">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Rule Description</label>
                        <input
                          type="text"
                          value={rule?.description || ''}
                          onChange={(e) => {
                            const updatedRules = [...userGroupForm.destinationRules];
                            updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], description: e.target.value };
                            setUserGroupForm({ ...userGroupForm, destinationRules: updatedRules });
                          }}
                          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="e.g., For Salesforce: only send promotional campaign data"
                        />
                      </div>

                      {/* Target Destination */}
                      <div className="mb-3">
                        <label className="block text-xs font-medium text-gray-700 mb-2">Target Destination</label>
                        <select
                          value={rule?.allowedItems?.[0] || ''}
                          onChange={(e) => {
                            const updatedRules = [...userGroupForm.destinationRules];
                            updatedRules[ruleIndex] = {
                              ...updatedRules[ruleIndex],
                              allowedItems: e.target.value ? [parseInt(e.target.value)] : []
                            };
                            setUserGroupForm({ ...userGroupForm, destinationRules: updatedRules });
                          }}
                          className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="">Select a destination...</option>
                          {currentWorkspace?.destinations?.map(destination => (
                            <option key={destination.id} value={destination.id}>
                              {destination.name} ({destination.type})
                            </option>
                          ))}
                        </select>
                        <p className="text-xs text-gray-500 mt-1">This rule will apply only to the selected destination</p>
                      </div>

                      {/* Data Conditions */}
                      <div className="mb-2">
                        <label className="block text-xs font-medium text-gray-700 mb-2">Data Filtering Conditions</label>
                        {rule?.conditions?.map((condition, condIndex) => (
                          <div key={condIndex} className="flex items-center gap-1 mb-2 p-2 bg-gray-50 rounded">
                            <input
                              type="text"
                              value={condition?.field || ''}
                              onChange={(e) => {
                                const updatedRules = [...userGroupForm.destinationRules];
                                const updatedConditions = [...(updatedRules[ruleIndex].conditions || [])];
                                updatedConditions[condIndex] = { ...updatedConditions[condIndex], field: e.target.value };
                                updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], conditions: updatedConditions };
                                setUserGroupForm({ ...userGroupForm, destinationRules: updatedRules });
                              }}
                              placeholder="field"
                              className="text-xs border border-gray-300 rounded px-1.5 py-1 flex-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                            <select
                              value={condition?.operator || 'equals'}
                              onChange={(e) => {
                                const updatedRules = [...userGroupForm.destinationRules];
                                const updatedConditions = [...(updatedRules[ruleIndex].conditions || [])];
                                updatedConditions[condIndex] = { ...updatedConditions[condIndex], operator: e.target.value };
                                updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], conditions: updatedConditions };
                                setUserGroupForm({ ...userGroupForm, destinationRules: updatedRules });
                              }}
                              className="text-xs border border-gray-300 rounded px-1 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            >
                              <option value="equals">=</option>
                              <option value="not_equals">≠</option>
                              <option value="contains">contains</option>
                              <option value="in">in</option>
                              <option value="greater_than">&gt;</option>
                              <option value="less_than">&lt;</option>
                            </select>
                            <input
                              type="text"
                              value={condition?.value || ''}
                              onChange={(e) => {
                                const updatedRules = [...userGroupForm.destinationRules];
                                const updatedConditions = [...(updatedRules[ruleIndex].conditions || [])];
                                updatedConditions[condIndex] = { ...updatedConditions[condIndex], value: e.target.value };
                                updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], conditions: updatedConditions };
                                setUserGroupForm({ ...userGroupForm, destinationRules: updatedRules });
                              }}
                              placeholder="value"
                              className="text-xs border border-gray-300 rounded px-1.5 py-1 flex-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updatedRules = [...userGroupForm.destinationRules];
                                const updatedConditions = (updatedRules[ruleIndex].conditions || []).filter((_, i) => i !== condIndex);
                                updatedRules[ruleIndex] = { ...updatedRules[ruleIndex], conditions: updatedConditions };
                                setUserGroupForm({ ...userGroupForm, destinationRules: updatedRules });
                              }}
                              className="text-red-600 hover:text-red-800 text-xs px-1 hover:bg-red-50 rounded"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const updatedRules = [...userGroupForm.destinationRules];
                            const newCondition = { id: Date.now(), field: '', operator: 'equals', value: '' };
                            updatedRules[ruleIndex] = {
                              ...updatedRules[ruleIndex],
                              conditions: [...(updatedRules[ruleIndex].conditions || []), newCondition]
                            };
                            setUserGroupForm({ ...userGroupForm, destinationRules: updatedRules });
                          }}
                          className="text-blue-600 hover:text-blue-800 text-xs"
                        >
                          + Add Condition
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => {
                      const newRule = {
                        id: Date.now(),
                        description: '',
                        conditions: [],
                        allowedItems: []
                      };
                      setUserGroupForm({
                        ...userGroupForm,
                        destinationRules: [...(userGroupForm.destinationRules || []), newRule]
                      });
                    }}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium px-2 py-1 rounded hover:bg-blue-50"
                  >
                    + Add Destination Rule
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-blue-900 mb-2">💡 How Group Governance Works</h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Group rules apply to ALL members automatically</li>
                  <li>• Individual user rules are combined with group rules (most restrictive wins)</li>
                  <li>• Users inherit group resource access + any additional individual permissions</li>
                  <li>• Changes to group rules affect all current and future members</li>
                </ul>
              </div>
            </div>
          )}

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
              {editingUserGroup ? 'Update Group' : 'Create Group'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserGroupModal;