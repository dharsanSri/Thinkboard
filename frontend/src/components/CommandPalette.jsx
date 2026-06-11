import React, { useState, useEffect, useRef } from 'react';
import { Search, FileText, CornerDownLeft, X } from 'lucide-react';

export default function CommandPalette({ 
  isOpen, 
  onClose, 
  notes, 
  onSelectNote,
  onNewNote
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Filter notes based on query
  const filtered = notes.filter(note => 
    note.title.toLowerCase().includes(query.toLowerCase()) ||
    note.content.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6); // Limit results for readability

  // Auto-focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      // Short timeout to guarantee modal DOM rendering before focus
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Keyboard Navigation inside Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % Math.max(1, filtered.length + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + (filtered.length + 1)) % Math.max(1, filtered.length + 1));
      } else if (e.key === "Escape") {
        onClose();
      } else if (e.key === "Enter") {
        e.preventDefault();
        // Index 0 represents "Create New Note"
        if (selectedIndex === 0) {
          onNewNote();
          onClose();
        } else {
          const selectedNote = filtered[selectedIndex - 1];
          if (selectedNote) {
            onSelectNote(selectedNote);
            onClose();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, filtered, onClose, onSelectNote, onNewNote]);

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.children[selectedIndex];
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Palette Container */}
      <div className="relative w-full max-w-xl bg-[#0d131f] border border-slate-200/5 dark:border-slate-800/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[420px] animate-scale-up z-10">
        
        {/* Search input field */}
        <div className="relative flex items-center border-b border-slate-800 px-4 h-14 shrink-0">
          <Search className="text-slate-500 w-5 h-5 mr-3" />
          <input
            ref={inputRef}
            type="text"
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 border-none outline-none py-3"
            placeholder="Type command or search notes..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <button 
            onClick={onClose}
            className="p-1 rounded-md hover:bg-slate-800 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Results List */}
        <div ref={listRef} className="overflow-y-auto p-2 space-y-1">
          
          {/* Default Option: Create Note */}
          <div
            onClick={() => {
              onNewNote();
              onClose();
            }}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer select-none text-xs font-semibold ${
              selectedIndex === 0 
                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className="w-5 h-5 rounded bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-[10px] font-bold">
                +
              </span>
              Create new note...
            </span>
            <span className="text-[10px] text-slate-600 font-mono flex items-center gap-1">
              Select
              <CornerDownLeft size={10} />
            </span>
          </div>

          {/* Filtered Notes */}
          {filtered.map((note, index) => {
            const isSelected = selectedIndex === index + 1;
            return (
              <div
                key={note._id}
                onClick={() => {
                  onSelectNote(note);
                  onClose();
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer select-none text-xs font-semibold ${
                  isSelected 
                    ? "bg-slate-800 text-slate-200 border border-slate-700/60" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <FileText className="text-slate-500 shrink-0" size={14} />
                  <span className="truncate">{note.title}</span>
                  <span className="text-[10px] text-slate-600 truncate max-w-[200px] font-normal font-sans">
                    — {note.content}
                  </span>
                </span>
                {isSelected && (
                  <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                    Edit
                    <CornerDownLeft size={10} />
                  </span>
                )}
              </div>
            );
          })}

          {/* Empty state */}
          {filtered.length === 0 && query && (
            <div className="py-6 px-4 text-center text-xs text-slate-500">
              No notes matched "{query}"
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="h-10 bg-slate-950/40 border-t border-slate-800/80 px-4 flex items-center justify-between text-[10px] text-slate-500 shrink-0 font-medium select-none">
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1 rounded bg-slate-900 border border-slate-800 font-mono">↑↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 rounded bg-slate-900 border border-slate-800 font-mono">Enter</kbd>
              Select
            </span>
          </div>
          <span>Esc to exit</span>
        </div>

      </div>
    </div>
  );
}
