'use client';

import type { RefObject } from 'react';
import { ArrowRight, Loader2, MessageCircle, Mic2, Paperclip, RefreshCcw } from 'lucide-react';
import { ChatMessage } from '../lib/types';
import MarkdownRenderer from './MarkdownRenderer';

interface ChatPanelProps {
  session: { title: string; messages: ChatMessage[] };
  onSend: () => void;
  loading: boolean;
  query: string;
  setQuery: (value: string) => void;
  status: string;
  lastMessageRef: RefObject<HTMLDivElement>;
}

export default function ChatPanel({ session, onSend, loading, query, setQuery, status, lastMessageRef }: ChatPanelProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-800">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Nova AI Chat</p>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">{session.title}</h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MessageCircle className="h-4 w-4" />
            {status}
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto px-6 py-6 space-y-6">
          {session.messages.map((message, index) => (
            <div key={message.id} className={`rounded-3xl p-5 ${message.role === 'assistant' ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100' : 'ml-auto max-w-[85%] bg-nova-500 text-white'}`}>
              <div className="mb-3 flex items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                <span>{message.role === 'assistant' ? 'Nova' : 'You'}</span>
                <button className="rounded-full border border-slate-300 px-2 py-1 text-slate-500 transition hover:border-slate-400 hover:text-slate-700 dark:border-slate-700 dark:text-slate-300 dark:hover:text-slate-100">Copy</button>
              </div>
              <MarkdownRenderer content={message.content} />
            </div>
          ))}
          <div ref={lastMessageRef} />
        </div>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-6 py-5 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1 rounded-3xl bg-white p-3 shadow-sm dark:bg-slate-900">
            <textarea
              rows={2}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Type a message, upload a file, or ask Nova to analyze a document..."
              className="w-full resize-none border-0 bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" title="Upload file">
              <Paperclip className="h-4 w-4" /> File
            </button>
            <button type="button" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" title="Voice input">
              <Mic2 className="h-4 w-4" /> Voice
            </button>
            <button onClick={onSend} disabled={loading} className="inline-flex items-center gap-2 rounded-full bg-nova-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-nova-600 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
              Send
            </button>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <RefreshCcw className="h-4 w-4" />
          <span>Use the regenerate button on assistant messages to repeat any answer.</span>
        </div>
      </div>
    </div>
  );
}
