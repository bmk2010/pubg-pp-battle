import { ArrowLeft, Calendar, Trophy, Target } from "lucide-react";
import { getBattleHistory } from "../utils/localStorage";

function History({ playerData, onBack }) {
  const battleHistory = getBattleHistory();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors mr-4"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <h2 className="text-3xl font-bold text-white">Battle History</h2>
      </div>

      {battleHistory.length === 0 ? (
        <div className="text-center py-12">
          <Target size={64} className="mx-auto text-gray-500 mb-4" />
          <p className="text-gray-400 text-lg">
            No battles fought yet. Start your first battle to see history here!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {battleHistory.map((battle, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-600"
            >
              {/* Battle Summary */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-gray-400" />
                    <span className="text-gray-300 text-sm">
                      {new Date(battle.date).toLocaleDateString()}{" "}
                      {new Date(battle.date).toLocaleTimeString()}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      battle.difficulty === "easy"
                        ? "bg-green-800 text-green-300"
                        : battle.difficulty === "normal"
                        ? "bg-blue-800 text-blue-300"
                        : battle.difficulty === "hard"
                        ? "bg-orange-800 text-orange-300"
                        : battle.difficulty === "expert"
                        ? "bg-purple-800 text-purple-300"
                        : "bg-red-800 text-red-300"
                    }`}
                  >
                    {battle.difficulty.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {battle.isWin ? (
                    <Trophy className="text-yellow-500" size={20} />
                  ) : (
                    <Target className="text-gray-500" size={20} />
                  )}
                  <span
                    className={`font-bold ${
                      battle.isWin ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {battle.isWin ? "VICTORY" : "DEFEAT"}
                  </span>
                </div>
              </div>

              {/* Battle Result */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div
                  className={`p-3 rounded-lg ${
                    battle.isWin
                      ? "bg-green-800/30 border border-green-400"
                      : "bg-blue-800/30 border border-blue-400"
                  }`}
                >
                  <p className="text-white font-semibold">
                    {battle.playerName}
                  </p>
                  <p className="text-xl font-bold text-green-400">
                    {battle.playerScore.toLocaleString()} PP
                  </p>
                </div>
                <div
                  className={`p-3 rounded-lg ${
                    !battle.isWin
                      ? "bg-green-800/30 border border-green-400"
                      : "bg-red-800/30 border border-red-400"
                  }`}
                >
                  <p className="text-white font-semibold">
                    {battle.opponentName}
                  </p>
                  <p className="text-xl font-bold text-red-400">
                    {battle.opponentScore.toLocaleString()} PP
                  </p>
                </div>
              </div>

              {/* Detailed History */}
              <details className="mt-4">
                <summary className="cursor-pointer text-orange-400 hover:text-orange-300 font-semibold">
                  View Detailed Gift History ({battle.history?.length || 0}{" "}
                  actions)
                </summary>
                <div className="mt-4 bg-black/20 rounded-lg p-4 max-h-60 overflow-y-auto">
                  {battle.history && battle.history.length > 0 ? (
                    <div className="space-y-2">
                      {battle.history.map((action, actionIndex) => (
                        <div
                          key={actionIndex}
                          className="flex items-center justify-between py-2 px-3 bg-gray-700/50 rounded text-sm"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-gray-300">
                              {new Date(action.timestamp).toLocaleTimeString()}
                            </span>
                            <span className="text-white font-semibold">
                              {action.sender}
                            </span>
                            <span className="text-gray-400">sent</span>
                            <span className="text-orange-300">
                              {action.quantity}x {action.gift}
                            </span>
                          </div>
                          <span className="text-green-400 font-bold">
                            +{action.value.toLocaleString()} PP
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-400 text-center">
                      No detailed history available for this battle
                    </p>
                  )}
                </div>
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
