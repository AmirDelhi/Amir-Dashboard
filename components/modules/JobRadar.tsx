"use client";

import { useState } from "react";

export default function JobRadar() {
  const [keyword, setKeyword] = useState("");
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const searchJobs = () => {
    if (!keyword) return;
    setLoading(true);
    
    setTimeout(() => {
      const mockJobs = [
        { id: 1, title: `Senior ${keyword} Developer`, company: "Tech Corp", location: "Remote", salary: "$120k - $180k", type: "Full-time" },
        { id: 2, title: `${keyword} Engineer`, company: "StartupXYZ", location: "New York", salary: "$100k - $150k", type: "Full-time" },
        { id: 3, title: `Junior ${keyword} Specialist`, company: "Innovation Labs", location: "San Francisco", salary: "$80k - $110k", type: "Full-time" },
        { id: 4, title: `${keyword} Consultant`, company: "Consulting Group", location: "Remote", salary: "$90k - $140k", type: "Contract" },
        { id: 5, title: `Lead ${keyword} Architect`, company: "Enterprise Solutions", location: "Austin", salary: "$150k - $200k", type: "Full-time" },
      ];
      setJobs(mockJobs);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="glass rounded-2xl p-6 h-full overflow-auto scrollbar-hide">
      <h3 className="text-2xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">Job Radar</h3>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && searchJobs()}
            placeholder="Enter job title or keyword"
            className="flex-1 px-4 py-3 rounded-lg glass-strong text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={searchJobs}
            disabled={loading}
            className="px-6 py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "..." : "Search"}
          </button>
        </div>
        
        {jobs.length > 0 && (
          <div className="space-y-3">
            {jobs.map((job) => (
              <div key={job.id} className="glass-strong rounded-lg p-4 hover:bg-white/10 transition-colors cursor-pointer">
                <h4 className="font-semibold text-lg mb-2">{job.title}</h4>
                <div className="space-y-1 text-sm text-gray-300">
                  <p>🏢 {job.company}</p>
                  <p>📍 {job.location}</p>
                  <p>💰 {job.salary}</p>
                  <p>⏰ {job.type}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {jobs.length === 0 && !loading && (
          <div className="glass-strong rounded-lg p-8 text-center text-gray-400">
            <p>Enter a keyword to find jobs</p>
          </div>
        )}
      </div>
    </div>
  );
}
