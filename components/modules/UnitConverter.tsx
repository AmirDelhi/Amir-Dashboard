"use client";

import { useState } from "react";

export default function UnitConverter() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("km");
  const [toUnit, setToUnit] = useState("miles");
  const [result, setResult] = useState("");

  const conversions: any = {
    km: { miles: 0.621371, meters: 1000, feet: 3280.84 },
    miles: { km: 1.60934, meters: 1609.34, feet: 5280 },
    meters: { km: 0.001, miles: 0.000621371, feet: 3.28084 },
    feet: { km: 0.0003048, miles: 0.000189394, meters: 0.3048 },
    kg: { lbs: 2.20462, grams: 1000 },
    lbs: { kg: 0.453592, grams: 453.592 },
    grams: { kg: 0.001, lbs: 0.00220462 }
  };

  const convert = () => {
    const num = parseFloat(value);
    if (isNaN(num)) return;
    
    if (fromUnit === toUnit) {
      setResult(value);
    } else if (conversions[fromUnit] && conversions[fromUnit][toUnit]) {
      const converted = num * conversions[fromUnit][toUnit];
      setResult(converted.toFixed(4));
    }
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Unit Converter</h3>
      
      <div className="space-y-4">
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter value"
          className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        
        <div className="grid grid-cols-2 gap-3">
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="px-4 py-3 rounded-lg glass-strong text-white focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="km">Kilometers</option>
            <option value="miles">Miles</option>
            <option value="meters">Meters</option>
            <option value="feet">Feet</option>
            <option value="kg">Kilograms</option>
            <option value="lbs">Pounds</option>
            <option value="grams">Grams</option>
          </select>
          
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="px-4 py-3 rounded-lg glass-strong text-white focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="km">Kilometers</option>
            <option value="miles">Miles</option>
            <option value="meters">Meters</option>
            <option value="feet">Feet</option>
            <option value="kg">Kilograms</option>
            <option value="lbs">Pounds</option>
            <option value="grams">Grams</option>
          </select>
        </div>
        
        <button
          onClick={convert}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Convert
        </button>
        
        {result && (
          <div className="glass-strong rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-secondary">{result}</p>
            <p className="text-sm text-gray-400 mt-2">{toUnit}</p>
          </div>
        )}
      </div>
    </div>
  );
}
