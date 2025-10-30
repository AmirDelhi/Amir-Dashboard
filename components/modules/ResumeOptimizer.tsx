"use client";

import { useState } from "react";

export default function ResumeOptimizer() {
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);

  const analyzeResume = () => {
    if (!resumeText) return;
    
    const wordCount = resumeText.split(/\s+/).length;
    const hasEmail = /@/.test(resumeText);
    const hasPhone = /\d{3}[-.]?\d{3}[-.]?\d{4}/.test(resumeText);
    const score = Math.min(100, Math.floor((wordCount / 5) + (hasEmail ? 20 : 0) + (hasPhone ? 20 : 0)));
    
    setAnalysis({
      score,
      wordCount,
      hasEmail,
      hasPhone,
      suggestions: [
        !hasEmail && "Add your email address",
        !hasPhone && "Include phone number",
        wordCount < 200 && "Add more details about your experience",
        "Use action verbs to describe achievements",
        "Quantify your accomplishments with numbers"
      ].filter(Boolean)
    });
  };

  return (
    <div className="glass rounded-2xl p-6 h-full overflow-auto scrollbar-hide">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Resume Optimizer</h3>
      
      <div className="space-y-4">
        <textarea
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Paste your resume text here..."
          className="w-full h-48 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        
        <button
          onClick={analyzeResume}
          className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Analyze Resume
        </button>
        
        {analysis && (
          <div className="space-y-4">
            <div className="glass-strong rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold">Resume Score</span>
                <span className={`text-2xl font-bold ${analysis.score > 70 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {analysis.score}/100
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="gradient-secondary h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${analysis.score}%` }}
                />
              </div>
            </div>
            
            <div className="glass-strong rounded-lg p-4">
              <h4 className="font-semibold mb-2">Suggestions</h4>
              <ul className="space-y-2">
                {analysis.suggestions.map((suggestion: string, i: number) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start">
                    <span className="text-secondary mr-2">✓</span>
                    {suggestion}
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
