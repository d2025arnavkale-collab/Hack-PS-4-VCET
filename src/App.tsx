import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { CompressorPage } from './pages/CompressorPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { ExplorerPage } from './pages/ExplorerPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { RunsPage } from './pages/RunsPage';
import { SettingsPage } from './pages/SettingsPage';
import { LoginPage } from './pages/LoginPage';

export const AppContent: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname || '/');

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
  };

  const getPageTitle = () => {
    switch (currentPath) {
      case '/compressor':
        return 'Smart Context Compressor';
      case '/playground':
        return 'Compression Playground';
      case '/explorer':
        return 'Retrieval Explorer';
      case '/analytics':
        return 'Analytics Observability';
      case '/runs':
        return 'Runs History';
      case '/settings':
        return 'System Settings';
      case '/login':
        return 'Sign In';
      default:
        return 'Context Compression Overview';
    }
  };

  if (currentPath === '/login') {
    return <LoginPage onNavigate={handleNavigate} />;
  }

  const renderCurrentPage = () => {
    switch (currentPath) {
      case '/compressor':
        return <CompressorPage />;
      case '/playground':
        return <PlaygroundPage />;
      case '/explorer':
        return <ExplorerPage />;
      case '/analytics':
        return <AnalyticsPage />;
      case '/runs':
        return <RunsPage onNavigate={handleNavigate} />;
      case '/settings':
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AppLayout
      currentPath={currentPath}
      onNavigate={handleNavigate}
      pageTitle={getPageTitle()}
    >
      {renderCurrentPage()}
    </AppLayout>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
