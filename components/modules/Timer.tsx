"use client";

import { useState, useEffect } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setSeconds(0);
    setIsActive(false);
  };

  const formatTime = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass rounded-2xl p-6 h-full flex flex-col justify-center">
      <h3 className="text-2xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">Timer</h3>
      
      <div className="glass-strong rounded-lg p-8 text-center mb-6">
        <div className="text-5xl font-bold font-mono">{formatTime(seconds)}</div>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={toggle}
          className={`py-4 rounded-lg font-semibold text-lg transition-all ${
            isActive ? "bg-yellow-500/20 text-yellow-400" : "gradient-primary text-white"
          }`}
        >
          {isActive ? "Pause" : "Start"}
        </button>
        <button
          onClick={reset}
          className="py-4 rounded-lg glass-strong font-semibold text-lg hover:bg-white/10 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
