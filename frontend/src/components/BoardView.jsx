import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  Calendar,
  ArrowUpDown,
  Filter
} from 'lucide-react';
import { Card } from './UI/Card';
import { Button } from './UI/Button';
import { Badge } from './UI/Badge';

export default function BoardView({ 
  notes, 
  loading, 
  searchQuery, 
  setSearchQuery, 
  onSelectNote, 
  onDeleteNote, 
  onNewNote 
}) {
  const [selectedTag, setSelectedTag] = useState("All");
  const [sortBy, setSortBy] = useState("newest"); // newest, oldest, az, za

  // Helper to categorize notes based on title/content keywords
  const getNoteTag = (note) => {
    const title = note.title.toLowerCase();
    const content = note.content.toLowerCase();
    
    if (title.includes('work') || content.includes('work') || title.includes('task') || title.includes('todo')) {
      return { label: "Work", variant: "success" };
    }
    if (title.includes('idea') || content.includes('idea') || title.includes('brain') || title.includes('think')) {
      return { label: "Idea", variant: "warning" };
    }
    if (title.includes('personal') || content.includes('personal') || title.includes('home') || title.includes('buy')) {
      return { label: "Personal", variant: "info" };
    }
    return { label: "General", variant: "slate" };
  };

  // Filter notes by search query and active category pill
  const filtered = notes.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const tag = getNoteTag(note).label;
    const matchesTag = selectedTag === "All" || tag === selectedTag;

    return matchesSearch && matchesTag;
  });

  // Sort notes
  const sorted = [...filtered].sort((a, b) => {
    const dateA = new Date(a.updatedAt || a.createdAt);
    const dateB = new Date(b.updatedAt || b.createdAt);
    
    if (sortBy === "newest") return dateB - dateA;
    if (sortBy === "oldest") return dateA - dateB;
    if (sortBy === "az") return a.title.localeCompare(b.title);
    if (sortBy === "za") return b.title.localeCompare(a.title);
    return 0;
  });

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const tags = ["All", "Work", "Idea", "Personal", "General"];

  return (
    <div className="flex-grow p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-70px)] text-left select-none">
      
      {/* Title & Stats */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="font-heading font-extrabold text-2xl text-slate-100">My Notes Board</h2>
          <p className="text-xs text-slate-400 mt-1">Jot down snippets, code snippets, or thoughts and organize them instantly.</p>
        </div>
        <Button variant="primary" onClick={onNewNote}>
          <Plus size={16} className="mr-1" />
          Create Note
        </Button>
      </div>

      {/* Control bar: Search, Filter tag list, Sort list */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#080c14]/40 border border-slate-200/5 dark:border-slate-800/40">
        
        {/* Tag Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Filter size={14} className="text-slate-500 shrink-0 hidden sm:block" />
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                selectedTag === tag 
                  ? "bg-indigo-500 text-white shadow-sm" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Sorting Dropdown & Search Wrapper */}
        <div className="flex items-center gap-3 justify-end flex-wrap sm:flex-nowrap">
          {/* Sorting Dropdown */}
          <div className="flex items-center gap-1.5">
            <ArrowUpDown size={13} className="text-slate-500 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#0b101c] border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-300 outline-none cursor-pointer hover:border-slate-700 focus:border-indigo-500/55"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="az">Title A-Z</option>
              <option value="za">Title Z-A</option>
            </select>
          </div>
          
          {/* Quick Search */}
          <div className="relative w-full sm:w-60">
            <input 
              type="text" 
              placeholder="Search in view..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0b101c] border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500/50 placeholder-slate-500"
            />
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
          </div>
        </div>

      </div>

      {/* Grid: Notes list */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-item skeleton-title"></div>
              <div className="skeleton-item skeleton-text-1"></div>
              <div className="skeleton-item skeleton-text-2"></div>
              <div className="skeleton-item skeleton-text-3"></div>
              <div className="skeleton-item skeleton-footer"></div>
            </div>
          ))}
        </div>
      ) : sorted.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((note) => {
            const tagInfo = getNoteTag(note);
            return (
              <Card 
                key={note._id} 
                onClick={() => onSelectNote(note)}
                id={`note-${note._id}`}
                className="group flex flex-col justify-between"
              >
                {/* Note Header & Tag */}
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <h4 className="font-heading font-extrabold text-slate-100 text-lg group-hover:text-indigo-400 transition-colors truncate">
                      {note.title}
                    </h4>
                    <Badge variant={tagInfo.variant}>
                      {tagInfo.label}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-5 whitespace-pre-wrap word-break">
                    {note.content}
                  </p>
                </div>

                {/* Footer and Quick actions */}
                <div className="flex justify-between items-center border-t border-slate-200/5 dark:border-slate-800/40 pt-4 mt-6">
                  <span className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                    <Calendar size={10} />
                    {formatDate(note.updatedAt || note.createdAt)}
                  </span>
                  
                  {/* Action group */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); onSelectNote(note); }}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 border border-transparent hover:border-indigo-500/20 transition-all cursor-pointer"
                      title="Edit note"
                    >
                      <Edit3 size={13} />
                    </button>
                    <button
                      onClick={(e) => onDeleteNote(note._id, e)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all cursor-pointer"
                      title="Delete note"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

              </Card>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="py-20 flex flex-col items-center justify-center text-center border border-dashed border-slate-800/60 rounded-2xl bg-slate-950/10">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800/50 flex items-center justify-center text-slate-500 mb-4">
            <Search size={32} />
          </div>
          <h3 className="font-heading font-extrabold text-slate-200 text-lg">No notes found</h3>
          <p className="text-slate-500 text-xs mt-1 max-w-sm">
            {searchQuery 
              ? `We couldn't find any results matching "${searchQuery}" in category "${selectedTag}".`
              : `Create a note under the category "${selectedTag}" to populate this section.`
            }
          </p>
          {!searchQuery && (
            <Button variant="primary" className="mt-6" onClick={onNewNote}>
              + Add note to {selectedTag}
            </Button>
          )}
        </div>
      )}

    </div>
  );
}
