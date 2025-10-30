"use client";

import { useState } from "react";

export default function GradientGenerator() {
  const [color1, setColor1] = useState("#6366f1");
  const [color2, setColor2] = useState("#10b981");
  const [angle, setAngle] = useState(135);

  const gradient = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
  const css = `background: ${gradient};`;

  const copyCSS = () => {
    navigator.clipboard.writeText(css);
    alert("CSS copied!");
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Gradient Generator</h3>
      
      <div className="space-y-4">
        <div
          className="h-32 rounded-lg"
          style={{ background: gradient }}
        />
        
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-2">Color 1</label>
            <input
              type="color"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              className="w-full h-12 rounded-lg cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Color 2</label>
            <input
              type="color"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              className="w-full h-12 rounded-lg cursor-pointer"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm mb-2">Angle: {angle}°</label>
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        
        <div className="glass-strong rounded-lg p-4">
          <p className="text-xs font-mono break-all">{css}</p>
        </div>
        
        <button
          onClick={copyCSS}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Copy CSS
        </button>
      </div>
    </div>
  );
}
