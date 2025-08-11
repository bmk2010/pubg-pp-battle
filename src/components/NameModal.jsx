import React, { useState } from 'react';

function NameModal({ isOpen, onClose, gameState, setGameState, hasExistingPlayer }) {
  const [playerName, setPlayerName] = useState(gameState.playerName || '');
  const [opponentName, setOpponentName] = useState(gameState.opponentName || '');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (playerName.trim() && opponentName.trim()) {
      setGameState(prev => ({
        ...prev,
        playerName: playerName.trim(),
        opponentName: opponentName.trim()
      }));
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 max-w-md w-full border border-orange-500/30">
        <h3 className="text-xl font-bold text-white text-center mb-6">Battle Setup</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!hasExistingPlayer && (
            <div>
              <label className="block text-white font-semibold mb-2">Your Name:</label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-orange-500 focus:outline-none"
                placeholder="Enter your nickname"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-white font-semibold mb-2">Opponent's Name:</label>
            <input
              type="text"
              value={opponentName}
              onChange={(e) => setOpponentName(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-orange-500 focus:outline-none"
              placeholder="Enter opponent's nickname"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold rounded-lg transition-all transform hover:scale-105"
          >
            Start Battle
          </button>
        </form>
      </div>
    </div>
  );
}

export default NameModal;