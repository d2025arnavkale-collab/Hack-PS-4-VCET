import React, { useEffect, useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';
import { ChunkDetailModal } from '../explorer/ChunkDetailModal';
import { RunDetailDrawer } from '../runs/RunDetailDrawer';
import { AuthModal } from '../auth/AuthModal';
import { ToastContainer } from '../common/Toast';
import { CommandPalette } from '../common/CommandPalette';
import { useApp } from '../../context/AppContext';

interface AppLayoutProps {
  children: React.ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
  pageTitle: string;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  currentPath,
  onNavigate,
  pageTitle,
}) => {
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const { toasts, removeToast } = useApp();

  // Global Cmd+K / Ctrl+K handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark text-gray-900 dark:text-slate-100 flex flex-col lg:flex-row overflow-x-hidden font-sans">
      {/* Sidebar */}
      <Sidebar
        currentPath={currentPath}
        onNavigate={onNavigate}
        isOpenMobile={isOpenMobile}
        setIsOpenMobile={setIsOpenMobile}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <TopHeader
          title={pageTitle}
          currentPath={currentPath}
          onNavigate={onNavigate}
          onToggleMobileSidebar={() => setIsOpenMobile(prev => !prev)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {children}
        </main>

        {/* Global Footer */}
        <footer className="py-3 px-6 border-t border-gray-100 dark:border-dark-border text-xs text-gray-400 dark:text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Token Diet v1.0 — Compress context. Reduce tokens. Ship faster.</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('/settings')}
              className="hover:text-gray-600 dark:hover:text-slate-300 transition-colors"
            >
              Settings
            </button>
            <span>•</span>
            <span>Deterministic RAG Optimization</span>
          </div>
        </footer>
      </div>

      {/* Global Modals & Drawers */}
      <ChunkDetailModal />
      <RunDetailDrawer />
      <AuthModal />

      {/* Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={onNavigate}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
};
