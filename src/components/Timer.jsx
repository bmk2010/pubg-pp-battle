import React from 'react';
import { Clock } from 'lucide-react';

function Timer({ timeLeft }) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isUrgent = timeLeft <= 30;

  return (
    <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
      isUrgent 
        ? 'bg-red-600 text-white animate-pulse' 
        : 'bg-orange-600 text-white'
    } font-bold text-lg`}>
      <Clock size={20} />
      <span>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
}

export default Timer;