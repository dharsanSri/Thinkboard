import React, { useState } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Clock, 
  ArrowRight, 
  FileText, 
  BrainCircuit, 
  CheckCircle2, 
  Play
} from 'lucide-react';
import { Card } from './UI/Card';
import { Button } from './UI/Button';
import { Badge } from './UI/Badge';

export default function DashboardView({ 
  notes, 
  setActiveView, 
  onSelectNote, 
  onNewNote 
}) {
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Calculate stats based on note titles / contents
  const totalNotes = notes.length;
  
  // Categorize based on keywords in title/content
  const ideasCount = notes.filter(n => 
    n.title.toLowerCase().includes('idea') || 
    n.content.toLowerCase().includes('idea') ||
    n.title.toLowerCase().includes('brain')
  ).length;

  const workCount = notes.filter(n => 
    n.title.toLowerCase().includes('work') || 
    n.content.toLowerCase().includes('work') ||
    n.title.toLowerCase().includes('task') ||
    n.title.toLowerCase().includes('todo')
  ).length;

  const otherCount = totalNotes - (ideasCount + workCount);

  // Mock AI response generator
  const handleAiAsk = (e) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    setAiLoading(true);
    setAiResponse("");

    setTimeout(() => {
      setAiLoading(false);
      if (notes.length === 0) {
        setAiResponse("I analyzed your board, but it appears to be empty! Create some notes first, and I can help summarize, categorize, or brainstorm new ideas for you.");
      } else {
        const queryLower = aiQuery.toLowerCase();
        if (queryLower.includes('summarize') || queryLower.includes('notes') || queryLower.includes('what')) {
          setAiResponse(`You currently have ${notes.length} thoughts registered. I found ${workCount} task-related items and ${ideasCount} brainstorming ideas. Your last entry was "${notes[0]?.title || 'Untitled'}".`);
        } else if (queryLower.includes('idea') || queryLower.includes('brainstorm')) {
          setAiResponse("Here are 3 suggested directions based on your board: \n1. Expand on your last concept by adding actionable steps. \n2. Consolidate duplicates. \n3. Schedule a review for task-oriented notes.");
        } else {
          setAiResponse(`I found some related concepts in your notes regarding your query "${aiQuery}". Try linking your task notes to your ideas to create a comprehensive roadmap.`);
        }
      }
    }, 1200);
  };

  // Format timestamp relative
  const getRelativeTime = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const seconds = Math.floor((new Date() - date) / 1000);
    
    let interval = Math.floor(seconds / 31536000);
    if (interval >= 1) return `${interval}y ago`;
    interval = Math.floor(seconds / 2592000);
    if (interval >= 1) return `${interval}mo ago`;
    interval = Math.floor(seconds / 86400);
    if (interval >= 1) return `${interval}d ago`;
    interval = Math.floor(seconds / 3600);
    if (interval >= 1) return `${interval}h ago`;
    interval = Math.floor(seconds / 60);
    if (interval >= 1) return `${interval}m ago`;
    return 'Just now';
  };

  return (
    <div className="flex-grow p-6 space-y-8 overflow-y-auto max-h-[calc(100vh-70px)] text-left select-none">
      
      {/* Welcome Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-950/40 to-purple-950/20 border border-slate-200/5 dark:border-slate-800/40 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 z-1">
          <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-slate-100 flex items-center gap-2">
            Welcome back, Sridharshan 👋
          </h2>
          <p className="text-slate-400 text-sm max-w-xl">
            Here's what is happening on your ThinkBoard today. All systems operational. Your notes are fully synced with MongoDB.
          </p>
        </div>
        <div className="flex gap-3 shrink-0 z-1">
          <Button variant="secondary" onClick={() => setActiveView('board')}>
            Go to Board
            <ArrowRight size={14} />
          </Button>
          <Button variant="primary" onClick={onNewNote}>
            + Quick Note
          </Button>
        </div>
        {/* Background Radial Glow */}
        <div className="absolute right-0 top-0 bottom-0 w-80 bg-radial from-indigo-500/10 to-transparent pointer-events-none" />
      </div>

      {/* Grid: Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Notes */}
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <FileText size={22} />
          </div>
          <div>
            <span className="block text-2xl font-extrabold font-heading text-slate-100">{totalNotes}</span>
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Notes</span>
          </div>
        </Card>

        {/* Card 2: Ideas */}
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <BrainCircuit size={22} />
          </div>
          <div>
            <span className="block text-2xl font-extrabold font-heading text-slate-100">{ideasCount}</span>
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Ideas & Brainstorms</span>
          </div>
        </Card>

        {/* Card 3: Tasks */}
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span className="block text-2xl font-extrabold font-heading text-slate-100">{workCount}</span>
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Work Tasks</span>
          </div>
        </Card>

        {/* Card 4: System health */}
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <TrendingUp size={22} />
          </div>
          <div>
            <span className="block text-2xl font-extrabold font-heading text-slate-100">100%</span>
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Sync Health</span>
          </div>
        </Card>

      </div>

      {/* Grid: AI Assistant & Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Mock AI Assistant Panel */}
        <Card className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <h3 className="font-heading font-extrabold text-lg text-slate-100 flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-400" />
              ThinkBoard AI Assistant
            </h3>
            <p className="text-xs text-slate-400">
              Ask AI queries to summarize notes, outline projects, or find connections across your items.
            </p>
          </div>

          {/* AI Response Display */}
          <div className="flex-grow min-h-[100px] p-4 rounded-xl bg-slate-900/30 border border-slate-800 text-xs text-slate-300 leading-relaxed font-medium overflow-y-auto max-h-[200px]">
            {aiLoading ? (
              <div className="flex items-center gap-2 text-indigo-400">
                <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                AI is compiling information from your MongoDB...
              </div>
            ) : aiResponse ? (
              <div className="whitespace-pre-line">{aiResponse}</div>
            ) : (
              <span className="text-slate-500 italic">Example queries: "Summarize my notes" or "Give me task recommendations."</span>
            )}
          </div>

          {/* Input query form */}
          <form onSubmit={handleAiAsk} className="flex gap-2 shrink-0">
            <input 
              type="text" 
              placeholder="Ask AI about your notes..." 
              className="flex-grow px-3 py-2.5 rounded-xl border border-slate-200/5 dark:border-slate-800/40 bg-slate-900/50 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500/50"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              disabled={aiLoading}
            />
            <Button size="sm" type="submit" isLoading={aiLoading}>
              <Play size={10} fill="currentColor" className="mr-0.5" />
              Ask
            </Button>
          </form>
        </Card>

        {/* Recent Activity Table */}
        <Card className="lg:col-span-5 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-heading font-extrabold text-lg text-slate-100 flex items-center gap-2">
              <Clock size={18} className="text-purple-400" />
              Recent Activity
            </h3>
            <span className="text-[10px] text-slate-500 font-bold uppercase">Last modified</span>
          </div>

          <div className="space-y-3">
            {notes.slice(0, 3).map((note) => {
              // Determine tag type
              const isWork = note.title.toLowerCase().includes('work') || note.content.toLowerCase().includes('work') || note.title.toLowerCase().includes('task');
              const isIdea = note.title.toLowerCase().includes('idea') || note.content.toLowerCase().includes('idea') || note.title.toLowerCase().includes('brain');
              
              let tag = "General";
              let tagVar = "slate";
              if (isWork) { tag = "Work"; tagVar = "success"; }
              else if (isIdea) { tag = "Idea"; tagVar = "warning"; }

              return (
                <div 
                  key={note._id}
                  onClick={() => onSelectNote(note)}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-800/40 bg-slate-900/10 hover:bg-slate-900/40 hover:border-slate-700/60 cursor-pointer transition-all"
                >
                  <div className="space-y-1 truncate pr-4">
                    <span className="block text-xs font-bold text-slate-200 truncate">{note.title}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant={tagVar} className="text-[9px] px-1.5 py-0">
                        {tag}
                      </Badge>
                      <span className="text-[10px] text-slate-500 truncate max-w-[150px]">
                        {note.content}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 shrink-0">
                    {getRelativeTime(note.updatedAt || note.createdAt)}
                  </span>
                </div>
              );
            })}

            {notes.length === 0 && (
              <div className="py-8 text-center text-xs text-slate-500 italic">
                No recent notes to display.
              </div>
            )}
          </div>
        </Card>

      </div>

    </div>
  );
}
