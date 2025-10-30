"use client";

import { useState } from "react";

export default function JSONFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (e: any) {
      setError(e.message);
      setOutput("");
    }
  };

  const minifyJSON = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e: any) {
      setError(e.message);
      setOutput("");
    }
  };

  return (
    <div className="glass rounded-2xl p-6 h-full overflow-auto scrollbar-hide">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">JSON Formatter</h3>
      
      <div className="space-y-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"key": "value"}'
          className="w-full h-32 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none font-mono text-sm"
        />
        
        <div className="flex gap-2">
          <button
            onClick={formatJSON}
            className="flex-1 py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Format
          </button>
          <button
            onClick={minifyJSON}
            className="flex-1 py-3 rounded-lg gradient-secondary text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Minify
          </button>
        </div>
        
        {error && (
          <div className="glass-strong rounded-lg p-4 text-red-400">
            Error: {error}
          </div>
        )}
        
        {output && (
          <textarea
            value={output}
            readOnly
            className="w-full h-48 px-4 py-3 rounded-lg glass-strong text-white focus:outline-none resize-none font-mono text-sm"
          />
        )}
      </div>
    </div>
  );
}
