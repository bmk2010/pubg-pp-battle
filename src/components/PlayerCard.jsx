import React from 'react';
import { User } from 'lucide-react';

function PlayerCard({ name, score, isPlayer }) {
  return (
    <div className={`bg-gradient-to-br ${isPlayer ? 'from-blue-800 to-blue-900' : 'from-red-800 to-red-900'} p-6 rounded-xl border ${isPlayer ? 'border-blue-400' : 'border-red-400'} shadow-lg`}>
      <div className="text-center">
        <div className={`inline-flex items-center justify-center w-20 h-20 ${isPlayer ? 'bg-blue-600' : 'bg-red-600'} rounded-full mb-4`}>
          <User size={40} className="text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
        <div className={`text-3xl font-bold ${isPlayer ? 'text-blue-300' : 'text-red-300'} mb-2`}>
          {score.toLocaleString()} PP
        </div>
        <div className={`px-3 py-1 ${isPlayer ? 'bg-blue-600' : 'bg-red-600'} rounded-full text-white text-sm font-semibold`}>
          {isPlayer ? 'YOU' : 'OPPONENT'}
        </div>
      </div>
    </div>
  );
}

export default PlayerCard;