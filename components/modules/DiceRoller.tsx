"use client";

import { useState } from "react";

export default function DiceRoller() {
  const [dice, setDice] = useState([1, 1]);
  const [rolling, setRolling] = useState(false);

  const rollDice = () => {
    setRolling(true);
    
    let count = 0;
    const interval = setInterval(() => {
      setDice([
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1
      ]);
      count++;
      
      if (count >= 10) {
        clearInterval(interval);
        setRolling(false);
      }
    }, 100);
  };

  const getDiceEmoji = (num: number) => {
    const emojis = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    return emojis[num - 1];
  };

  return (
    <div className="glass rounded-2xl p-6 h-full flex flex-col justify-center">
      <h3 className="text-2xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">Dice Roller</h3>
      
      <div className="glass-strong rounded-lg p-8 mb-6">
        <div className="flex justify-center gap-6 mb-6">
          <div className="text-8xl">{getDiceEmoji(dice[0])}</div>
          <div className="text-8xl">{getDiceEmoji(dice[1])}</div>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-2">Total</p>
          <p className="text-5xl font-bold text-primary">{dice[0] + dice[1]}</p>
        </div>
      </div>
      
      <button
        onClick={rollDice}
        disabled={rolling}
        className="w-full py-4 rounded-lg gradient-primary text-white font-semibold text-lg hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {rolling ? "Rolling..." : "Roll Dice"}
      </button>
    </div>
  );
}
