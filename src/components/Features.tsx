import React from 'react';
import { MapPin, Search, Calendar, Eye } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Current Location Weather",
      description: "Get instant weather updates for your location with temperature, wind speed, humidity, and sunrise/sunset times"
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "City Search",
      description: "Search and track weather conditions for any city worldwide with our comprehensive database"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "1-Day Forecast",
      description: "Plan your day with detailed hourly forecasts showing temperature changes throughout the day"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Detailed Metrics",
      description: "Complete weather data including visibility, feels-like temperature, and atmospheric conditions"
    }
  ];

  return (
    <section id="features" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Powerful Features
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Everything you need to stay ahead of the weather, packed into one beautiful app
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl p-4 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;