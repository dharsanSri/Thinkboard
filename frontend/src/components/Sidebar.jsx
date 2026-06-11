import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  StickyNote, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Folder,
  Sparkles,
  Command
} from 'lucide-react';
import { cn } from '../utils';

export default function Sidebar({ 
  activeView, 
  setActiveView, 
  notes, 
  isCollapsed, 
  setIsCollapsed,
  onOpenCommandPalette
}) {
  const sidebarWidth = isCollapsed ? 76 : 260;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'board', label: 'My Board', icon: StickyNote },
  ];

  return (
    <motion.div
      animate={{ width: sidebarWidth }}
      transition={{ duration: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
      className="h-screen sticky top-0 left-0 bg-[#080c14] border-r border-slate-200/5 dark:border-slate-800/40 flex flex-col justify-between select-none z-10 shrink-0"
    >
      {/* Top Header & Workspace Switcher */}
      <div>
        <div className={cn(
          "p-4 border-b border-slate-200/5 dark:border-slate-800/40 flex items-center justify-between h-[70px]",
          isCollapsed ? "justify-center" : ""
        )}>
          {!isCollapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-extrabold shadow-md">
                T
              </div>
              <div className="text-left">
                <span className="block font-heading font-bold text-sm text-slate-200">ThinkBoard</span>
                <span className="block text-[10px] text-slate-500 font-semibold tracking-wider uppercase">Enterprise</span>
              </div>
            </motion.div>
          )}

          {isCollapsed && (
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-extrabold shadow-md">
              T
            </div>
          )}

          {/* Collapse Trigger Button */}
          {!isCollapsed && (
            <button 
              onClick={() => setIsCollapsed(true)}
              className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        {/* Search Shortcut & Navigation Links */}
        <div className="p-3 space-y-4">
          {/* Quick Search Shortcut */}
          {!isCollapsed ? (
            <button 
              onClick={onOpenCommandPalette}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/50 hover:bg-slate-900 border border-slate-800/50 text-slate-500 hover:text-slate-400 text-xs transition-all cursor-pointer text-left"
            >
              <span className="flex items-center gap-2">
                <Command size={14} />
                Search...
              </span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] border border-slate-700/60 font-mono text-slate-500">
                ⌘K
              </kbd>
            </button>
          ) : (
            <button 
              onClick={onOpenCommandPalette}
              className="w-10 h-10 mx-auto flex items-center justify-center rounded-xl bg-slate-900/50 hover:bg-slate-900 border border-slate-800/50 text-slate-500 hover:text-slate-400 transition-all cursor-pointer"
              title="Search notes (⌘K)"
            >
              <Command size={16} />
            </button>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all relative cursor-pointer",
                    isActive 
                      ? "text-white bg-slate-800/80" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40",
                    isCollapsed ? "justify-center" : ""
                  )}
                >
                  <Icon size={18} className={cn(isActive ? "text-indigo-400" : "")} />
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="origin-left"
                    >
                      {item.label}
                    </motion.span>
                  )}
                  {isActive && !isCollapsed && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute right-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" 
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Recent Notes Section */}
          {!isCollapsed && notes.length > 0 && (
            <div className="pt-4">
              <span className="px-3 text-[10px] font-bold text-slate-500 tracking-wider uppercase block mb-2">
                Recent Notes
              </span>
              <div className="space-y-1 max-h-[160px] overflow-y-auto pr-1">
                {notes.slice(0, 4).map((note) => (
                  <button
                    key={note._id}
                    onClick={() => {
                      setActiveView('board');
                      // Wait a frame for view update, then let the parent highlight
                      setTimeout(() => {
                        const card = document.getElementById(`note-${note._id}`);
                        if (card) {
                          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          card.classList.add('ring-2', 'ring-indigo-500/50');
                          setTimeout(() => card.classList.remove('ring-2', 'ring-indigo-500/50'), 2000);
                        }
                      }, 100);
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 truncate flex items-center gap-2 cursor-pointer"
                  >
                    <Folder size={12} className="text-slate-600 shrink-0" />
                    <span className="truncate">{note.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Collapse Trigger (When Collapsed) & User Profile */}
      <div className="p-3 border-t border-slate-200/5 dark:border-slate-800/40">
        {isCollapsed && (
          <button 
            onClick={() => setIsCollapsed(false)}
            className="w-10 h-10 mx-auto flex items-center justify-center rounded-xl border border-slate-800 hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors cursor-pointer mb-3"
          >
            <ChevronRight size={16} />
          </button>
        )}

        {/* User Card */}
        <div className={cn(
          "flex items-center gap-3 p-1.5 rounded-xl hover:bg-slate-900/30 transition-colors",
          isCollapsed ? "justify-center" : ""
        )}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-rose-500 flex items-center justify-center text-white font-bold text-xs shadow-md shrink-0">
            S
          </div>
          {!isCollapsed && (
            <div className="text-left truncate">
              <span className="block font-semibold text-xs text-slate-200 truncate">Sridharshan</span>
              <span className="block text-[10px] text-slate-500 truncate">sridhar@thinkboard.io</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
