import React, { useEffect, useState, createContext, useContext } from 'react';
interface ThemeContextProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}
const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);
export const useTheme = (): ThemeContextProps => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
interface ThemeProviderProps {
  children: React.ReactNode;
  initialDarkMode: boolean;
  toggleDarkMode: () => void;
}
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialDarkMode,
  toggleDarkMode: externalToggle
}) => {
  const [darkMode, setDarkMode] = useState(initialDarkMode);
  
  // Sync with external dark mode changes
  useEffect(() => {
    setDarkMode(initialDarkMode);
  }, [initialDarkMode]);
  
  // Internal toggle that calls external toggle
  const toggleDarkMode = () => {
    externalToggle();
  };
  
  const value = {
    darkMode,
    toggleDarkMode
  };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};