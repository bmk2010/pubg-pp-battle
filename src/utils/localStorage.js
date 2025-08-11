const PLAYER_DATA_KEY = 'pubg-battle-player-data';
const BATTLE_HISTORY_KEY = 'pubg-battle-history';

export const loadPlayerData = () => {
  try {
    const data = localStorage.getItem(PLAYER_DATA_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading player data:', error);
    return null;
  }
};

export const savePlayerData = (playerData) => {
  try {
    localStorage.setItem(PLAYER_DATA_KEY, JSON.stringify(playerData));
  } catch (error) {
    console.error('Error saving player data:', error);
  }
};

export const addBattleHistory = (battleData) => {
  try {
    const existingHistory = getBattleHistory();
    const newHistory = [battleData, ...existingHistory].slice(0, 50); // Keep last 50 battles
    localStorage.setItem(BATTLE_HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error('Error saving battle history:', error);
  }
};

export const getBattleHistory = () => {
  try {
    const data = localStorage.getItem(BATTLE_HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading battle history:', error);
    return [];
  }
};