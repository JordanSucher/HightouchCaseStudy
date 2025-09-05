// Header.js
import React from 'react';
import { Settings, Users } from '@/lib/Icons';

const Header = ({ organizationName }) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-900">Hightouch</h1>
          <div className="text-sm text-gray-500">
            {organizationName}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <Settings size={20} />
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <Users size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
