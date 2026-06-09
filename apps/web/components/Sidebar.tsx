'use client';

import { PlusCircle, Moon, Sun, Search, Trash2 } from 'lucide-react';
import { ChatSession } from '../lib/types';

interface SidebarProps {
  sessions: ChatSession[];
  activeSession: ChatSession;
  onSelect: (session: ChatSession) => void;
  onCreate: () => void;
  onThemeToggle: () => void;
  theme: string;
}

export default function Sidebar({ sessions, activeSession, onSelect, onCreate, onThemeToggle, theme }: SidebarProps) {
  return (
    <aside className="flex min-h-screen flex-col border-r border-slate-200/90 bg-slate-100 p-5 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-3 rounded-3xl bg-white px-4 py-4 shadow-sm dark:bg-slate-900">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Nova AI</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Chats</h2>
        </div>
        <button onClick={onCreate} className="rounded-full bg-nova-500 p-3 text-white transition hover:bg-nova-600">
          <PlusCircle className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-5 rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input placeholder="Search chats" className="w-full rounded-3xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-nova-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
        </div>
      </div>
      <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
        {sessions.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className={`flex w-full items-center justify-between rounded-3xl px-4 py-4 text-left transition ${item.id === activeSession.id ? 'bg-nova-500 text-white' : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'}`}
          >
            <span>{item.title || 'Untitled chat'}</span>
            <Trash2 className="h-4 w-4 text-slate-400" />
          </button>
        ))}
      </div>
      <button onClick={onThemeToggle} className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} Toggle theme
      </button>
    </aside>
  );
}
