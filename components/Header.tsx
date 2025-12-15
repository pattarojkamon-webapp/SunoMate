import React from 'react';
import { Music, Disc } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 md:px-8 flex justify-between items-center glass-panel sticky top-0 z-50 border-b-0 rounded-b-2xl mb-8">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="absolute inset-0 bg-suno-accent blur-md opacity-50 rounded-full animate-pulse"></div>
          <Disc className="w-8 h-8 text-white relative z-10 animate-[spin_10s_linear_infinite]" />
        </div>
        <h1 className="text-2xl font-display font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-suno-muted">
          Suno<span className="text-suno-accent">Mate</span>
        </h1>
      </div>
      <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-400">
        <a href="#" className="hover:text-white transition-colors">Generator</a>
        <a href="#" className="hover:text-white transition-colors">History</a>
        <a href="#" className="hover:text-white transition-colors">About</a>
      </nav>
      <div className="flex items-center gap-2">
         <span className="text-xs px-2 py-1 rounded-full bg-suno-secondary/20 border border-suno-secondary/50 text-suno-secondary font-mono">
            BETA
         </span>
      </div>
    </header>
  );
};

export default Header;
