"use client";

import { useState } from "react";

export default function Base64Encoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const encode = () => {
    try {
      setOutput(btoa(input));
    } catch (e) {
      setOutput("Error encoding");
    }
  };

  const decode = () => {
    try {
      setOutput(atob(input));
    } catch (e) {
      setOutput("Error decoding");
    }
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Base64 Encoder</h3>
      
      <div className="space-y-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to encode/decode"
          className="w-full h-32 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={encode}
            className="py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Encode
          </button>
          <button
            onClick={decode}
            className="py-3 rounded-lg gradient-secondary text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Decode
          </button>
        </div>
        
        {output && (
          <textarea
            value={output}
            readOnly
            className="w-full h-32 px-4 py-3 rounded-lg glass-strong text-white focus:outline-none resize-none"
          />
        )}
      </div>
    </div>
  );
}
