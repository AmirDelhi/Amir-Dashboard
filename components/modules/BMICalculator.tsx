"use client";

import { useState } from "react";

export default function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (isNaN(w) || isNaN(h) || h === 0) return;
    
    const result = w / (h * h);
    setBmi(result);
  };

  const getCategory = (bmi: number) => {
    if (bmi < 18.5) return { text: "Underweight", color: "text-blue-400" };
    if (bmi < 25) return { text: "Normal", color: "text-green-400" };
    if (bmi < 30) return { text: "Overweight", color: "text-yellow-400" };
    return { text: "Obese", color: "text-red-400" };
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">BMI Calculator</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-2">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight"
            className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm mb-2">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height"
            className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <button
          onClick={calculateBMI}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Calculate BMI
        </button>
        
        {bmi !== null && (
          <div className="glass-strong rounded-lg p-6 text-center">
            <p className="text-5xl font-bold mb-2">{bmi.toFixed(1)}</p>
            <p className={`text-xl font-semibold ${getCategory(bmi).color}`}>
              {getCategory(bmi).text}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
