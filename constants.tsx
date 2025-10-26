
import React from 'react';
import { LeakCheckSite } from './types';

export const LEAK_CHECK_SITES: LeakCheckSite[] = [
  { name: "IntelX", url: "http://intelx.io" },
  { name: "LeakCheck.net", url: "http://leakcheck.net" },
  { name: "Snusbase", url: "http://snusbase.com" },
  { name: "Have I Been Pwned?", url: "http://haveibeenpwned.com" },
  { name: "Leakpeek", url: "http://leakpeek.com" },
  { name: "BreachChecker", url: "http://breachchecker.com" },
  { name: "Leak-Lookup", url: "http://leak-lookup.com" },
  { name: "WeLeakInfo", url: "http://weleakinfo.to" },
  { name: "LeakCheck.io", url: "http://leakcheck.io" },
];

export const REPO_ICON = (
    <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-2">
        <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 0 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8V1.5ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path>
    </svg>
);

export const CODE_ICON = (
    <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-2">
        <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v6.5a.75.75 0 0 0 1.5 0v-6.5Zm-5 0a.75.75 0 0 0-1.5 0v6.5a.75.75 0 0 0 1.5 0v-6.5Zm3.25-.25a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75v-7.5Zm-5 0a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75v-7.5Z"></path>
    </svg>
);

export const FOLDER_ICON = (
  <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-2 text-blue-400">
    <path d="M.5 4.75a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 .6.3l.9 1.2a.75.75 0 0 0 .6.3H14a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-.75.75H1.25a.75.75 0 0 1-.75-.75Zm.75-2.25a2.25 2.25 0 0 0-2.25 2.25v6a2.25 2.25 0 0 0 2.25 2.25h12.5A2.25 2.25 0 0 0 16 11V6.25a2.25 2.25 0 0 0-2.25-2.25h-5.25l-.9-1.2a2.25 2.25 0 0 0-1.8-1.05Z"></path>
  </svg>
);

export const FILE_ICON = (
    <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-2 text-gray-500">
        <path d="M2 2.75A.75.75 0 0 1 2.75 2h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 2 2.75Zm0 4A.75.75 0 0 1 2.75 6h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 6.75Zm0 4A.75.75 0 0 1 2.75 10h10.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z"></path>
    </svg>
);

export const README_ICON = (
    <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" className="w-4 h-4 mr-2">
        <path d="M2 2.75A.75.75 0 0 1 2.75 2h10.5a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75H2.75a.75.75 0 0 1-.75-.75Zm.75-1.25a2.25 2.25 0 0 0-2.25 2.25v10.5a2.25 2.25 0 0 0 2.25 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25V2.75a2.25 2.25 0 0 0-2.25-2.25ZM8 8.25a.75.75 0 0 1 .75.75v3.25a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75ZM8 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"></path>
    </svg>
);

