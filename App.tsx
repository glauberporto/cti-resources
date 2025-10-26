
import React from 'react';
import Header from './components/Header';
import RepoNav from './components/RepoNav';
import FileExplorer from './components/FileExplorer';
import Readme from './components/Readme';

const App: React.FC = () => {
  return (
    <div className="bg-[#0d1117] text-gray-300 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        <RepoNav />
        <main className="mt-4">
          <FileExplorer />
          <Readme />
        </main>
        <footer className="text-center text-xs text-gray-500 py-8">
            Simulated GitHub Interface for CTI Resources.
        </footer>
      </div>
    </div>
  );
};

export default App;
