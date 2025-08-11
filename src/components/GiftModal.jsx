import React from 'react';
import { X } from 'lucide-react';
import { gifts } from '../utils/gameData';

function GiftModal({ isOpen, onClose, onSelectGift }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 max-w-md w-full border border-orange-500/30">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white">Select Gift</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-3">
          {gifts.map((gift) => (
            <button
              key={gift.id}
              onClick={() => onSelectGift(gift)}
              className="w-full flex items-center justify-between p-4 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors border border-gray-600 hover:border-orange-500"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{gift.emoji}</span>
                <span className="text-white font-semibold">{gift.name}</span>
              </div>
              <span className="text-orange-400 font-bold">
                {gift.value.toLocaleString()} PP
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GiftModal;