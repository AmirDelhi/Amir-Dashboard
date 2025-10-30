"use client";

import { useState } from "react";

export default function SEOAnalyzer() {
  const [url, setUrl] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyzeSEO = () => {
    if (!url) return;
    setLoading(true);
    
    setTimeout(() => {
      const score = Math.floor(Math.random() * 30) + 70;
      setAnalysis({
        score,
        title: url.includes("http") ? "Valid URL" : "Add https://",
        metaDescription: score > 80 ? "Good" : "Needs improvement",
        headings: Math.floor(Math.random() * 10) + 5,
        images: Math.floor(Math.random() * 20) + 10,
        links: Math.floor(Math.random() * 50) + 20,
        loadTime: (Math.random() * 2 + 1).toFixed(2) + "s",
        mobileOptimized: score > 75,
        recommendations: [
          "Add more descriptive meta tags",
          "Optimize image sizes",
          "Improve page load speed",
          "Add alt text to images"
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="glass rounded-2xl p-6 h-full">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">SEO Analyzer</h3>
      <div className="space-y-4">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter website URL"
          className="w-full px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={analyzeSEO}
          disabled={loading}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze SEO"}
        </button>
        
        {analysis && (
          <div className="mt-6 space-y-4">
            <div className="glass-strong rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-semibold">SEO Score</span>
                <span className={`text-3xl font-bold ${analysis.score > 80 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {analysis.score}/100
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className="gradient-secondary h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${analysis.score}%` }}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-strong rounded-lg p-3">
                <p className="text-sm text-gray-400">Headings</p>
                <p className="text-xl font-bold">{analysis.headings}</p>
              </div>
              <div className="glass-strong rounded-lg p-3">
                <p className="text-sm text-gray-400">Images</p>
                <p className="text-xl font-bold">{analysis.images}</p>
              </div>
              <div className="glass-strong rounded-lg p-3">
                <p className="text-sm text-gray-400">Links</p>
                <p className="text-xl font-bold">{analysis.links}</p>
              </div>
              <div className="glass-strong rounded-lg p-3">
                <p className="text-sm text-gray-400">Load Time</p>
                <p className="text-xl font-bold">{analysis.loadTime}</p>
              </div>
            </div>
            
            <div className="glass-strong rounded-lg p-4">
              <h4 className="font-semibold mb-2">Recommendations</h4>
              <ul className="space-y-2">
                {analysis.recommendations.map((rec: string, i: number) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start">
                    <span className="text-secondary mr-2">•</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
