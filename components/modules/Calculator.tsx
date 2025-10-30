"use client";

import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [equation, setEquation] = useState("");

  const handleClick = (value: string) => {
    if (value === "=") {
      try {
        const result = eval(equation + display);
        setDisplay(String(result));
        setEquation("");
      } catch {
        setDisplay("Error");
      }
    } else if (value === "C") {
      setDisplay("0");
      setEquation("");
    } else if (["+", "-", "*", "/"].includes(value)) {
      setEquation(equation + display + value);
      setDisplay("0");
    } else {
      setDisplay(display === "0" ? value : display + value);
    }
  };

  const buttons = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+", "C"];

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Calculator</h3>
      
      <div className="space-y-4">
        <div className="glass-strong rounded-lg p-4">
          <div className="text-sm text-gray-400 h-6">{equation}</div>
          <div className="text-3xl font-bold text-right">{display}</div>
        </div>
        
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={`py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 ${
                btn === "=" ? "gradient-primary text-white col-span-2" :
                btn === "C" ? "bg-red-500/20 text-red-400 col-span-2" :
                ["+", "-", "*", "/"].includes(btn) ? "gradient-secondary text-white" :
                "glass-strong text-white"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
