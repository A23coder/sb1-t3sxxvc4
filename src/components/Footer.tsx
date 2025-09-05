import React from 'react';
import { Cloud, Activity, Download, Star } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-4 border-t border-white/10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Download SkyPulse Today
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Join thousands of users who trust SkyPulse for accurate weather forecasts
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="bg-black hover:bg-black/80 text-white px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105 cursor-pointer flex items-center space-x-4">
              <Download className="w-8 h-8" />
              <div className="text-left">
                <p className="text-sm text-white/70">GET IT ON</p>
                <p className="text-lg font-semibold">Google Play</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-1 mt-6 text-white/60">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="ml-2">4.8 out of 5 stars (12,000+ reviews)</span>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="relative bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl p-3 shadow-lg">
                <Cloud className="w-8 h-8 text-white" />
                <Activity className="w-6 h-6 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">SkyPulse</h3>
                <p className="text-white/70">Your smart weather companion</p>
              </div>
            </div>
            
            <div className="flex space-x-8 text-white/70">
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Support</a>
            </div>
          </div>
          
          <div className="text-center mt-8 pt-8 border-t border-white/10">
            <p className="text-white/50">© 2025 SkyPulse. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;