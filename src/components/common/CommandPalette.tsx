import React, { useEffect, useRef, useState } from 'react';
import { Activity, BarChart3, Database, History, LayoutDashboard, Play, Search, Settings, Zap } from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  path: string;
}

const commands: CommandItem[] = [
  { id: 'dashboard', label: 'Go to Dashboard', description: 'Overview and KPIs', icon: <LayoutDashboard className="w-4 h-4" />, path: '/' },
  { id: 'compressor', label: 'Open Compressor', description: 'Compress context', icon: <Zap className="w-4 h-4" />, path: '/compressor' },
  { id: 'playground', label: 'Open Playground', description: 'Experiment with strategies', icon: <Play className="w-4 h-4" />, path: '/playground' },
  { id: 'explorer', label: 'Open Explorer', description: 'Browse retrieved chunks', icon: <Database className="w-4 h-4" />, path: '/explorer' },
  { id: 'analytics', label: 'Open Analytics', description: 'Performance metrics', icon: <BarChart3 className="w-4 h-4" />, path: '/analytics' },
  { id: 'runs', label: 'Open Runs', description: 'Compression history', icon: <History className="w-4 h-4" />, path: '/runs' },
  { id: 'settings', label: 'Open Settings', description: 'Configure Token Diet', icon: <Settings className="w-4 h-4" />, path: '/settings' },
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.trim()
    ? commands.filter(
        c =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          (c.description?.toLowerCase().includes(query.toLowerCase()))
      )
    : commands;

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Keep selected index in range
  useEffect(() => {
    if (selectedIndex >= filtered.length) setSelectedIndex(Math.max(0, filtered.length - 1));
  }, [filtered.length]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter') {
      if (filtered[selectedIndex]) {
        handleSelect(filtered[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const handleSelect = (item: CommandItem) => {
    onNavigate(item.path);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[200] bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Palette */}
      <div
        className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[201] w-full max-w-lg"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl shadow-modal overflow-hidden animate-slide-up">
          {/* Search input */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-dark-border">
            <Search className="w-4 h-4 text-gray-400 dark:text-slate-500 flex-shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              value={query}
              onChange={e => { setQuery(e.target.value); setSelectedIndex(0); }}
              onKeyDown={handleKeyDown}
              placeholder="Type a command or search..."
              className="flex-1 text-sm text-gray-900 dark:text-slate-100 bg-transparent placeholder-gray-400 dark:placeholder-slate-500 outline-none"
              aria-autocomplete="list"
              aria-controls="command-list"
            />
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-slate-400 border border-gray-200 dark:border-slate-600">
              ESC
            </kbd>
          </div>

          {/* Results */}
          <ul id="command-list" className="max-h-72 overflow-y-auto py-1.5" role="listbox">
            {filtered.length === 0 && (
              <li className="px-4 py-8 text-center text-sm text-gray-400 dark:text-slate-500">
                No commands found
              </li>
            )}
            {filtered.map((item, idx) => (
              <li
                key={item.id}
                role="option"
                aria-selected={idx === selectedIndex}
                onClick={() => handleSelect(item)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`
                  flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors
                  ${idx === selectedIndex
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                    : 'text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-dark-hover'
                  }
                `}
              >
                <span className={`flex-shrink-0 ${idx === selectedIndex ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-slate-500'}`}>
                  {item.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{item.label}</p>
                  {item.description && (
                    <p className={`text-xs ${idx === selectedIndex ? 'text-indigo-500 dark:text-indigo-400' : 'text-gray-400 dark:text-slate-500'}`}>
                      {item.description}
                    </p>
                  )}
                </div>
                {idx === selectedIndex && (
                  <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                    ↵
                  </kbd>
                )}
              </li>
            ))}
          </ul>

          {/* Footer */}
          <div className="flex items-center gap-4 px-4 py-2 border-t border-gray-100 dark:border-dark-border text-[11px] text-gray-400 dark:text-slate-500">
            <span className="flex items-center gap-1"><kbd className="bg-gray-100 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded px-1">↑↓</kbd> navigate</span>
            <span className="flex items-center gap-1"><kbd className="bg-gray-100 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded px-1">↵</kbd> open</span>
            <span className="flex items-center gap-1"><kbd className="bg-gray-100 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded px-1">esc</kbd> close</span>
          </div>
        </div>
      </div>
    </>
  );
};
