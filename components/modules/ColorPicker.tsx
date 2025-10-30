"use client";

import { useState } from "react";

export default function ColorPicker() {
  const [color, setColor] = useState("#6366f1");
  const [palette, setPalette] = useState<string[]>([]);

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const generatePalette = () => {
    const colors = [color];
    for (let i = 1; i <= 4; i++) {
      const rgb = hexToRgb(color);
      if (rgb) {
        const newColor = `#${Math.floor(rgb.r * (1 - i * 0.15)).toString(16).padStart(2, '0')}${Math.floor(rgb.g * (1 - i * 0.15)).toString(16).padStart(2, '0')}${Math.floor(rgb.b * (1 - i * 0.15)).toString(16).padStart(2, '0')}`;
        colors.push(newColor);
      }
    }
    setPalette(colors);
  };

  const rgb = hexToRgb(color);

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Color Picker</h3>
      
      <div className="space-y-4">
        <div className="flex gap-4">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-20 h-20 rounded-lg cursor-pointer"
          />
          <div className="flex-1">
            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full px-4 py-3 rounded-lg glass-strong text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {rgb && (
              <p className="text-sm text-gray-400 mt-2">
                RGB: {rgb.r}, {rgb.g}, {rgb.b}
              </p>
            )}
          </div>
        </div>
        
        <button
          onClick={generatePalette}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Generate Palette
        </button>
        
        {palette.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold">Color Palette</h4>
            <div className="grid grid-cols-5 gap-2">
              {palette.map((c, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: c }}
                  onClick={() => {
                    navigator.clipboard.writeText(c);
                    alert(`Copied ${c}`);
                  }}
                  title={c}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
