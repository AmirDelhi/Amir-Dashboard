"use client";

import { useState } from "react";

export default function HashGenerator() {
  const [text, setText] = useState("");
  const [hash, setHash] = useState("");

  const generateHash = async () => {
    if (!text) return;
    
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    setHash(hashHex);
  };

  const copyHash = () => {
    navigator.clipboard.writeText(hash);
    alert("Hash copied!");
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Hash Generator</h3>
      
      <div className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to hash"
          className="w-full h-32 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        
        <button
          onClick={generateHash}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Generate SHA-256 Hash
        </button>
        
        {hash && (
          <div className="space-y-2">
            <div className="glass-strong rounded-lg p-4 break-all font-mono text-sm">
              {hash}
            </div>
            <button
              onClick={copyHash}
              className="w-full py-2 rounded-lg glass-strong text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Copy Hash
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
