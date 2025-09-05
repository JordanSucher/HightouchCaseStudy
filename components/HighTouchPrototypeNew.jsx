'use client';

import React, { useState, useEffect } from 'react';
import { Plus } from '@/lib/Icons';
import { initialOrganization } from '@/lib/mockData';
import Header from './Header';
import WorkspaceSelector from './WorkspaceSelector';
import Sidebar from './SidebarNew';
import ContentTabs from './ContentTabsNew';
import SourceModal from './SourceModal';
import DestinationModal from './DestinationModal';
import SyncModal from './SyncModal';
import ModelModal from './ModelModal';
import UserModal from './UserModal';
import GovernanceModal from './GovernanceModal';
import UserGroupModal from './UserGroupModal';

const HighTouchPrototypeNew = () => {
  const [activeTab, setActiveTab] = useState('sources');
  const [selectedWorkspace, setSelectedWorkspace] = useState('marketing-us');
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);
  const [showSourceModal, setShowSourceModal] = useState(false);
  const [showDestinationModal, setShowDestinationModal] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [showModelModal, setShowModelModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showGovernanceModal, setShowGovernanceModal] = useState(false);
  const [showUserGroupModal, setShowUserGroupModal] = useState(false);
  const [editingSource, setEditingSource] = useState(null);
  const [editingDestination, setEditingDestination] = useState(null);
  const [editingSync, setEditingSync] = useState(null);
  const [editingModel, setEditingModel] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [governanceUser, setGovernanceUser] = useState(null);
  const [editingUserGroup, setEditingUserGroup] = useState(null);
  const [groupGovernanceUser, setGroupGovernanceUser] = useState(null);
  const [sourceForm, setSourceForm] = useState({
    name: '',
    type: 'snowflake',
    host: '',
    database: '',
    username: '',
    password: '',
    warehouse: '',
    propertyId: ''
  });
  const [destinationForm, setDestinationForm] = useState({
    name: '',
    type: 'salesforce',
    instanceUrl: '',
    apiVersion: '',
    accountId: '',
    region: 'us',
    tableName: '',
    awsRegion: 'us-east-1',
    endpointUrl: '',
    authMethod: 'bearer',
    accessToken: ''
  });
  const [syncForm, setSyncForm] = useState({
    name: '',
    modelId: '',
    destinationId: '',
    mode: 'upsert',
    primaryKey: '',
    schedule: 'manual'
  });
  const [modelForm, setModelForm] = useState({
    name: '',
    sourceId: '',
    type: 'sql',
    query: '',
    tableName: '',
    primaryKey: '',
    description: ''
  });
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    role: 'viewer',
    groups: []
  });
  const [userGroupForm, setUserGroupForm] = useState({
    name: '',
    description: '',
    members: [],
    resourceAccess: {
      sources: [],
      destinations: [],
      models: [],
      syncs: []
    },
    sourceRules: [],
    destinationRules: []
  });
  const [organization, setOrganization] = useState(initialOrganization);

  const currentWorkspace = organization.workspaces[selectedWorkspace];

  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        if (showSourceModal) {
          setShowSourceModal(false);
        } else if (showDestinationModal) {
          setShowDestinationModal(false);
        } else if (showSyncModal) {
          setShowSyncModal(false);
        } else if (showModelModal) {
          setShowModelModal(false);
        } else if (showUserModal) {
          setShowUserModal(false);
        } else if (showGovernanceModal) {
          setShowGovernanceModal(false);
        } else if (showUserGroupModal) {
          setShowUserGroupModal(false);
        }
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [showSourceModal, showDestinationModal, showSyncModal, showModelModal, showUserModal, showGovernanceModal, showUserGroupModal]);

  const handleWorkspaceChange = (workspaceKey) => {
    setSelectedWorkspace(workspaceKey);
    setSelectedFolder('all');
  };

  const handleAddSource = () => {
    setEditingSource(null);
    setSourceForm({
      name: '',
      type: 'snowflake',
      host: '',
      database: '',
      username: '',
      password: '',
      warehouse: '',
      propertyId: ''
    });
    setShowSourceModal(true);
  };

  const handleEditSource = (source) => {
    setEditingSource(source);
    setSourceForm({
      name: source.name,
      type: source.type.toLowerCase().replace(' ', '-'),
      host: source.host || '',
      database: source.database || '',
      username: '',
      password: '',
      warehouse: source.warehouse || '',
      propertyId: source.propertyId || ''
    });
    setShowSourceModal(true);
  };

  const handleSaveSource = () => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      
      if (editingSource) {
        const sourceIndex = workspace.sources.findIndex(s => s.id === editingSource.id);
        workspace.sources[sourceIndex] = {
          ...editingSource,
          name: sourceForm.name,
          type: sourceForm.type === 'snowflake' ? 'Snowflake' : 
                sourceForm.type === 'google-analytics' ? 'Google Analytics' : 
                sourceForm.type === 'bigquery' ? 'BigQuery' : 'PostgreSQL',
          host: sourceForm.host,
          database: sourceForm.database,
          warehouse: sourceForm.warehouse,
          propertyId: sourceForm.propertyId,
          status: 'connected'
        };
      } else {
        const newSource = {
          id: Date.now(),
          name: sourceForm.name,
          type: sourceForm.type === 'snowflake' ? 'Snowflake' : 
                sourceForm.type === 'google-analytics' ? 'Google Analytics' : 
                sourceForm.type === 'bigquery' ? 'BigQuery' : 'PostgreSQL',
          host: sourceForm.host,
          database: sourceForm.database,
          warehouse: sourceForm.warehouse,
          propertyId: sourceForm.propertyId,
          status: 'connected'
        };
        workspace.sources.push(newSource);
      }
      
      return newOrg;
    });
    
    setShowSourceModal(false);
  };

  const handleDeleteSource = (sourceId) => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      workspace.sources = workspace.sources.filter(s => s.id !== sourceId);
      return newOrg;
    });
  };

  const handleAddDestination = () => {
    console.log('handleAddDestination called');
    setEditingDestination(null);
    setDestinationForm({
      name: '',
      type: 'salesforce',
      instanceUrl: '',
      apiVersion: '',
      accountId: '',
      region: 'us',
      tableName: '',
      awsRegion: 'us-east-1',
      endpointUrl: '',
      authMethod: 'bearer',
      accessToken: ''
    });
    setShowDestinationModal(true);
  };

  const handleEditDestination = (destination) => {
    console.log('handleEditDestination called with:', destination);
    setEditingDestination(destination);
    setDestinationForm({
      name: destination.name,
      type: destination.type.toLowerCase().replace(' ', '-'),
      instanceUrl: destination.instanceUrl || '',
      apiVersion: destination.apiVersion || '',
      accountId: destination.accountId || '',
      region: destination.region || 'us',
      tableName: destination.tableName || '',
      awsRegion: destination.awsRegion || 'us-east-1',
      endpointUrl: destination.endpointUrl || '',
      authMethod: destination.authMethod || 'bearer',
      accessToken: ''
    });
    setShowDestinationModal(true);
  };

  const handleSaveDestination = () => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      
      if (editingDestination) {
        const destinationIndex = workspace.destinations.findIndex(d => d.id === editingDestination.id);
        workspace.destinations[destinationIndex] = {
          ...editingDestination,
          name: destinationForm.name,
          type: destinationForm.type === 'salesforce' ? 'Salesforce' : 
                destinationForm.type === 'google-ads' ? 'Google Ads' : 
                destinationForm.type === 'facebook' ? 'Facebook' :
                destinationForm.type === 'dynamodb' ? 'DynamoDB' :
                destinationForm.type === 'custom-api' ? 'Custom API' :
                destinationForm.type === 'hubspot' ? 'HubSpot' : 'Klaviyo',
          instanceUrl: destinationForm.instanceUrl,
          apiVersion: destinationForm.apiVersion,
          accountId: destinationForm.accountId,
          region: destinationForm.region,
          tableName: destinationForm.tableName,
          awsRegion: destinationForm.awsRegion,
          endpointUrl: destinationForm.endpointUrl,
          authMethod: destinationForm.authMethod,
          status: 'connected'
        };
      } else {
        const newDestination = {
          id: Date.now(),
          name: destinationForm.name,
          type: destinationForm.type === 'salesforce' ? 'Salesforce' : 
                destinationForm.type === 'google-ads' ? 'Google Ads' : 
                destinationForm.type === 'facebook' ? 'Facebook' :
                destinationForm.type === 'dynamodb' ? 'DynamoDB' :
                destinationForm.type === 'custom-api' ? 'Custom API' :
                destinationForm.type === 'hubspot' ? 'HubSpot' : 'Klaviyo',
          instanceUrl: destinationForm.instanceUrl,
          apiVersion: destinationForm.apiVersion,
          accountId: destinationForm.accountId,
          region: destinationForm.region,
          tableName: destinationForm.tableName,
          awsRegion: destinationForm.awsRegion,
          endpointUrl: destinationForm.endpointUrl,
          authMethod: destinationForm.authMethod,
          status: 'connected'
        };
        workspace.destinations.push(newDestination);
      }
      
      return newOrg;
    });
    
    setShowDestinationModal(false);
  };

  const handleDeleteDestination = (destinationId) => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      workspace.destinations = workspace.destinations.filter(d => d.id !== destinationId);
      return newOrg;
    });
  };

  const handleAddSync = () => {
    setEditingSync(null);
    setSyncForm({
      name: '',
      modelId: '',
      destinationId: '',
      mode: 'upsert',
      primaryKey: '',
      schedule: 'manual'
    });
    setShowSyncModal(true);
  };

  const handleEditSync = (sync) => {
    setEditingSync(sync);
    setSyncForm({
      name: sync.name,
      modelId: sync.modelId,
      destinationId: sync.destinationId,
      mode: sync.mode || 'upsert',
      primaryKey: sync.primaryKey || '',
      schedule: sync.schedule || 'manual'
    });
    setShowSyncModal(true);
  };

  const handleSaveSync = () => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      
      if (editingSync) {
        const syncIndex = workspace.syncs.findIndex(s => s.id === editingSync.id);
        workspace.syncs[syncIndex] = {
          ...editingSync,
          name: syncForm.name,
          modelId: syncForm.modelId,
          destinationId: syncForm.destinationId,
          mode: syncForm.mode,
          primaryKey: syncForm.primaryKey,
          schedule: syncForm.schedule,
          status: 'active'
        };
      } else {
        const newSync = {
          id: Date.now(),
          name: syncForm.name,
          modelId: syncForm.modelId,
          destinationId: syncForm.destinationId,
          mode: syncForm.mode,
          primaryKey: syncForm.primaryKey,
          schedule: syncForm.schedule,
          status: 'active'
        };
        workspace.syncs.push(newSync);
      }
      
      return newOrg;
    });
    
    setShowSyncModal(false);
  };

  const handleDeleteSync = (syncId) => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      workspace.syncs = workspace.syncs.filter(s => s.id !== syncId);
      return newOrg;
    });
  };

  const handleAddModel = () => {
    setEditingModel(null);
    setModelForm({
      name: '',
      sourceId: '',
      type: 'sql',
      query: '',
      tableName: '',
      primaryKey: '',
      description: ''
    });
    setShowModelModal(true);
  };

  const handleEditModel = (model) => {
    setEditingModel(model);
    setModelForm({
      name: model.name,
      sourceId: model.sourceId,
      type: model.type || 'sql',
      query: model.query || '',
      tableName: model.tableName || '',
      primaryKey: model.primaryKey || '',
      description: model.description || ''
    });
    setShowModelModal(true);
  };

  const handleSaveModel = () => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      
      if (editingModel) {
        const modelIndex = workspace.models.findIndex(m => m.id === editingModel.id);
        workspace.models[modelIndex] = {
          ...editingModel,
          name: modelForm.name,
          sourceId: modelForm.sourceId,
          type: modelForm.type,
          query: modelForm.query,
          tableName: modelForm.tableName,
          primaryKey: modelForm.primaryKey,
          description: modelForm.description,
          status: 'ready'
        };
      } else {
        const newModel = {
          id: Date.now(),
          name: modelForm.name,
          sourceId: modelForm.sourceId,
          type: modelForm.type,
          query: modelForm.query,
          tableName: modelForm.tableName,
          primaryKey: modelForm.primaryKey,
          description: modelForm.description,
          status: 'ready'
        };
        workspace.models.push(newModel);
      }
      
      return newOrg;
    });
    
    setShowModelModal(false);
  };

  const handleDeleteModel = (modelId) => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      workspace.models = workspace.models.filter(m => m.id !== modelId);
      return newOrg;
    });
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setUserForm({
      name: '',
      email: '',
      groups: []
    });
    setShowUserModal(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setUserForm({
      name: user.name,
      email: user.email,
      groups: user.groups || []
    });
    setShowUserModal(true);
  };

  const handleSaveUser = () => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      
      if (!workspace.users) {
        workspace.users = [];
      }
      
      let userId;
      if (editingUser) {
        userId = editingUser.id;
        const userIndex = workspace.users.findIndex(u => u.id === editingUser.id);
        workspace.users[userIndex] = {
          ...editingUser,
          name: userForm.name,
          email: userForm.email,
          groups: userForm.groups,
          status: 'active'
        };
      } else {
        userId = Date.now();
        const newUser = {
          id: userId,
          name: userForm.name,
          email: userForm.email,
          groups: userForm.groups,
          status: 'pending'
        };
        workspace.users.push(newUser);
      }
      
      // Update user group memberships (single group assignment)
      if (workspace.userGroups) {
        const selectedGroupId = userForm.groups?.[0];
        
        workspace.userGroups.forEach(group => {
          const currentMembers = group.members || [];
          const shouldBeMember = group.id === selectedGroupId;
          const isMember = currentMembers.includes(userId);
          
          if (shouldBeMember && !isMember) {
            // Add user to the selected group
            group.members = [...currentMembers, userId];
          } else if (!shouldBeMember && isMember) {
            // Remove user from groups they shouldn't be in
            group.members = currentMembers.filter(id => id !== userId);
          }
        });
      }
      
      return newOrg;
    });
    
    setShowUserModal(false);
  };

  const handleDeleteUser = (userId) => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      
      // Remove user from users list
      workspace.users = workspace.users.filter(u => u.id !== userId);
      
      // Remove user from all user groups
      if (workspace.userGroups) {
        workspace.userGroups.forEach(group => {
          if (group.members) {
            group.members = group.members.filter(id => id !== userId);
          }
        });
      }
      
      return newOrg;
    });
  };

  const handleManageGovernance = (user) => {
    setGovernanceUser(user);
    setShowGovernanceModal(true);
  };

  const handleSaveGovernance = (governanceRules) => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      
      const userIndex = workspace.users.findIndex(u => u.id === governanceUser.id);
      if (userIndex !== -1) {
        workspace.users[userIndex] = {
          ...workspace.users[userIndex],
          governanceRules: governanceRules
        };
      }
      
      return newOrg;
    });
    
    setShowGovernanceModal(false);
    setGovernanceUser(null);
  };

  const handleAddUserGroup = () => {
    setEditingUserGroup(null);
    setUserGroupForm({
      name: '',
      description: '',
      members: [],
      resourceAccess: {
        sources: [],
        destinations: [],
        models: [],
        syncs: []
      },
      sourceRules: [],
      destinationRules: []
    });
    setShowUserGroupModal(true);
  };

  const handleEditUserGroup = (group) => {
    setEditingUserGroup(group);
    setUserGroupForm({
      name: group.name,
      description: group.description,
      members: group.members || [],
      resourceAccess: group.resourceAccess || {
        sources: [],
        destinations: [],
        models: [],
        syncs: []
      },
      sourceRules: group.sourceRules || [],
      destinationRules: group.destinationRules || []
    });
    setShowUserGroupModal(true);
  };

  const handleSaveUserGroup = () => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      
      if (!workspace.userGroups) {
        workspace.userGroups = [];
      }
      
      if (editingUserGroup) {
        const groupIndex = workspace.userGroups.findIndex(g => g.id === editingUserGroup.id);
        workspace.userGroups[groupIndex] = {
          ...editingUserGroup,
          ...userGroupForm
        };
      } else {
        const newGroup = {
          id: Date.now(),
          ...userGroupForm
        };
        workspace.userGroups.push(newGroup);
      }
      
      return newOrg;
    });
    
    setShowUserGroupModal(false);
  };

  const handleDeleteUserGroup = (groupId) => {
    setOrganization(prev => {
      const newOrg = { ...prev };
      const workspace = newOrg.workspaces[selectedWorkspace];
      if (workspace.userGroups) {
        workspace.userGroups = workspace.userGroups.filter(g => g.id !== groupId);
      }
      return newOrg;
    });
  };

  const handleManageGroupGovernance = (group) => {
    setGroupGovernanceUser(group);
    setShowGovernanceModal(true);
  };


  return (
    <div className="min-h-screen bg-gray-50">
      <Header organizationName={organization.name} />
      
      <WorkspaceSelector 
        currentWorkspace={currentWorkspace}
        workspaces={organization.workspaces}
        showDropdown={showWorkspaceDropdown}
        setShowDropdown={setShowWorkspaceDropdown}
        onWorkspaceChange={handleWorkspaceChange}
      />

      <div className="flex">
        <Sidebar 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentWorkspace={currentWorkspace}
          selectedFolder={selectedFolder}
          setSelectedFolder={setSelectedFolder}
        />

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 capitalize">{activeTab}</h2>
            <button 
              onClick={
                activeTab === 'sources' ? handleAddSource :
                activeTab === 'destinations' ? handleAddDestination :
                activeTab === 'models' ? handleAddModel :
                activeTab === 'syncs' ? handleAddSync :
                activeTab === 'users' ? handleAddUser :
                activeTab === 'user-groups' ? handleAddUserGroup :
                () => {}
              }
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>New {activeTab.slice(0, -1)}</span>
            </button>
          </div>

          <ContentTabs 
            activeTab={activeTab}
            currentWorkspace={currentWorkspace}
            selectedFolder={selectedFolder}
            onEditSource={handleEditSource}
            onDeleteSource={handleDeleteSource}
            onEditDestination={handleEditDestination}
            onDeleteDestination={handleDeleteDestination}
            onEditModel={handleEditModel}
            onDeleteModel={handleDeleteModel}
            onEditSync={handleEditSync}
            onDeleteSync={handleDeleteSync}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            onManageGovernance={handleManageGovernance}
            onEditUserGroup={handleEditUserGroup}
            onDeleteUserGroup={handleDeleteUserGroup}
            onManageGroupGovernance={handleManageGroupGovernance}
          />
        </div>
      </div>

      <SourceModal 
        showModal={showSourceModal}
        editingSource={editingSource}
        sourceForm={sourceForm}
        setSourceForm={setSourceForm}
        onSave={handleSaveSource}
        onClose={() => setShowSourceModal(false)}
      />

      <DestinationModal 
        showModal={showDestinationModal}
        editingDestination={editingDestination}
        destinationForm={destinationForm}
        setDestinationForm={setDestinationForm}
        onSave={handleSaveDestination}
        onClose={() => setShowDestinationModal(false)}
      />

      <SyncModal 
        showModal={showSyncModal}
        editingSync={editingSync}
        syncForm={syncForm}
        setSyncForm={setSyncForm}
        onSave={handleSaveSync}
        onClose={() => setShowSyncModal(false)}
        currentWorkspace={currentWorkspace}
      />

      <ModelModal 
        showModal={showModelModal}
        editingModel={editingModel}
        modelForm={modelForm}
        setModelForm={setModelForm}
        onSave={handleSaveModel}
        onClose={() => setShowModelModal(false)}
        currentWorkspace={currentWorkspace}
      />

      <UserModal 
        showModal={showUserModal}
        editingUser={editingUser}
        userForm={userForm}
        setUserForm={setUserForm}
        onSave={handleSaveUser}
        onClose={() => setShowUserModal(false)}
        currentWorkspace={currentWorkspace}
      />

      <GovernanceModal 
        showModal={showGovernanceModal}
        user={governanceUser || groupGovernanceUser}
        onSave={handleSaveGovernance}
        onClose={() => {
          setShowGovernanceModal(false);
          setGovernanceUser(null);
          setGroupGovernanceUser(null);
        }}
        currentWorkspace={currentWorkspace}
      />

      <UserGroupModal 
        showModal={showUserGroupModal}
        editingUserGroup={editingUserGroup}
        userGroupForm={userGroupForm}
        setUserGroupForm={setUserGroupForm}
        onSave={handleSaveUserGroup}
        onClose={() => setShowUserGroupModal(false)}
        currentWorkspace={currentWorkspace}
      />
    </div>
  );
};

export default HighTouchPrototypeNew;
