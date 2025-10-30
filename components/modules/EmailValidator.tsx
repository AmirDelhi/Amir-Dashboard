"use client";

import { useState } from "react";

export default function EmailValidator() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<any>(null);

  const validateEmail = () => {
    if (!email) return;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    const domain = email.split('@')[1];
    
    setResult({
      isValid,
      email,
      domain,
      format: isValid ? "Valid format" : "Invalid format",
      suggestions: !isValid ? ["Check for typos", "Ensure @ symbol is present", "Verify domain extension"] : []
    });
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Email Validator</h3>
      
      <div className="space-y-4">
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && validateEmail()}
          placeholder="Enter email address"
          className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        
        <button
          onClick={validateEmail}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Validate Email
        </button>
        
        {result && (
          <div className="glass-strong rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold">Status</span>
              <span className={`px-4 py-1 rounded-full text-sm font-semibold ${result.isValid ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                {result.isValid ? "✓ Valid" : "✗ Invalid"}
              </span>
            </div>
            
            {result.isValid && (
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-400">Email:</span> {result.email}</p>
                <p><span className="text-gray-400">Domain:</span> {result.domain}</p>
                <p><span className="text-gray-400">Format:</span> {result.format}</p>
              </div>
            )}
            
            {!result.isValid && result.suggestions.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 text-sm">Suggestions:</h4>
                <ul className="space-y-1">
                  {result.suggestions.map((s: string, i: number) => (
                    <li key={i} className="text-sm text-gray-300">• {s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
