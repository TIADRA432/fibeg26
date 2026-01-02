
import React, { useState, useEffect } from 'react';

const CountDown: React.FC = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date("2025-12-19T00:00:00") - +new Date();
    let timeLeft = {
      j: 0,
      h: 0,
      m: 0,
      s: 0
    };

    if (difference > 0) {
      timeLeft = {
        j: Math.floor(difference / (1000 * 60 * 60 * 24)),
        h: Math.floor((difference / (1000 * 60 * 60)) % 24),
        m: Math.floor((difference / 1000 / 60) % 60),
        s: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-6 my-4 md:my-8">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="w-12 h-12 md:w-20 md:h-20 bg-fibeg-red border-2 md:border-4 border-black shadow-comic flex items-center justify-center transform rotate-2">
            <span className="text-xl md:text-3xl font-comic-header text-white">{value}</span>
          </div>
          <span className="mt-1 font-comic-header text-[10px] md:text-base uppercase tracking-tighter bg-white px-1 border-2 border-black -rotate-2">{unit}</span>
        </div>
      ))}
    </div>
  );
};

export default CountDown;
