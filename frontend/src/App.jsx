import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import BoardView from './components/BoardView';
import CommandPalette from './components/CommandPalette';
import { Button } from './components/UI/Button';

const API_BASE = "http://localhost:5001/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState("dark");
  const [activeView, setActiveView] = useState("dashboard"); // dashboard, board
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Command Palette State
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState({ title: "", content: "" });
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Toast State
  const [toast, setToast] = useState(null);

  // Load Theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    if (savedTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, []);

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  };

  // Keyboard binding for Cmd+K / Ctrl+K Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Trigger Toast Notification
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Fetch all notes from FastAPI backend
  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/`);
      if (!response.ok) throw new Error("Failed to fetch notes");
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error(error);
      showToast("Could not load notes from database", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Save Note (Handle Create & Update)
  const handleSaveNote = async (e) => {
    e.preventDefault();
    if (!currentNote.title.trim() || !currentNote.content.trim()) {
      showToast("Title and content are required", "error");
      return;
    }

    const isEdit = !!currentNote._id;
    const url = isEdit ? `${API_BASE}/${currentNote._id}` : `${API_BASE}/`;
    const method = isEdit ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: currentNote.title.trim(),
          content: currentNote.content.trim()
        }),
      });

      if (!response.ok) throw new Error("Failed to save note");

      const savedNote = await response.json();
      
      if (isEdit) {
        setNotes(notes.map(n => n._id === savedNote._id ? savedNote : n));
        showToast("Note updated successfully");
      } else {
        setNotes([savedNote, ...notes]);
        showToast("Note created successfully");
      }
      
      setModalOpen(false);
      setCurrentNote({ title: "", content: "" });
    } catch (error) {
      console.error(error);
      showToast("Failed to save the note", "error");
    }
  };

  // Trigger Delete Confirmation
  const handleDeleteNote = (id, e) => {
    if (e) e.stopPropagation();
    setDeleteConfirmId(id);
  };

  // Perform API Delete Note
  const confirmDeleteNote = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete note");
      
      setNotes(notes.filter(n => n._id !== id));
      showToast("Note deleted successfully");
      setDeleteConfirmId(null);
    } catch (error) {
      console.error(error);
      showToast("Failed to delete the note", "error");
    }
  };

  // Open modal for writing a new note
  const openNewNoteModal = () => {
    setCurrentNote({ title: "", content: "" });
    setModalOpen(true);
  };

  // Open modal for editing an existing note
  const openEditNoteModal = (note) => {
    setCurrentNote(note);
    setModalOpen(true);
  };

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-[#060910] text-slate-100 font-sans">
      
      {/* Navigation Sidebar */}
      <Sidebar 
        activeView={activeView}
        setActiveView={setActiveView}
        notes={notes}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* Main View Shell */}
      <div className="flex-grow flex flex-col min-w-0 bg-[#060910] dark:bg-[#060910] light:bg-slate-50">
        
        {/* Top Control Header */}
        <Header 
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

        {/* Dynamic View Viewport */}
        {activeView === 'dashboard' ? (
          <DashboardView 
            notes={notes}
            setActiveView={setActiveView}
            onSelectNote={openEditNoteModal}
            onNewNote={openNewNoteModal}
          />
        ) : (
          <BoardView 
            notes={notes}
            loading={loading}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSelectNote={openEditNoteModal}
            onDeleteNote={handleDeleteNote}
            onNewNote={openNewNoteModal}
          />
        )}

      </div>

      {/* Modal Dialog Form */}
      {modalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setModalOpen(false)}
        >
          <div 
            className="w-full max-w-lg bg-[#0d1320] border border-slate-200/5 dark:border-slate-800/40 rounded-2xl p-6 shadow-2xl animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-800">
              <h3 className="font-heading font-extrabold text-lg text-slate-100 flex items-center gap-2">
                <Sparkles size={16} className="text-indigo-400" />
                {currentNote._id ? "Edit Note" : "Create New Note"}
              </h3>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-slate-500 hover:text-slate-200 transition-colors text-xs font-semibold px-2.5 py-1.5 rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSaveNote} className="space-y-4">
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block" htmlFor="form-title">
                  Title
                </label>
                <input 
                  id="form-title"
                  type="text" 
                  placeholder="Note Title..."
                  value={currentNote.title}
                  onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-800 bg-[#080c14] text-slate-100 text-sm font-semibold outline-none focus:border-indigo-500/50"
                  maxLength={100}
                  required
                  autoFocus
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block" htmlFor="form-content">
                  Content
                </label>
                <textarea 
                  id="form-content"
                  placeholder="Jot down notes here..."
                  value={currentNote.content}
                  onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                  className="w-full h-40 px-3 py-2.5 rounded-xl border border-slate-800 bg-[#080c14] text-slate-100 text-sm font-medium outline-none focus:border-indigo-500/50 resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  {currentNote._id ? "Update Note" : "Create Note"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setDeleteConfirmId(null)}
        >
          <div 
            className="w-full max-w-sm bg-[#0d1320] border border-slate-200/5 dark:border-slate-800/40 rounded-2xl p-6 shadow-2xl animate-scale-up text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-heading font-extrabold text-lg text-slate-100 mb-2">Delete Note?</h3>
            <p className="text-xs text-slate-400 mb-6 font-medium">Are you sure you want to delete this note? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setDeleteConfirmId(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => confirmDeleteNote(deleteConfirmId)}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Command Palette Overlay */}
      <CommandPalette 
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        notes={notes}
        onSelectNote={openEditNoteModal}
        onNewNote={openNewNoteModal}
      />

      {/* Toast Alert Dialog */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-100">
          <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0d1320] border border-slate-800 shadow-2xl animate-slide-in text-xs font-semibold ${
            toast.type === "success" 
              ? "border-l-4 border-l-emerald-500 text-emerald-400" 
              : "border-l-4 border-l-rose-500 text-rose-400"
          }`}>
            {toast.message}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
