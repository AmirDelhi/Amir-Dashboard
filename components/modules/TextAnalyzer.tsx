"use client";

import { useState } from "react";

export default function TextAnalyzer() {
  const [text, setText] = useState("");

  const stats = {
    characters: text.length,
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    sentences: text.split(/[.!?]+/).filter(s => s.trim()).length,
    paragraphs: text.split(/\n\n+/).filter(p => p.trim()).length,
    readingTime: Math.ceil((text.trim().split(/\s+/).length || 0) / 200)
  };

  return (
    <div className="glass rounded-2xl p-6 h-full overflow-auto scrollbar-hide">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Text Analyzer</h3>
      
      <div className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter or paste your text here..."
          className="w-full h-48 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-strong rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-primary">{stats.characters}</p>
            <p className="text-sm text-gray-400">Characters</p>
          </div>
          <div className="glass-strong rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-secondary">{stats.words}</p>
            <p className="text-sm text-gray-400">Words</p>
          </div>
          <div className="glass-strong rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-purple-400">{stats.sentences}</p>
            <p className="text-sm text-gray-400">Sentences</p>
          </div>
          <div className="glass-strong rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-pink-400">{stats.paragraphs}</p>
            <p className="text-sm text-gray-400">Paragraphs</p>
          </div>
        </div>
        
        <div className="glass-strong rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-yellow-400">{stats.readingTime} min</p>
          <p className="text-sm text-gray-400">Reading Time</p>
        </div>
      </div>
    </div>
  );
}
