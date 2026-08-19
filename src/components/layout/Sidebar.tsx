import React from 'react';
import {
  Activity,
  BarChart3,
  Database,
  History,
  LayoutDashboard,
  Play,
  Settings,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

const workspaceNav = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/compressor', label: 'Compressor', icon: Zap },
  { path: '/playground', label: 'Playground', icon: Play },
];

const analyzeNav = [
  { path: '/explorer', label: 'Explorer', icon: Database },
  { path: '/analytics', label: 'Analytics', icon: Activity },
  { path: '/runs', label: 'Runs', icon: History },
];

interface NavItemProps {
  path: string;
  label: string;
  icon: React.ElementType;
  currentPath: string;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ path, label, icon: Icon, currentPath, onClick }) => {
  const isActive = currentPath === path;
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium
        transition-all duration-150 text-left
        ${isActive
          ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
          : 'text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100 dark:hover:bg-dark-hover'
        }
      `}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon
        className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-slate-500'}`}
        aria-hidden="true"
      />
      {label}
    </button>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  currentPath,
  onNavigate,
  isOpenMobile,
  setIsOpenMobile,
}) => {
  const { settings } = useApp();

  const handleNav = (path: string) => {
    onNavigate(path);
    setIsOpenMobile(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpenMobile(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50 flex flex-col
          w-[220px] bg-white dark:bg-dark-card
          border-r border-gray-100 dark:border-dark-border
          transition-transform duration-300 ease-in-out
          ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        aria-label="Primary navigation"
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-gray-100 dark:border-dark-border">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <div>
            <span className="font-semibold text-sm text-gray-900 dark:text-slate-100 tracking-tight">
              Token Diet
            </span>
            <p className="text-[10px] text-gray-400 dark:text-slate-500 leading-none mt-0.5">
              Context Compression
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {/* WORKSPACE group */}
          <div>
            <p className="px-3 mb-1.5 text-[10px] font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
              Workspace
            </p>
            <div className="space-y-0.5">
              {workspaceNav.map(item => (
                <NavItem
                  key={item.path}
                  {...item}
                  currentPath={currentPath}
                  onClick={() => handleNav(item.path)}
                />
              ))}
            </div>
          </div>

          {/* ANALYZE group */}
          <div>
            <p className="px-3 mb-1.5 text-[10px] font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
              Analyze
            </p>
            <div className="space-y-0.5">
              {analyzeNav.map(item => (
                <NavItem
                  key={item.path}
                  {...item}
                  currentPath={currentPath}
                  onClick={() => handleNav(item.path)}
                />
              ))}
            </div>
          </div>

          {/* SYSTEM group */}
          <div>
            <p className="px-3 mb-1.5 text-[10px] font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
              System
            </p>
            <div className="space-y-0.5">
              <NavItem
                path="/settings"
                label="Settings"
                icon={Settings}
                currentPath={currentPath}
                onClick={() => handleNav('/settings')}
              />
            </div>
          </div>
        </div>

        {/* Bottom: Engine status + user */}
        <div className="px-3 pb-4 border-t border-gray-100 dark:border-dark-border pt-3 space-y-2">
          {/* Engine Status */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-gray-50 dark:bg-dark-hover">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs text-gray-600 dark:text-slate-400 font-medium">
              {settings.engineType === 'api' ? 'API Connected' : 'Demo Mode'}
            </span>
          </div>

          {/* Keyboard shortcut hint */}
          <div className="px-3 py-1 flex items-center justify-between">
            <span className="text-[10px] text-gray-400 dark:text-slate-500">Command Palette</span>
            <div className="flex items-center gap-0.5">
              <kbd className="text-[9px] bg-gray-100 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded px-1 py-0.5 text-gray-500 dark:text-slate-400 font-mono">⌘</kbd>
              <kbd className="text-[9px] bg-gray-100 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded px-1 py-0.5 text-gray-500 dark:text-slate-400 font-mono">K</kbd>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
