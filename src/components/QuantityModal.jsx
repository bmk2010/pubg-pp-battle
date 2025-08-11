import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';

function QuantityModal({ isOpen, onClose, gift, onSend }) {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !gift) return null;

  const totalValue = gift.value * quantity;

  const handleSend = () => {
    onSend(gift.id, quantity);
    setQuantity(1);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 max-w-sm w-full border border-orange-500/30">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white">Send Gift</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="text-center mb-6">
          <div className="text-4xl mb-2">{gift.emoji}</div>
          <h4 className="text-lg font-semibold text-white mb-2">{gift.name}</h4>
          <p className="text-orange-400 font-bold">{gift.value.toLocaleString()} PP each</p>
        </div>

        <div className="mb-6">
          <label className="block text-white font-semibold mb-2">Quantity:</label>
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Minus size={16} />
            </button>
            <span className="text-2xl font-bold text-white w-12 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="text-center mb-6">
          <p className="text-gray-300">Total Value:</p>
          <p className="text-2xl font-bold text-green-400">{totalValue.toLocaleString()} PP</p>
        </div>

        <button
          onClick={handleSend}
          className="w-full py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold rounded-lg transition-all transform hover:scale-105"
        >
          Send Gift 🎁
        </button>
      </div>
    </div>
  );
}

export default QuantityModal;