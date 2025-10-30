"use client";

import { useState } from "react";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState("");

  const rates: any = {
    USD: { EUR: 0.92, GBP: 0.79, JPY: 149.50, INR: 83.12 },
    EUR: { USD: 1.09, GBP: 0.86, JPY: 162.50, INR: 90.45 },
    GBP: { USD: 1.27, EUR: 1.16, JPY: 189.20, INR: 105.30 },
    JPY: { USD: 0.0067, EUR: 0.0062, GBP: 0.0053, INR: 0.56 },
    INR: { USD: 0.012, EUR: 0.011, GBP: 0.0095, JPY: 1.79 }
  };

  const convert = () => {
    const num = parseFloat(amount);
    if (isNaN(num)) return;
    
    if (from === to) {
      setResult(amount);
    } else if (rates[from] && rates[from][to]) {
      const converted = num * rates[from][to];
      setResult(converted.toFixed(2));
    }
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Currency Converter</h3>
      
      <div className="space-y-4">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        
        <div className="grid grid-cols-2 gap-3">
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="px-4 py-3 rounded-lg glass-strong text-white focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="JPY">JPY</option>
            <option value="INR">INR</option>
          </select>
          
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="px-4 py-3 rounded-lg glass-strong text-white focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="JPY">JPY</option>
            <option value="INR">INR</option>
          </select>
        </div>
        
        <button
          onClick={convert}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Convert
        </button>
        
        {result && (
          <div className="glass-strong rounded-lg p-6 text-center">
            <p className="text-4xl font-bold text-secondary">{result}</p>
            <p className="text-sm text-gray-400 mt-2">{to}</p>
          </div>
        )}
      </div>
    </div>
  );
}
