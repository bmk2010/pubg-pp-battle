import { User, Trophy, Target, ArrowLeft } from "lucide-react";

function Profile({ playerData, onBack }) {
  const wins = playerData?.wins || 0;
  const defeated = playerData?.defeated || [];
  const totalPopularity = playerData?.totalPopularity || 0;
  const playerName = playerData?.playerName || "Unknown Player";

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors mr-4"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <h2 className="text-3xl font-bold text-white">Player Profile</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-gradient-to-br from-blue-800 to-blue-900 p-6 rounded-xl border border-blue-400 shadow-lg">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-4">
              <User size={40} className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{playerName}</h3>
            <div className="text-sm text-blue-300">Battle Champion</div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="bg-gradient-to-br from-green-800 to-green-900 p-6 rounded-xl border border-green-400 shadow-lg">
          <div className="text-center">
            <Trophy size={32} className="mx-auto text-green-400 mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">
              Total Wins
            </h4>
            <p className="text-3xl font-bold text-green-400">{wins}</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-800 to-orange-900 p-6 rounded-xl border border-orange-400 shadow-lg">
          <div className="text-center">
            <Target size={32} className="mx-auto text-orange-400 mb-4" />
            <h4 className="text-lg font-semibold text-white mb-2">
              Total Popularity
            </h4>
            <p className="text-2xl font-bold text-orange-400">
              {totalPopularity.toLocaleString()} PP
            </p>
          </div>
        </div>
      </div>

      {/* Defeated Opponents */}
      <div className="mt-8 bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-600">
        <h4 className="text-xl font-bold text-white mb-4">
          Defeated Opponents
        </h4>
        {defeated.length === 0 ? (
          <p className="text-gray-400">
            No opponents defeated yet. Start battling to build your record!
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {defeated.map((opponent, index) => (
              <div
                key={index}
                className="bg-gray-700 p-3 rounded-lg text-center border border-gray-600"
              >
                <p className="text-white font-semibold truncate">{opponent}</p>
                <p className="text-xs text-gray-400">Defeated</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Achievements */}
      <div className="mt-8 bg-gradient-to-br from-purple-800 to-purple-900 p-6 rounded-xl border border-purple-400">
        <h4 className="text-xl font-bold text-white mb-4">Achievements</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            className={`p-4 rounded-lg border ${
              wins >= 1
                ? "bg-yellow-800/50 border-yellow-400"
                : "bg-gray-700 border-gray-600"
            }`}
          >
            <div className="flex items-center space-x-3">
              <Trophy
                className={wins >= 1 ? "text-yellow-400" : "text-gray-500"}
                size={24}
              />
              <div>
                <p className="text-white font-semibold">First Victory</p>
                <p className="text-xs text-gray-300">Win your first battle</p>
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg border ${
              wins >= 5
                ? "bg-yellow-800/50 border-yellow-400"
                : "bg-gray-700 border-gray-600"
            }`}
          >
            <div className="flex items-center space-x-3">
              <Trophy
                className={wins >= 5 ? "text-yellow-400" : "text-gray-500"}
                size={24}
              />
              <div>
                <p className="text-white font-semibold">Battle Veteran</p>
                <p className="text-xs text-gray-300">Win 5 battles</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
