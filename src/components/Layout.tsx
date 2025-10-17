import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useTheme } from '../contexts/ThemeContext';
import { FloatingAIBubble } from './FloatingAIBubble';
interface LayoutProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}
export function Layout({
  darkMode,
  toggleDarkMode
}: LayoutProps) {
  const {
    darkMode: contextDarkMode
  } = useTheme();
  return <div className={`min-h-screen ${contextDarkMode ? 'dark bg-ocean-deep' : 'bg-soft-white'} transition-colors duration-300`}>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
          <main className={`flex-1 overflow-y-auto p-4 sm:p-6 ${contextDarkMode ? 'bg-ocean-deep text-soft-white' : 'bg-soft-white text-ocean-deep'}`}>
            <Outlet />
          </main>
        </div>
      </div>
      <FloatingAIBubble persistent={true} />
    </div>;
}