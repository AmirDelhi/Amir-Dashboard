"use client";

import { useState } from "react";

export default function APIPlayground() {
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendRequest = async () => {
    if (!url) return;
    setLoading(true);
    
    try {
      const res = await fetch(url, { method });
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (error: any) {
      setResponse(`Error: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div className="glass rounded-2xl p-6 h-full overflow-auto scrollbar-hide">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">API Playground</h3>
      
      <div className="space-y-4">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="w-full px-4 py-3 rounded-lg glass-strong text-white focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter API URL"
          className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        
        <button
          onClick={sendRequest}
          disabled={loading}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Request"}
        </button>
        
        {response && (
          <div className="glass-strong rounded-lg p-4">
            <h4 className="font-semibold mb-2">Response</h4>
            <pre className="text-xs text-gray-300 overflow-auto max-h-64 scrollbar-hide">
              {response}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
