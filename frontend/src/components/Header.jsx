import React, { useState } from 'react';
import { 
  Sun, 
  Moon, 
  Bell, 
  Search, 
  ChevronDown,
  Sparkles,
  Command
} from 'lucide-react';
import { cn } from '../utils';

export default function Header({ 
  theme, 
  toggleTheme, 
  onOpenCommandPalette 
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-[70px] border-b border-slate-200/5 dark:border-slate-800/40 px-6 flex items-center justify-between bg-slate-950/20 backdrop-blur-md sticky top-0 z-2 shrink-0 select-none">
      {/* Workspace Indicator */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center gap-1">
          <Sparkles size={11} />
          PRO Workspace
        </span>
        <div className="h-4 w-px bg-slate-800 hidden md:block"></div>
        <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer hidden md:flex">
          Primary Board
          <ChevronDown size={12} />
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        {/* Global Search Button */}
        <button 
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200/5 dark:border-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-900/40 text-slate-400 hover:text-slate-200 text-xs font-semibold transition-all cursor-pointer bg-slate-950/10"
        >
          <Search size={14} />
          <span className="hidden sm:inline">Search everywhere...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-[10px] border border-slate-200 dark:border-slate-800 font-mono text-slate-500">
            ⌘K
          </kbd>
        </button>

        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200/5 dark:border-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-900/40 text-slate-400 hover:text-slate-200 transition-all cursor-pointer relative bg-slate-950/10"
          title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        >
          {theme === 'dark' ? (
            <Sun size={17} className="text-amber-400" />
          ) : (
            <Moon size={17} className="text-slate-600" />
          )}
        </button>

        {/* Notifications Icon Button */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200/5 dark:border-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-900/40 text-slate-400 hover:text-slate-200 transition-all cursor-pointer relative bg-slate-950/10"
          >
            <Bell size={17} />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
          </button>

          {/* Simple Dropdown for notifications */}
          {showNotifications && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-2 w-80 bg-glass border border-slate-200/50 dark:border-slate-800/40 rounded-2xl p-4 shadow-xl z-20 animate-scale-up">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/5 dark:border-slate-800/40 mb-3">
                  <h4 className="font-heading font-bold text-sm text-slate-200">Inbox Notifications</h4>
                  <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">1 New</span>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-3 text-left p-2 rounded-lg bg-slate-900/20 border border-slate-800/20">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <div>
                      <span className="block text-xs font-semibold text-slate-200">Welcome to ThinkBoard!</span>
                      <span className="block text-[10px] text-slate-500 mt-0.5">Start organizing your notes in categories.</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
