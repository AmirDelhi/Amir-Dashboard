"use client";

import { useState } from "react";

export default function LoanCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;
    
    if (isNaN(p) || isNaN(r) || isNaN(n)) return;
    
    const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthly * n;
    const interest = total - p;
    
    setResult({
      monthly: monthly.toFixed(2),
      total: total.toFixed(2),
      interest: interest.toFixed(2)
    });
  };

  return (
    <div className="glass rounded-2xl p-6 h-full overflow-auto scrollbar-hide">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Loan Calculator</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-2">Loan Amount ($)</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="Enter amount"
            className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm mb-2">Interest Rate (%)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="Enter rate"
            className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm mb-2">Loan Term (years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            placeholder="Enter years"
            className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <button
          onClick={calculate}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Calculate
        </button>
        
        {result && (
          <div className="space-y-3">
            <div className="glass-strong rounded-lg p-4">
              <p className="text-sm text-gray-400">Monthly Payment</p>
              <p className="text-3xl font-bold text-primary">${result.monthly}</p>
            </div>
            <div className="glass-strong rounded-lg p-4">
              <p className="text-sm text-gray-400">Total Payment</p>
              <p className="text-2xl font-bold text-secondary">${result.total}</p>
            </div>
            <div className="glass-strong rounded-lg p-4">
              <p className="text-sm text-gray-400">Total Interest</p>
              <p className="text-2xl font-bold text-yellow-400">${result.interest}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
