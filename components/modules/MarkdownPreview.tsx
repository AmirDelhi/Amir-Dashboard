"use client";

import { useState } from "react";

export default function MarkdownPreview() {
  const [markdown, setMarkdown] = useState("# Hello World\n\nThis is **bold** and this is *italic*.");

  const renderMarkdown = (text: string) => {
    return text
      .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-4 mb-2">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mt-4 mb-2">$1</h1>')
      .replace(/\*\*(.*)\*\*/gim, '<strong class="font-bold">$1</strong>')
      .replace(/\*(.*)\*/gim, '<em class="italic">$1</em>')
      .replace(/\n/gim, '<br />');
  };

  return (
    <div className="glass rounded-2xl p-6 h-full overflow-auto scrollbar-hide">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Markdown Preview</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[calc(100%-4rem)]">
        <textarea
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          placeholder="Enter markdown..."
          className="w-full h-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none font-mono text-sm"
        />
        
        <div 
          className="glass-strong rounded-lg p-4 overflow-auto scrollbar-hide"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(markdown) }}
        />
      </div>
    </div>
  );
}
