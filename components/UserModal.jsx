import React from 'react';

const UserModal = ({ 
  showModal, 
  editingUser, 
  userForm, 
  setUserForm, 
  onSave, 
  onClose,
  currentWorkspace
}) => {
  if (!showModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate that a user group is selected
    if (!userForm.groups?.[0]) {
      alert('Please select a user group before saving.');
      return;
    }
    
    onSave();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {editingUser ? 'Edit User' : 'Invite New User'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={userForm.name}
                onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="John Doe"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={userForm.email}
                onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="john@company.com"
                required
              />
            </div>

            {/* User Group Assignment */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                User Group <span className="text-red-500">*</span>
              </label>
              <p className="text-xs text-gray-600 mb-3">
                Assign this user to a group that defines their permissions and access levels. Each user must belong to exactly one group.
              </p>
              
              {currentWorkspace?.userGroups?.length > 0 ? (
                <div className="space-y-2">
                  {currentWorkspace.userGroups.map(group => (
                    <div 
                      key={group.id} 
                      className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                        userForm.groups?.[0] === group.id 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                      onClick={() => setUserForm({ ...userForm, groups: [group.id] })}
                    >
                      <div className="flex items-start">
                        <input
                          type="radio"
                          name="userGroup"
                          checked={userForm.groups?.[0] === group.id}
                          onChange={() => setUserForm({ ...userForm, groups: [group.id] })}
                          className="mt-1 mr-3 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-900">{group.name}</span>
                            <span className="text-xs text-gray-500">
                              {group.members?.length || 0} members
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mt-1">{group.description}</p>
                          
                          {/* Show group permissions preview */}
                          <div className="mt-2 flex flex-wrap gap-1">
                            {group.resourceAccess && Object.entries(group.resourceAccess).map(([resourceType, resources]) => 
                              resources?.length > 0 && (
                                <span key={resourceType} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                  {resources.length} {resourceType}
                                </span>
                              )
                            )}
                            {(group.sourceRules?.length > 0 || group.destinationRules?.length > 0) && (
                              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                                {(group.sourceRules?.length || 0) + (group.destinationRules?.length || 0)} rules
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {!userForm.groups?.[0] && (
                    <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded">
                      <p className="text-xs text-red-700">
                        <strong>Required:</strong> Please select a user group to define this user's permissions.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="border border-gray-200 rounded-md p-4 bg-gray-50 text-center">
                  <p className="text-sm text-gray-500 mb-2">No user groups available</p>
                  <p className="text-xs text-gray-400">Create user groups first to enable user management</p>
                </div>
              )}
            </div>

            {/* Group Permissions Summary */}
            {userForm.groups?.[0] && (
              <div className="bg-gray-50 rounded-md p-3">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Selected Group Permissions:</h4>
                {(() => {
                  const selectedGroup = currentWorkspace?.userGroups?.find(g => g.id === userForm.groups[0]);
                  if (!selectedGroup) return null;
                  
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <span className="text-sm font-medium text-gray-900 mr-2">{selectedGroup.name}</span>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {selectedGroup.members?.length || 0} members
                        </span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded ml-1">
                          {selectedGroup.baseRole || 'viewer'}
                        </span>
                      </div>
                      
                      {/* Resource Access */}
                      {selectedGroup.resourceAccess && (
                        <div>
                          <p className="text-xs font-medium text-gray-700 mb-1">Resource Access:</p>
                          <div className="flex flex-wrap gap-1">
                            {Object.entries(selectedGroup.resourceAccess).map(([type, resources]) => 
                              resources?.length > 0 && (
                                <span key={type} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                                  {resources.length} {type}
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      )}
                      
                      {/* Governance Rules */}
                      {(selectedGroup.sourceRules?.length > 0 || selectedGroup.destinationRules?.length > 0) && (
                        <div>
                          <p className="text-xs font-medium text-gray-700 mb-1">Governance Rules:</p>
                          <div className="space-y-1">
                            {selectedGroup.sourceRules?.length > 0 && (
                              <p className="text-xs text-gray-600">• {selectedGroup.sourceRules.length} source rule{selectedGroup.sourceRules.length !== 1 ? 's' : ''}</p>
                            )}
                            {selectedGroup.destinationRules?.length > 0 && (
                              <p className="text-xs text-gray-600">• {selectedGroup.destinationRules.length} destination rule{selectedGroup.destinationRules.length !== 1 ? 's' : ''}</p>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <p className="text-xs text-gray-600">
                          <strong>Note:</strong> All permissions are inherited from the selected user group
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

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
              {editingUser ? 'Update User' : 'Send Invite'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;