import React, { useEffect } from 'react';
import { SuperAdminSidebar } from '../components/SuperAdminSidebar';
import { Header } from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface SuperAdminLayoutProps {
  children?: React.ReactNode;
}
export function SuperAdminLayout({
  children
}: SuperAdminLayoutProps) {
  const {
    user
  } = useAuth();
  const {
    darkMode,
    toggleDarkMode
  } = useTheme();
  const isSuperAdmin = user?.role === 'super_admin';
  // Apply dark mode class to document when darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);
  // Redirect or show error if not super admin
  if (!isSuperAdmin) {
    return <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
          <p className="mt-2">You don't have permission to access this area.</p>
        </div>
      </div>;
  }
  return <div className={`flex h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <SuperAdminSidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className={`flex-1 overflow-y-auto p-4 md:p-6 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
          {children}
        </main>
      </div>
    </div>;
}