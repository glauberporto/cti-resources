
import React from 'react';
import { FOLDER_ICON, FILE_ICON } from '../constants';

const FileExplorer: React.FC = () => {
  return (
    <div className="border border-gray-700 rounded-md">
      <div className="bg-[#161b22] px-4 py-2 border-b border-gray-700 flex items-center justify-between text-sm">
        <div>
          <span className="font-semibold">user-repository</span>
          <span className="ml-2 text-gray-400">Initial commit</span>
        </div>
        <div className="text-gray-400">
          <time>1 day ago</time>
        </div>
      </div>
      <ul className="divide-y divide-gray-700 text-sm">
        <li className="flex items-center px-4 py-2 hover:bg-gray-800 cursor-pointer">
          {FOLDER_ICON}
          <span className="flex-1">.github</span>
          <span className="text-gray-400">Initial commit</span>
        </li>
        <li className="flex items-center px-4 py-2 hover:bg-gray-800 cursor-pointer">
          {FILE_ICON}
          <span className="flex-1">.gitignore</span>
          <span className="text-gray-400">Initial commit</span>
        </li>
        <li className="flex items-center px-4 py-2 hover:bg-gray-800 cursor-pointer">
          {FILE_ICON}
          <span className="flex-1">README.md</span>
          <span className="text-gray-400">Initial commit</span>
        </li>
      </ul>
    </div>
  );
};

export default FileExplorer;
