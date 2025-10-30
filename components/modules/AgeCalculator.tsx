"use client";

import { useState } from "react";

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState<any>(null);

  const calculateAge = () => {
    if (!birthDate) return;
    
    const birth = new Date(birthDate);
    const today = new Date();
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();
    
    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    setAge({ years, months, days });
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Age Calculator</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-2">Birth Date</label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full px-4 py-3 rounded-lg glass-strong text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <button
          onClick={calculateAge}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Calculate Age
        </button>
        
        {age && (
          <div className="glass-strong rounded-lg p-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-primary">{age.years}</p>
                <p className="text-sm text-gray-400">Years</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-secondary">{age.months}</p>
                <p className="text-sm text-gray-400">Months</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-purple-400">{age.days}</p>
                <p className="text-sm text-gray-400">Days</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
