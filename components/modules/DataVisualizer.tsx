"use client";

import { useState } from "react";

export default function DataVisualizer() {
  const [data, setData] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState("");

  const addData = () => {
    const value = parseFloat(inputValue);
    if (!isNaN(value)) {
      setData([...data, value]);
      setInputValue("");
    }
  };

  const clearData = () => setData([]);

  const max = Math.max(...data, 1);
  const avg = data.length > 0 ? data.reduce((a, b) => a + b, 0) / data.length : 0;

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Data Visualizer</h3>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addData()}
            placeholder="Enter value"
            className="flex-1 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={addData}
            className="px-6 py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Add
          </button>
        </div>
        
        {data.length > 0 && (
          <>
            <div className="glass-strong rounded-lg p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-sm text-gray-400">Count</p>
                  <p className="text-2xl font-bold text-primary">{data.length}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Average</p>
                  <p className="text-2xl font-bold text-secondary">{avg.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Max</p>
                  <p className="text-2xl font-bold text-purple-400">{max}</p>
                </div>
              </div>
            </div>
            
            <div className="glass-strong rounded-lg p-4">
              <h4 className="font-semibold mb-3">Bar Chart</h4>
              <div className="space-y-2">
                {data.map((value, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-sm w-8">{index + 1}</span>
                    <div className="flex-1 bg-gray-700 rounded-full h-6 overflow-hidden">
                      <div
                        className="gradient-primary h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                        style={{ width: `${(value / max) * 100}%` }}
                      >
                        <span className="text-xs font-semibold">{value}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button
              onClick={clearData}
              className="w-full py-2 rounded-lg glass-strong text-red-400 font-semibold hover:bg-red-500/10 transition-colors"
            >
              Clear All Data
            </button>
          </>
        )}
        
        {data.length === 0 && (
          <div className="glass-strong rounded-lg p-8 text-center text-gray-400">
            <p>No data yet. Add values to visualize!</p>
          </div>
        )}
      </div>
    </div>
  );
}
