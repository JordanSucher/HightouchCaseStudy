// ContentTabs.js
import React from 'react';
import { MoreHorizontal } from '@/lib/Icons';


const getStatusColor = (status) => {
  switch (status) {
    case 'running': return 'text-blue-600 bg-blue-100';
    case 'success': return 'text-green-600 bg-green-100';
    case 'error': return 'text-red-600 bg-red-100';
    case 'connected': return 'text-green-600 bg-green-100';
    default: return 'text-gray-600 bg-gray-100';
  }
};

const ContentTabs = (props) => {
  const { 
    activeTab, 
    currentWorkspace, 
    selectedFolder, 
    onEditSource, 
    onDeleteSource,
    onEditDestination,
    onDeleteDestination,
    onEditModel,
    onDeleteModel,
    onEditSync,
    onDeleteSync,
    onEditUser,
    onDeleteUser,
    onManageGovernance,
    onEditUserGroup,
    onDeleteUserGroup,
    onManageGroupGovernance
  } = props;

  // Debug log to see what functions are being passed
  console.log('ContentTabs props:', {
    onEditSource: typeof onEditSource,
    onDeleteSource: typeof onDeleteSource,
    onEditDestination: typeof onEditDestination,
    onDeleteDestination: typeof onDeleteDestination
  });

  const filteredItems = (items) => {
    if (selectedFolder === 'all') return items;
    return items.filter(item => item.folder === parseInt(selectedFolder));
  };

  return (
    <>
      {/* Sources Tab */}
      {activeTab === 'sources' && (
        <div className="space-y-4">
          {currentWorkspace.sources.map(source => (
            <div key={source.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{source.name}</h3>
                  <p className="text-sm text-gray-500">{source.type}</p>
                  {source.host && <p className="text-xs text-gray-400">Host: {source.host}</p>}
                  {source.database && <p className="text-xs text-gray-400">Database: {source.database}</p>}
                  {source.propertyId && <p className="text-xs text-gray-400">Property ID: {source.propertyId}</p>}
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(source.status)}`}>
                    {source.status}
                  </span>
                  <button 
                    onClick={() => onEditSource(source)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onDeleteSource(source.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Models Tab */}
      {activeTab === 'models' && (
        <div className="space-y-4">
          {filteredItems(currentWorkspace.models).map(model => (
            <div key={model.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{model.name}</h3>
                  <p className="text-sm text-gray-500">Source: {model.source}</p>
                  <p className="text-xs text-gray-400">Last run: {model.lastRun}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(model.status)}`}>
                    {model.status}
                  </span>
                  <button 
                    onClick={() => onEditModel(model)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onDeleteModel(model.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Syncs Tab */}
      {activeTab === 'syncs' && (
        <div className="space-y-4">
          {filteredItems(currentWorkspace.syncs).map(sync => {
            const model = currentWorkspace.models.find(m => m.id === sync.model);
            const destination = currentWorkspace.destinations.find(d => d.id === sync.destination);
            return (
              <div key={sync.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">{sync.name}</h3>
                    <p className="text-sm text-gray-500">
                      {model?.name} → {destination?.name}
                    </p>
                    <p className="text-xs text-gray-400">Last run: {sync.lastRun}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(sync.status)}`}>
                      {sync.status}
                    </span>
                    <button 
                      onClick={() => onEditSync(sync)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => onDeleteSync(sync.id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          {currentWorkspace?.users?.map(user => (
            <div key={user.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                    {user.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-500">{user.email}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                        user.role === 'admin' ? 'text-red-600 bg-red-100' :
                        user.role === 'editor' ? 'text-blue-600 bg-blue-100' :
                        'text-green-600 bg-green-100'
                      }`}>
                        {user.role}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                    {user.status}
                  </span>
                  <button 
                    onClick={() => onManageGovernance(user)}
                    className="text-purple-600 hover:text-purple-800 text-sm font-medium"
                  >
                    Rules
                  </button>
                  <button 
                    onClick={() => onEditUser(user)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onDeleteUser(user.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )) || (
            <div className="text-center py-8 text-gray-500">
              No users found. Invite your first team member!
            </div>
          )}
        </div>
      )}

      {/* Destinations Tab */}
      {activeTab === 'destinations' && (
        <div className="space-y-4">
          {currentWorkspace.destinations.map(destination => (
            <div key={destination.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{destination.name}</h3>
                  <p className="text-sm text-gray-500">{destination.type}</p>
                  {destination.instanceUrl && <p className="text-xs text-gray-400">Instance: {destination.instanceUrl}</p>}
                  {destination.accountId && <p className="text-xs text-gray-400">Account ID: {destination.accountId}</p>}
                  {destination.tableName && <p className="text-xs text-gray-400">Table: {destination.tableName}</p>}
                  {destination.endpointUrl && <p className="text-xs text-gray-400">Endpoint: {destination.endpointUrl}</p>}
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(destination.status)}`}>
                    {destination.status}
                  </span>
                  <button 
                    onClick={() => {
                      console.log('Edit destination clicked', destination);
                      onEditDestination(destination);
                    }}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => {
                      console.log('Delete destination clicked', destination.id);
                      onDeleteDestination(destination.id);
                    }}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* User Groups Tab */}
      {activeTab === 'user-groups' && (
        <div className="space-y-4">
          {currentWorkspace?.userGroups?.map(group => (
            <div key={group.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{group.name}</h3>
                  <p className="text-sm text-gray-500">{group.description}</p>
                  <div className="mt-2 space-y-1">
                    <p className="text-xs text-gray-400">
                      Members: {group.members?.length || 0} users
                    </p>
                    {group.resourceAccess && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {Object.entries(group.resourceAccess).map(([resourceType, resources]) => 
                          resources?.length > 0 && (
                            <span key={resourceType} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              {resources.length} {resourceType}
                            </span>
                          )
                        )}
                      </div>
                    )}
                    {(group.sourceRules?.length > 0 || group.destinationRules?.length > 0) && (
                      <p className="text-xs text-purple-600">
                        Governance rules: {(group.sourceRules?.length || 0) + (group.destinationRules?.length || 0)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => onManageGroupGovernance(group)}
                    className="text-purple-600 hover:text-purple-800 text-sm font-medium"
                  >
                    Rules
                  </button>
                  <button 
                    onClick={() => onEditUserGroup(group)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onDeleteUserGroup(group.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )) || (
            <div className="text-center py-8 text-gray-500">
              No user groups found. Create your first group!
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ContentTabs;

