"use client";

import { useState } from "react";

export default function ContentCreator() {
  const [topic, setTopic] = useState("");
  const [contentType, setContentType] = useState("blog");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const generateContent = () => {
    if (!topic) return;
    setLoading(true);
    
    setTimeout(() => {
      const templates: any = {
        blog: `# ${topic}\n\n## Introduction\n\nIn today's digital landscape, ${topic.toLowerCase()} has become increasingly important. This comprehensive guide will help you understand the key aspects and best practices.\n\n## Key Points\n\n1. Understanding the fundamentals\n2. Implementation strategies\n3. Best practices and tips\n4. Common pitfalls to avoid\n\n## Conclusion\n\nBy following these guidelines, you'll be well-equipped to master ${topic.toLowerCase()}.`,
        social: `🚀 Exciting news about ${topic}!\n\n✨ Here's what you need to know:\n• Game-changing insights\n• Proven strategies\n• Real results\n\n💡 Ready to level up? Let's dive in!\n\n#${topic.replace(/\s+/g, '')} #Business #Growth`,
        email: `Subject: Transform Your Business with ${topic}\n\nHi there,\n\nI hope this email finds you well. I wanted to share some exciting insights about ${topic} that could revolutionize your approach.\n\nKey benefits:\n- Increased efficiency\n- Better results\n- Proven strategies\n\nLet's schedule a call to discuss how this can help your business.\n\nBest regards`,
        ad: `🎯 ${topic} - Transform Your Business Today!\n\n✅ Proven Results\n✅ Expert Guidance\n✅ Money-Back Guarantee\n\n🔥 Limited Time Offer - 50% OFF!\n\n👉 Click here to get started now!`
      };
      
      setContent(templates[contentType] || templates.blog);
      setLoading(false);
    }, 1000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(content);
    alert("Content copied to clipboard!");
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Content Creator</h3>
      <div className="space-y-4">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter topic or keyword"
          className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        
        <select
          value={contentType}
          onChange={(e) => setContentType(e.target.value)}
          className="w-full px-4 py-3 rounded-lg glass-strong text-white focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="blog">Blog Post</option>
          <option value="social">Social Media</option>
          <option value="email">Email</option>
          <option value="ad">Advertisement</option>
        </select>
        
        <button
          onClick={generateContent}
          disabled={loading}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Content"}
        </button>
        
        {content && (
          <div className="mt-4 space-y-3">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-64 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <button
              onClick={copyToClipboard}
              className="w-full py-2 rounded-lg glass-strong text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Copy to Clipboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
