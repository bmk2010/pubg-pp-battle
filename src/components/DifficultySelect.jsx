import React from 'react';
import { Target, Zap, Flame, Crown, Skull } from 'lucide-react';

const difficulties = [
  {
    id: 'easy',
    name: 'Easy',
    icon: Target,
    description: 'Every 7s: 1 random gift (Chicken, Motorcycle, Dollar)',
    color: 'from-green-600 to-green-700',
    textColor: 'text-green-400'
  },
  {
    id: 'normal',
    name: 'Normal',
    icon: Zap,
    description: 'Every 5s: 2 same gifts (Chicken, Motorcycle, Dollar)',
    color: 'from-blue-600 to-blue-700',
    textColor: 'text-blue-400'
  },
  {
    id: 'hard',
    name: 'Hard',
    icon: Flame,
    description: 'Every 3s: 1 random gift (Motorcycle, Dollar, 2D Airplane)',
    color: 'from-orange-600 to-orange-700',
    textColor: 'text-orange-400'
  },
  {
    id: 'expert',
    name: 'Expert',
    icon: Crown,
    description: 'Every 2s: 2 same gifts (Dollar, 2D Airplane, Supercar)',
    color: 'from-purple-600 to-purple-700',
    textColor: 'text-purple-400'
  },
  {
    id: 'crazy',
    name: 'Crazy',
    icon: Skull,
    description: 'Every 1s: 5 random gifts (limited quantities for premium)',
    color: 'from-red-600 to-red-700',
    textColor: 'text-red-400'
  }
];

function DifficultySelect({ onSelect }) {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Choose Battle Difficulty</h2>
        <p className="text-gray-300 text-lg">Select your opponent's challenge level</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {difficulties.map((difficulty) => {
          const IconComponent = difficulty.icon;
          return (
            <div
              key={difficulty.id}
              onClick={() => onSelect(difficulty.id)}
              className={`bg-gradient-to-br ${difficulty.color} p-6 rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl border border-white/10`}
            >
              <div className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${difficulty.textColor} bg-white/10 rounded-full mb-4`}>
                  <IconComponent size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{difficulty.name}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{difficulty.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <div className="bg-black/30 rounded-lg p-4 border border-orange-500/30">
          <p className="text-orange-300 text-sm">
            💡 <strong>Tip:</strong> Higher difficulties mean more aggressive opponents with better gifts!
          </p>
        </div>
      </div>
    </div>
  );
}

export default DifficultySelect;