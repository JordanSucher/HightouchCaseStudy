// Sidebar.js
import React from 'react';
import { Database, GitBranch, Play, Target, Folder, Users, UserGroups } from '@/lib/Icons';

const Sidebar = ({ 
  activeTab, 
  setActiveTab, 
  currentWorkspace, 
  selectedFolder, 
  setSelectedFolder 
}) => {
  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="p-4">
        <div className="space-y-2">
          <button
            onClick={() => setActiveTab('sources')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
              activeTab === 'sources' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Database size={16} />
            <span>Sources</span>
          </button>
          <button
            onClick={() => setActiveTab('models')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
              activeTab === 'models' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <GitBranch size={16} />
            <span>Models</span>
          </button>
          <button
            onClick={() => setActiveTab('syncs')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
              activeTab === 'syncs' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Play size={16} />
            <span>Syncs</span>
          </button>
          <button
            onClick={() => setActiveTab('destinations')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
              activeTab === 'destinations' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Target size={16} />
            <span>Destinations</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
              activeTab === 'users' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Users size={16} />
            <span>Users</span>
          </button>
          <button
            onClick={() => setActiveTab('user-groups')}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium ${
              activeTab === 'user-groups' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <UserGroups size={16} />
            <span>User Groups</span>
          </button>
        </div>

        {/* Folders Section */}
        {(activeTab === 'models' || activeTab === 'syncs') && (
          <div className="mt-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Folders
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedFolder('all')}
                className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm ${
                  selectedFolder === 'all' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>All {activeTab}</span>
              </button>
              {currentWorkspace.folders.map(folder => (
                <button
                  key={folder.id}
                  onClick={() => setSelectedFolder(folder.id.toString())}
                  className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm ${
                    selectedFolder === folder.id.toString() ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Folder size={14} />
                  <span>{folder.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Sidebar;
