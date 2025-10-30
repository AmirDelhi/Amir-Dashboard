"use client";

import { useState } from "react";

export default function RandomQuote() {
  const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
    { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" }
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const getRandomQuote = () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
  };

  return (
    <div className="glass rounded-2xl p-6 h-full flex flex-col justify-center">
      <h3 className="text-2xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">Random Quote</h3>
      
      <div className="glass-strong rounded-lg p-6 mb-6">
        <p className="text-xl italic mb-4">"{quote.text}"</p>
        <p className="text-right text-gray-400">— {quote.author}</p>
      </div>
      
      <button
        onClick={getRandomQuote}
        className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
      >
        Get New Quote
      </button>
    </div>
  );
}
