// WorkspaceSelector.js
import React from 'react';
import { ChevronDown } from '@/lib/Icons';

const WorkspaceSelector = ({ 
  currentWorkspace, 
  workspaces, 
  showDropdown, 
  setShowDropdown, 
  onWorkspaceChange 
}) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900"
        >
          <span>Workspace: {currentWorkspace.name}</span>
          <ChevronDown size={16} />
        </button>
        {showDropdown && (
          <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-md shadow-lg z-10">
            {Object.entries(workspaces).map(([key, workspace]) => (
              <button
                key={key}
                onClick={() => {
                  onWorkspaceChange(key);
                  setShowDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {workspace.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkspaceSelector;
