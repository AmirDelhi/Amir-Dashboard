"use client";

import { useState } from "react";

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(80);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const compress = () => {
    if (!file) return;
    alert(`Compressing ${file.name} at ${quality}% quality`);
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Image Compressor</h3>
      
      <div className="space-y-4">
        <div className="glass-strong rounded-lg p-6 text-center border-2 border-dashed border-gray-600">
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="text-4xl mb-2">📁</div>
            <p className="text-sm text-gray-400">Click to upload image</p>
          </label>
        </div>
        
        {file && (
          <>
            <div className="glass-strong rounded-lg p-4">
              <p className="text-sm text-gray-400">Selected File</p>
              <p className="font-semibold">{file.name}</p>
              <p className="text-sm text-gray-400">{(file.size / 1024).toFixed(2)} KB</p>
            </div>
            
            <div>
              <label className="block text-sm mb-2">Quality: {quality}%</label>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
            
            <button
              onClick={compress}
              className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Compress Image
            </button>
          </>
        )}
      </div>
    </div>
  );
}
