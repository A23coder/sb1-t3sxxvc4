import React from 'react';
import { Search, MapPin, Sun, Cloud, CloudRain } from 'lucide-react';

const AppPreview: React.FC = () => {
  return (
    <section id="preview" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Beautiful Design Meets Powerful Features
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              SkyPulse combines stunning visuals with practical functionality to deliver 
              the best weather experience on Android.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full p-2 mt-1">
                  <Search className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Smart Search</h3>
                  <p className="text-white/70">Find any location instantly with intelligent search suggestions</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-full p-2 mt-1">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Location Aware</h3>
                  <p className="text-white/70">Automatic location detection for instant weather updates</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            {/* Phone Mockup */}
            <div className="relative mx-auto w-72 h-[600px] bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-3 shadow-2xl">
              <div className="w-full h-full bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-[2.5rem] overflow-hidden">
                {/* Status Bar */}
                <div className="px-4 py-2 flex justify-between items-center text-white text-xs">
                  <span>21:56:52</span>
                  <span className="flex items-center space-x-1">
                    <span>📶</span>
                    <span>📶</span>
                    <span>🔋</span>
                    <span>62%</span>
                  </span>
                </div>
                
                {/* App Content */}
                <div className="p-4 h-full">
                  {/* Header */}
                  <div className="flex justify-between items-center text-white text-sm mb-4">
                    <div>
                      <p>Date</p>
                      <p className="font-semibold">01-09-2025</p>
                    </div>
                    <div className="text-right">
                      <p>Latest Time</p>
                      <p className="font-semibold">21:56</p>
                    </div>
                  </div>
                  
                  {/* Search Bar */}
                  <div className="bg-white rounded-full px-4 py-2 mb-4 flex items-center justify-between">
                    <span className="text-gray-600">Ahmedabad</span>
                    <span className="text-gray-400">🔍</span>
                  </div>
                  
                  {/* City Name */}
                  <h2 className="text-white text-2xl font-bold text-center mb-6">Ahmedabad</h2>
                  
                  {/* Weather Icon */}
                  <div className="text-center mb-6">
                    <div className="bg-blue-400/30 rounded-2xl p-4 w-20 h-16 mx-auto mb-4 flex items-center justify-center">
                      <div className="w-12 h-8 bg-blue-300 rounded-full opacity-80"></div>
                      <div className="w-8 h-6 bg-blue-200 rounded-full opacity-60 -ml-2"></div>
                    </div>
                    <div className="flex justify-center space-x-4 mb-4">
                      <div className="w-8 h-1 bg-white/60 rounded-full"></div>
                      <div className="w-6 h-1 bg-white/60 rounded-full"></div>
                      <div className="w-10 h-1 bg-white/60 rounded-full"></div>
                      <div className="w-4 h-1 bg-white/60 rounded-full"></div>
                    </div>
                    <div className="text-5xl font-bold text-white mb-2">28.3</div>
                    <p className="text-white/80">Mist</p>
                  </div>
                  
                  {/* Hourly Forecast */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="bg-blue-600/40 backdrop-blur-sm rounded-xl p-3 text-center">
                      <p className="text-white font-semibold text-sm mb-1">21:00</p>
                      <div className="w-6 h-4 bg-blue-300/60 rounded-full mx-auto mb-2"></div>
                      <p className="text-white text-xs">28.3</p>
                    </div>
                    <div className="bg-blue-600/40 backdrop-blur-sm rounded-xl p-3 text-center">
                      <p className="text-white font-semibold text-sm mb-1">22:00</p>
                      <div className="w-6 h-4 bg-blue-200/60 rounded-full mx-auto mb-2"></div>
                      <p className="text-white text-xs">28.0</p>
                    </div>
                    <div className="bg-blue-600/40 backdrop-blur-sm rounded-xl p-3 text-center">
                      <p className="text-white font-semibold text-sm mb-1">23:00</p>
                      <div className="w-6 h-4 bg-blue-200/60 rounded-full mx-auto mb-2"></div>
                      <p className="text-white text-xs">27.9</p>
                    </div>
                  </div>
                  
                  {/* Weather Details Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-blue-600/40 backdrop-blur-sm rounded-xl p-3 text-center">
                      <div className="text-yellow-400 text-lg mb-1">🌡️</div>
                      <p className="text-white text-xs mb-1">31.8</p>
                      <p className="text-white/70 text-xs">Feels Like</p>
                    </div>
                    <div className="bg-blue-600/40 backdrop-blur-sm rounded-xl p-3 text-center">
                      <div className="text-blue-300 text-lg mb-1">💧</div>
                      <p className="text-white text-xs mb-1">74</p>
                      <p className="text-white/70 text-xs">Humidity</p>
                    </div>
                    <div className="bg-blue-600/40 backdrop-blur-sm rounded-xl p-3 text-center">
                      <div className="text-gray-300 text-lg mb-1">👁️</div>
                      <p className="text-white text-xs mb-1">2.5</p>
                      <p className="text-white/70 text-xs">Visibility</p>
                    </div>
                    <div className="bg-blue-600/40 backdrop-blur-sm rounded-xl p-3 text-center">
                      <div className="text-cyan-300 text-lg mb-1">💨</div>
                      <p className="text-white text-xs mb-1">15.5</p>
                      <p className="text-white/70 text-xs">Wind Speed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPreview;