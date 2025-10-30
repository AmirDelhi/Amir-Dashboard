"use client";

import { useState } from "react";

export default function QRGenerator() {
  const [text, setText] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const generateQR = () => {
    if (!text) return;
    const encoded = encodeURIComponent(text);
    setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encoded}`);
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">QR Generator</h3>
      
      <div className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text or URL"
          className="w-full h-32 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        
        <button
          onClick={generateQR}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Generate QR Code
        </button>
        
        {qrUrl && (
          <div className="glass-strong rounded-lg p-6 flex flex-col items-center">
            <img src={qrUrl} alt="QR Code" className="rounded-lg" />
            <a
              href={qrUrl}
              download="qrcode.png"
              className="mt-4 px-6 py-2 rounded-lg gradient-secondary text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Download QR Code
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
