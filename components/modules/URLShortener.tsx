"use client";

import { useState } from "react";

export default function URLShortener() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const shortenURL = () => {
    if (!url) return;
    const hash = Math.random().toString(36).substring(2, 8);
    setShortUrl(`https://short.link/${hash}`);
  };

  const copyURL = () => {
    navigator.clipboard.writeText(shortUrl);
    alert("Copied to clipboard!");
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">URL Shortener</h3>
      
      <div className="space-y-4">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter long URL"
          className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        
        <button
          onClick={shortenURL}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Shorten URL
        </button>
        
        {shortUrl && (
          <div className="space-y-2">
            <div className="glass-strong rounded-lg p-4 break-all">
              {shortUrl}
            </div>
            <button
              onClick={copyURL}
              className="w-full py-2 rounded-lg glass-strong text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Copy URL
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
