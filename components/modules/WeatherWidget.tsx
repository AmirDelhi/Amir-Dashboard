"use client";

import { useState } from "react";

export default function WeatherWidget() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const getWeather = () => {
    if (!city) return;
    
    const mockWeather = {
      city,
      temp: Math.floor(Math.random() * 30) + 10,
      condition: ["Sunny", "Cloudy", "Rainy", "Partly Cloudy"][Math.floor(Math.random() * 4)],
      humidity: Math.floor(Math.random() * 40) + 40,
      wind: Math.floor(Math.random() * 20) + 5
    };
    setWeather(mockWeather);
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Weather</h3>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && getWeather()}
            placeholder="Enter city name"
            className="flex-1 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={getWeather}
            className="px-6 py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Get
          </button>
        </div>
        
        {weather && (
          <div className="glass-strong rounded-lg p-6 text-center">
            <h4 className="text-2xl font-bold mb-4">{weather.city}</h4>
            <div className="text-6xl font-bold mb-2">{weather.temp}°C</div>
            <p className="text-xl text-gray-300 mb-6">{weather.condition}</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400">Humidity</p>
                <p className="text-xl font-bold">{weather.humidity}%</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Wind</p>
                <p className="text-xl font-bold">{weather.wind} km/h</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
