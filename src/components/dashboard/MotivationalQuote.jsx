import React, { useState, useEffect } from 'react';
import { Quote, RefreshCw } from 'lucide-react';

const MotivationalQuote = () => {
  const quotes = [
    {
      text: "The only bad workout is the one that didn't happen.",
      author: "Unknown"
    },
    {
      text: "Push yourself because no one else is going to do it for you.",
      author: "Unknown"
    },
    {
      text: "Your body can stand almost anything. It's your mind you have to convince.",
      author: "Unknown"
    },
    {
      text: "Success starts with self-discipline.",
      author: "Unknown"
    },
    {
      text: "The pain you feel today will be the strength you feel tomorrow.",
      author: "Unknown"
    },
    {
      text: "Don't limit your challenges. Challenge your limits.",
      author: "Unknown"
    },
    {
      text: "The only way to define your limits is by going beyond them.",
      author: "Unknown"
    },
    {
      text: "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.",
      author: "Christian D. Larson"
    },
    {
      text: "The last three or four reps is what makes the muscle grow.",
      author: "Arnold Schwarzenegger"
    },
    {
      text: "The body achieves what the mind believes.",
      author: "Unknown"
    },
  ];

  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Set random quote on mount
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(randomQuote);
  }, []);

  const getNewQuote = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setCurrentQuote(randomQuote);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="mt-2 flex items-start gap-3">
      <Quote size={20} className="text-purple-500 flex-shrink-0 mt-1" />
      <div className="flex-1">
        <p className={`text-gray-600 dark:text-gray-400 italic transition-opacity duration-300 ${
          isAnimating ? 'opacity-0' : 'opacity-100'
        }`}>
          "{currentQuote.text}"
        </p>
        {currentQuote.author && (
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
            — {currentQuote.author}
          </p>
        )}
      </div>
      <button
        onClick={getNewQuote}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        title="New quote"
      >
        <RefreshCw size={16} className={`text-gray-400 ${isAnimating ? 'animate-spin' : ''}`} />
      </button>
    </div>
  );
};

export default MotivationalQuote;