import React from 'react';
import { Trophy, Target } from 'lucide-react';

function ResultModal({ isOpen, onClose, playerScore, opponentScore, playerName, opponentName }) {
  if (!isOpen) return null;

  const isWin = playerScore > opponentScore;
  const isDraw = playerScore === opponentScore;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 max-w-md w-full border border-orange-500/30 text-center">
        <div className="mb-6">
          {isDraw ? (
            <Target size={64} className="mx-auto text-yellow-500 mb-4" />
          ) : (
            <Trophy size={64} className={`mx-auto mb-4 ${isWin ? 'text-yellow-500' : 'text-gray-500'}`} />
          )}
          
          <h3 className={`text-2xl font-bold mb-2 ${
            isDraw ? 'text-yellow-400' : isWin ? 'text-green-400' : 'text-red-400'
          }`}>
            {isDraw ? 'Draw!' : isWin ? 'Victory!' : 'Defeat!'}
          </h3>
        </div>

        <div className="space-y-4 mb-6">
          <div className={`p-3 rounded-lg ${isWin ? 'bg-green-800/50' : 'bg-blue-800/50'} border ${isWin ? 'border-green-400' : 'border-blue-400'}`}>
            <p className="text-white font-semibold">{playerName}</p>
            <p className="text-2xl font-bold text-green-400">{playerScore.toLocaleString()} PP</p>
          </div>

          <div className="text-white text-lg font-bold">VS</div>

          <div className={`p-3 rounded-lg ${!isWin && !isDraw ? 'bg-green-800/50 border-green-400' : 'bg-red-800/50 border-red-400'} border`}>
            <p className="text-white font-semibold">{opponentName}</p>
            <p className="text-2xl font-bold text-red-400">{opponentScore.toLocaleString()} PP</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold rounded-lg transition-all transform hover:scale-105"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}

export default ResultModal;