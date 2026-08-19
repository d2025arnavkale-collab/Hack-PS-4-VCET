import React from 'react';
import { Menu, Search, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface TopHeaderProps {
  title: string;
  currentPath: string;
  onNavigate: (path: string) => void;
  onToggleMobileSidebar: () => void;
  onOpenCommandPalette: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  title,
  onNavigate,
  onToggleMobileSidebar,
  onOpenCommandPalette,
}) => {
  const { settings, user, setIsAuthModalOpen } = useApp();

  return (
    <header className="sticky top-0 z-30 h-14 bg-white/90 dark:bg-dark-card/90 backdrop-blur-md border-b border-gray-100 dark:border-dark-border px-4 flex items-center justify-between">
      {/* Left: Mobile menu + title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onToggleMobileSidebar}
          className="p-1.5 text-gray-400 hover:text-gray-600 dark:text-slate-500 dark:hover:text-slate-300 rounded-md hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors lg:hidden"
          aria-label="Toggle navigation"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
        <h1 className="font-semibold text-sm text-gray-900 dark:text-slate-100 truncate">
          {title}
        </h1>
      </div>

      {/* Right: search + status + user */}
      <div className="flex items-center gap-2">
        {/* Search / command palette trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-gray-400 dark:text-slate-500 bg-gray-50 dark:bg-dark-hover border border-gray-200 dark:border-dark-border hover:border-gray-300 dark:hover:border-slate-600 transition-colors"
          aria-label="Open command palette"
        >
          <Search className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-xs">Search...</span>
          <div className="flex items-center gap-0.5 ml-1">
            <kbd className="text-[9px] bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded px-1 py-0.5 text-gray-400 dark:text-slate-400 font-mono">⌘</kbd>
            <kbd className="text-[9px] bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded px-1 py-0.5 text-gray-400 dark:text-slate-400 font-mono">K</kbd>
          </div>
        </button>

        {/* Engine mode status */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-gray-50 dark:bg-dark-hover border border-gray-200 dark:border-dark-border text-gray-600 dark:text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" aria-hidden="true" />
          {settings.engineType === 'api' ? 'API' : 'Demo'}
        </div>

        {/* User */}
        {user ? (
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="flex items-center gap-2 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
            aria-label={`Account: ${user.name}`}
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-7 h-7 rounded-full object-cover border border-gray-200 dark:border-dark-border"
            />
            <span className="hidden sm:block text-xs font-medium text-gray-700 dark:text-slate-300 max-w-[100px] truncate">
              {user.name}
            </span>
          </button>
        ) : (
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border text-xs font-medium text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-dark-hover transition-colors"
          >
            <User className="w-3.5 h-3.5" aria-hidden="true" />
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};
