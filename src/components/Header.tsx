import React from 'react';
import { Cloud, Activity } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="relative z-10 px-4 py-6">
      <div className="container mx-auto flex items-center justify-between max-w-6xl">
        <div className="flex items-center space-x-3">
          <div className="relative bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl p-3 shadow-lg">
            <Cloud className="w-8 h-8 text-white" />
            <Activity className="w-6 h-6 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <h1 className="text-2xl font-bold text-white">SkyPulse</h1>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-white/90 hover:text-white transition-colors duration-300">Features</a>
          <a href="#demo" className="text-white/90 hover:text-white transition-colors duration-300">Demo</a>
          <a href="#preview" className="text-white/90 hover:text-white transition-colors duration-300">Preview</a>
          <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-6 py-2 rounded-full border border-white/30 transition-all duration-300 hover:scale-105">
            Download
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;