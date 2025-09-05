import React from 'react';
import { Download, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pb-20">
      <div className="container mx-auto text-center max-w-4xl">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
            Sky<span className="text-cyan-300">Pulse</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Your smart weather companion that brings you accurate forecasts with beautiful, intuitive design
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button className="group bg-white hover:bg-gray-50 text-slate-800 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Download App</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-8 py-4 rounded-full font-semibold border border-white/30 transition-all duration-300 hover:scale-105">
            Learn More
          </button>
        </div>
        
        <div className="text-white/70 text-sm">
          Available on Android • Free Download
        </div>
      </div>
    </section>
  );
};

export default Hero;