import React, { useState, useEffect } from "react";
import PlayerCard from "./PlayerCard";
import Timer from "./Timer";
import GiftModal from "./GiftModal";
import QuantityModal from "./QuantityModal";
import NameModal from "./NameModal";
import ResultModal from "./ResultModal";
import { gifts } from "../utils/gameData";
import { addBattleHistory } from "../utils/localStorage";

function GameScreen({
  gameState,
  setGameState,
  playerData,
  updatePlayerData,
  onBack,
  resetGame,
}) {
  const [showNameModal, setShowNameModal] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [selectedGift, setSelectedGift] = useState(null);
  const [battleHistory, setBattleHistory] = useState([]);
  const [giftAnimation, setGiftAnimation] = useState(null);

  useEffect(() => {
    // Check if we need to show name modal
    if (!gameState.playerName || !gameState.opponentName) {
      setShowNameModal(true);
    }
  }, [gameState.playerName, gameState.opponentName]);

  useEffect(() => {
    let interval;
    if (gameState.gameActive && gameState.timeLeft > 0) {
      interval = setInterval(() => {
        setGameState((prev) => ({
          ...prev,
          timeLeft: prev.timeLeft - 1,
        }));
      }, 1000);
    } else if (gameState.timeLeft === 0 && gameState.gameActive) {
      // Game ended
      setGameState((prev) => ({ ...prev, gameActive: false }));
      handleGameEnd();
    }

    return () => clearInterval(interval);
  }, [gameState.gameActive, gameState.timeLeft]);

  useEffect(() => {
    let opponentInterval;
    if (gameState.gameActive) {
      const intervals = {
        easy: 7000,
        normal: 5000,
        hard: 3000,
        expert: 2000,
        crazy: 1000,
      };

      opponentInterval = setInterval(() => {
        handleOpponentAction();
      }, intervals[gameState.difficulty]);
    }

    return () => clearInterval(opponentInterval);
  }, [gameState.gameActive, gameState.difficulty]);

  const handleOpponentAction = () => {
    const opponentBehavior = {
      easy: () => {
        const availableGifts = gifts.filter((g) =>
          ["chicken", "motorcycle", "dollar"].includes(g.id)
        );
        const randomGift =
          availableGifts[Math.floor(Math.random() * availableGifts.length)];
        return { gift: randomGift, quantity: 1 };
      },
      normal: () => {
        const availableGifts = gifts.filter((g) =>
          ["chicken", "motorcycle", "dollar"].includes(g.id)
        );
        const randomGift =
          availableGifts[Math.floor(Math.random() * availableGifts.length)];
        return { gift: randomGift, quantity: 2 };
      },
      hard: () => {
        const availableGifts = gifts.filter((g) =>
          ["motorcycle", "dollar", "2d-airplane"].includes(g.id)
        );
        const randomGift =
          availableGifts[Math.floor(Math.random() * availableGifts.length)];
        return { gift: randomGift, quantity: 1 };
      },
      expert: () => {
        const availableGifts = gifts.filter((g) =>
          ["dollar", "2d-airplane", "supercar"].includes(g.id)
        );
        const randomGift =
          availableGifts[Math.floor(Math.random() * availableGifts.length)];
        return { gift: randomGift, quantity: 2 };
      },
      crazy: () => {
        const results = [];
        for (let i = 0; i < 5; i++) {
          const randomGift = gifts[Math.floor(Math.random() * gifts.length)];
          let quantity = 1;
          if (randomGift.id === "2d-airplane") quantity = Math.min(3, quantity);
          if (randomGift.id === "supercar") quantity = Math.min(2, quantity);
          if (randomGift.id === "3d-airplane") quantity = 1;
          results.push({ gift: randomGift, quantity });
        }
        return results;
      },
    };

    const action = opponentBehavior[gameState.difficulty]();
    const actions = Array.isArray(action) ? action : [action];

    actions.forEach(({ gift, quantity }) => {
      const totalValue = gift.value * quantity;
      setGameState((prev) => ({
        ...prev,
        opponentScore: prev.opponentScore + totalValue,
      }));

      const historyEntry = {
        timestamp: new Date().toISOString(),
        sender: gameState.opponentName,
        recipient: gameState.opponentName,
        gift: gift.name,
        quantity,
        value: totalValue,
      };

      setBattleHistory((prev) => [...prev, historyEntry]);
    });
  };

  const handleSendGift = (giftId, quantity) => {
    const gift = gifts.find((g) => g.id === giftId);
    const totalValue = gift.value * quantity;

    setGameState((prev) => ({
      ...prev,
      playerScore: prev.playerScore + totalValue,
    }));

    const historyEntry = {
      timestamp: new Date().toISOString(),
      sender: gameState.playerName,
      recipient: gameState.playerName,
      gift: gift.name,
      quantity,
      value: totalValue,
    };

    setBattleHistory((prev) => [...prev, historyEntry]);

    // Show animation for premium gifts
    if (["supercar", "3d-airplane"].includes(giftId)) {
      setGiftAnimation({ gift, quantity });
      setTimeout(() => setGiftAnimation(null), 3000);
    }

    setShowQuantityModal(false);
    setShowGiftModal(false);
    setSelectedGift(null);
  };

  const handleGameEnd = () => {
    const isWin = gameState.playerScore > gameState.opponentScore;

    if (isWin) {
      const newWins = (playerData?.wins || 0) + 1;
      const newDefeated = [
        ...(playerData?.defeated || []),
        gameState.opponentName,
      ];
      const newTotalPopularity =
        (playerData?.totalPopularity || 0) + gameState.playerScore;

      updatePlayerData({
        playerName: gameState.playerName,
        wins: newWins,
        defeated: newDefeated,
        totalPopularity: newTotalPopularity,
      });
    }

    // Save battle history
    addBattleHistory({
      date: new Date().toISOString(),
      playerName: gameState.playerName,
      opponentName: gameState.opponentName,
      difficulty: gameState.difficulty,
      playerScore: gameState.playerScore,
      opponentScore: gameState.opponentScore,
      isWin,
      history: battleHistory,
    });

    setShowResultModal(true);
  };

  const startGame = () => {
    setGameState((prev) => ({ ...prev, gameActive: true }));
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        {!gameState.gameActive && (
          <button
            onClick={onBack}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Back to Difficulty
          </button>
        )}
        <Timer timeLeft={gameState.timeLeft} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <PlayerCard
          name={gameState.opponentName}
          score={gameState.opponentScore}
          isPlayer={false}
        />
        <PlayerCard
          name={gameState.playerName}
          score={gameState.playerScore}
          isPlayer={true}
        />
      </div>

      <div className="text-center space-y-4">
        {!gameState.gameActive && gameState.timeLeft === 90 && (
          <button
            onClick={startGame}
            className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white text-xl font-bold rounded-lg transform hover:scale-105 transition-all"
          >
            START BATTLE
          </button>
        )}

        {gameState.gameActive && (
          <button
            onClick={() => setShowGiftModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold rounded-lg transform hover:scale-105 transition-all"
          >
            Send Gift 🎁
          </button>
        )}
      </div>

      {/* Gift Animation */}
      {giftAnimation && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="animate-ping bg-yellow-400 rounded-full p-8 text-6xl">
            {giftAnimation.gift.emoji}
          </div>
        </div>
      )}

      {/* Modals */}
      <NameModal
        isOpen={showNameModal}
        onClose={() => setShowNameModal(false)}
        gameState={gameState}
        setGameState={setGameState}
        hasExistingPlayer={!!playerData?.playerName}
      />

      <GiftModal
        isOpen={showGiftModal}
        onClose={() => setShowGiftModal(false)}
        onSelectGift={(gift) => {
          setSelectedGift(gift);
          setShowGiftModal(false);
          setShowQuantityModal(true);
        }}
      />

      <QuantityModal
        isOpen={showQuantityModal}
        onClose={() => {
          setShowQuantityModal(false);
          setSelectedGift(null);
        }}
        gift={selectedGift}
        onSend={handleSendGift}
      />

      <ResultModal
        isOpen={showResultModal}
        onClose={() => {
          setShowResultModal(false);
          resetGame();
        }}
        playerScore={gameState.playerScore}
        opponentScore={gameState.opponentScore}
        playerName={gameState.playerName}
        opponentName={gameState.opponentName}
      />
    </div>
  );
}

export default GameScreen;
