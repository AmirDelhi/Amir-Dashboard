"use client";

import { useState } from "react";

export default function IPLookup() {
  const [ip, setIp] = useState("");
  const [info, setInfo] = useState<any>(null);

  const lookup = () => {
    if (!ip) return;
    
    setInfo({
      ip,
      country: "United States",
      region: "California",
      city: "San Francisco",
      isp: "Example ISP",
      timezone: "America/Los_Angeles"
    });
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">IP Lookup</h3>
      
      <div className="space-y-4">
        <input
          type="text"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && lookup()}
          placeholder="Enter IP address"
          className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        
        <button
          onClick={lookup}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Lookup IP
        </button>
        
        {info && (
          <div className="glass-strong rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">IP:</span>
              <span className="font-semibold">{info.ip}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Country:</span>
              <span className="font-semibold">{info.country}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Region:</span>
              <span className="font-semibold">{info.region}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">City:</span>
              <span className="font-semibold">{info.city}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">ISP:</span>
              <span className="font-semibold">{info.isp}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Timezone:</span>
              <span className="font-semibold">{info.timezone}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
