import React from 'react';
import { Sun, Wind, Droplets, Sunrise, Sunset } from 'lucide-react';

const WeatherDemo: React.FC = () => {
  return (
    <section id="demo" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Live Weather Experience
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            See how SkyPulse presents weather data in a beautiful, easy-to-understand format
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/30 shadow-2xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-4 relative">
                <div className="w-8 h-6 bg-blue-200 rounded-full opacity-80"></div>
                <div className="w-6 h-4 bg-blue-100 rounded-full opacity-60 absolute top-6 left-6"></div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Ahmedabad</h3>
                <p className="text-white/70">Gujarat, India</p>
              </div>
            </div>
            <div className="text-6xl font-bold text-white mb-2">28.3°C</div>
            <p className="text-white/80 text-lg">Mist with low visibility</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20">
              <Wind className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <p className="text-white/70 text-sm mb-1">Wind Speed</p>
              <p className="text-white font-semibold">15.5 km/h</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20">
              <Droplets className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <p className="text-white/70 text-sm mb-1">Humidity</p>
              <p className="text-white font-semibold">74%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20">
              <Sunrise className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
              <p className="text-white/70 text-sm mb-1">Sunrise</p>
              <p className="text-white font-semibold">06:22 AM</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20">
              <Sunset className="w-6 h-6 text-orange-400 mx-auto mb-2" />
              <p className="text-white/70 text-sm mb-1">Sunset</p>
              <p className="text-white font-semibold">06:57 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeatherDemo;