import React, { useEffect, useState, createContext, useContext } from 'react';
interface PetFish {
  name: string;
  level: number;
  stage: string;
  health: number;
  isResting: boolean;
}
interface GameContextType {
  petFish: PetFish;
  aquaBites: number;
  walletBalance: number;
  fishAnimation: string | null;
  autoRenewInsurance: boolean;
  feedFish: () => void;
  updateFishHealth: (amount: number) => void;
  levelUpFish: () => void;
  renameFish: (newName: string) => void;
  toggleAutoRenew: () => void;
}
const GameContext = createContext<GameContextType | undefined>(undefined);
export const GameProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  // Initial state
  const [petFish, setPetFish] = useState<PetFish>({
    name: 'Goldie',
    level: 2,
    stage: 'Baby',
    health: 75,
    isResting: false
  });
  const [aquaBites, setAquaBites] = useState(10);
  const [walletBalance, setWalletBalance] = useState(5000);
  const [fishAnimation, setFishAnimation] = useState<string | null>(null);
  const [autoRenewInsurance, setAutoRenewInsurance] = useState(true);
  // Feed the fish
  const feedFish = () => {
    if (aquaBites <= 0) return;
    // Play feeding animation
    setFishAnimation('feeding');
    // After animation completes
    setTimeout(() => {
      setFishAnimation(null);
      // Update fish health
      updateFishHealth(5);
      // Decrease aquabites
      setAquaBites(prev => Math.max(0, prev - 1));
      // Check if fish should level up
      if (petFish.health >= 100) {
        levelUpFish();
      }
    }, 1500);
  };
  // Update fish health
  const updateFishHealth = (amount: number) => {
    setPetFish(prev => ({
      ...prev,
      health: Math.min(100, Math.max(0, prev.health + amount))
    }));
  };
  // Level up fish
  const levelUpFish = () => {
    setPetFish(prev => {
      const newLevel = prev.level + 1;
      let newStage = prev.stage;
      if (newLevel >= 10) {
        newStage = 'Legendary';
      } else if (newLevel >= 7) {
        newStage = 'Adult';
      } else if (newLevel >= 4) {
        newStage = 'Juvenile';
      }
      return {
        ...prev,
        level: newLevel,
        stage: newStage,
        health: 50 // Reset health after level up
      };
    });
  };
  // Rename fish
  const renameFish = (newName: string) => {
    setPetFish(prev => ({
      ...prev,
      name: newName
    }));
  };
  // Toggle auto-renew insurance
  const toggleAutoRenew = () => {
    setAutoRenewInsurance(prev => !prev);
  };
  // Context value
  const value = {
    petFish,
    aquaBites,
    walletBalance,
    fishAnimation,
    autoRenewInsurance,
    feedFish,
    updateFishHealth,
    levelUpFish,
    renameFish,
    toggleAutoRenew
  };
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
// Hook for using the game context
export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};