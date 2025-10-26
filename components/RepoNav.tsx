
import React from 'react';
import { CODE_ICON } from '../constants';

const RepoNav: React.FC = () => {
  const navItems = [
    { name: 'Code', icon: CODE_ICON, active: true },
    { name: 'Issues', icon: (
        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-2"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path></svg>
    ), active: false },
    { name: 'Pull requests', icon: (
        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-2"><path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.427a.75.75 0 0 1 .623.877l-.623 3.355a.25.25 0 0 0 .474.09l.623-3.355a.75.75 0 0 1 1.376.255l-.623 3.355a1.75 1.75 0 0 1-3.328-.628l.623-3.355a.75.75 0 0 1 .855-.5Z"></path><path d="M14.5 3.25a2.25 2.25 0 1 1-3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 0 1 3-2.122Z"></path></svg>
    ), active: false },
    { name: 'Actions', icon: (
        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-2"><path d="M8 16a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm-2.316-5.045.034.026 2.316 2.085.023.02a.75.75 0 0 0 1.061-1.061l-1.44-1.296h3.58a.75.75 0 0 0 0-1.5h-3.58l1.44-1.296a.75.75 0 0 0-1.061-1.061l-2.316 2.085a.75.75 0 0 0 0 1.035Z"></path></svg>
    ), active: false },
  ];
  return (
    <nav className="border-b border-gray-700 -mb-px">
      <ul className="flex space-x-2">
        {navItems.map((item) => (
          <li key={item.name}>
            <a
              href="#"
              className={`flex items-center px-3 py-2 text-sm font-medium ${
                item.active
                  ? 'text-white border-b-2 border-orange-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.icon}
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default RepoNav;
