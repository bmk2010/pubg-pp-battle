import React, { useState, useEffect } from "react";
import DifficultySelect from "./components/DifficultySelect";
import GameScreen from "./components/GameScreen";
import Profile from "./components/Profile";
import History from "./components/History";
import { loadPlayerData, savePlayerData } from "./utils/localStorage";

function App() {
  const [currentScreen, setCurrentScreen] = useState("difficulty");
  const [gameState, setGameState] = useState({
    difficulty: "easy",
    playerName: "",
    opponentName: "",
    playerScore: 0,
    opponentScore: 0,
    gameActive: false,
    timeLeft: 90,
  });
  const [playerData, setPlayerData] = useState(null);

  useEffect(() => {
    const data = loadPlayerData();
    if (data) {
      setPlayerData(data);
      if (data.playerName) {
        setGameState((prev) => ({ ...prev, playerName: data.playerName }));
      }
    }
  }, []);

  const updatePlayerData = (updates) => {
    const newData = { ...playerData, ...updates };
    setPlayerData(newData);
    savePlayerData(newData);
  };

  const resetGame = () => {
    setGameState((prev) => ({
      ...prev,
      playerScore: 0,
      opponentScore: 0,
      gameActive: false,
      timeLeft: 90,
    }));
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "difficulty":
        return (
          <DifficultySelect
            onSelect={(difficulty) => {
              setGameState((prev) => ({ ...prev, difficulty }));
              setCurrentScreen("game");
            }}
          />
        );
      case "game":
        return (
          <GameScreen
            gameState={gameState}
            setGameState={setGameState}
            playerData={playerData}
            updatePlayerData={updatePlayerData}
            onBack={() => setCurrentScreen("difficulty")}
            resetGame={resetGame}
          />
        );
      case "profile":
        return (
          <Profile
            playerData={playerData}
            onBack={() => setCurrentScreen("game")}
          />
        );
      case "history":
        return (
          <History
            playerData={playerData}
            onBack={() => setCurrentScreen("game")}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-orange-900">
      {/* Navigation Header */}
      <div className="bg-black/50 backdrop-blur-sm border-b border-orange-500/30 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-400 tracking-wider">
            PUBG BATTLE ARENA
          </h1>
          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentScreen("profile")}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors font-semibold"
            >
              Profile
            </button>
            <button
              onClick={() => setCurrentScreen("history")}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors font-semibold"
            >
              History
            </button>
          </div>
        </div>
      </div>

      {renderScreen()}
    </div>
  );
}

export default App;
