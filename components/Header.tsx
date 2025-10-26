
import React from 'react';
import { REPO_ICON } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="py-6 border-b border-gray-700">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center text-xl">
          {REPO_ICON}
          <a href="#" className="text-blue-400 hover:underline">
            user-repository
          </a>
          <span className="text-gray-500 mx-2">/</span>
          <a href="#" className="font-semibold text-white">
            cti-resources
          </a>
          <span className="ml-4 text-xs font-medium border border-gray-600 rounded-full px-2 py-0.5 text-gray-400">
            Public
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center bg-[#21262d] border border-gray-600 rounded-md px-3 py-1 text-sm font-medium hover:bg-gray-700">
             <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-1">
                <path d="M8 10.25a.75.75 0 0 1-.75.75H3.5a.75.75 0 0 1 0-1.5h3.75a.75.75 0 0 1 .75.75Zm0-3.5a.75.75 0 0 1-.75.75H3.5a.75.75 0 0 1 0-1.5h3.75a.75.75 0 0 1 .75.75Zm3.25-1.5a.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1 0-1.5h7.5a.75.75 0 0 1 .75.75Zm-2.5 5a.75.75 0 0 1-.75.75h-5a.75.75 0 0 1 0-1.5h5a.75.75 0 0 1 .75.75Z"></path>
            </svg>
            Watch
          </button>
          <button className="flex items-center bg-[#21262d] border border-gray-600 rounded-md px-3 py-1 text-sm font-medium hover:bg-gray-700">
            <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-1">
                <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 0 0-1.5-2.122V2.5a.75.75 0 0 0-1.5 0v.75a.75.75 0 0 0 0 1.5h1.5v.372a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1-.75-.75v-.372h1.5a.75.75 0 0 0 0-1.5v-.75a.75.75 0 0 0-1.5 0v.75a2.25 2.25 0 0 0-1.5 2.122Zm.03-2.622a3.75 3.75 0 0 1 5.94 0 .75.75 0 0 1-1.06 1.06A2.25 2.25 0 0 0 8 4.125a2.25 2.25 0 0 0-1.91 1.185.75.75 0 1 1-1.06-1.06ZM12.25 7.5a.75.75 0 0 0-1.5 0v.878a.75.75 0 0 0 .75.75h.001c.414 0 .75.336.75.75v2.372a.75.75 0 0 0 .75.75h.001a.75.75 0 0 0 .75-.75V9.878a2.25 2.25 0 0 0-1.5-2.122V7.5Z"></path>
            </svg>
            Fork
          </button>
           <button className="flex items-center bg-[#21262d] border border-gray-600 rounded-md px-3 py-1 text-sm font-medium hover:bg-gray-700">
             <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-1">
                <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 13.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.192L.644 6.16a.75.75 0 0 1 .416-1.28l4.21-.611L7.14.67a.75.75 0 0 1 .673-.418Z"></path>
            </svg>
            Star
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
