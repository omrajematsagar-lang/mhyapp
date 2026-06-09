'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import ChatPanel from '../../components/ChatPanel';
import { ChatMessage, ChatSession } from '../../lib/types';
import { getTheme, saveTheme } from '../../lib/utils';

const initialSession: ChatSession = {
  id: 'nova-session',
  title: 'New conversation',
  messages: [
    { id: 'welcome', role: 'assistant', content: 'Hello! I am Nova AI. Ask me anything or upload a file to get started.', createdAt: new Date().toISOString() }
  ],
  language: 'en'
};

export default function ChatPage() {
  const [session, setSession] = useState<ChatSession>(() => {
    if (typeof window === 'undefined') return initialSession;
    const saved = window.localStorage.getItem('nova-current-session');
    return saved ? JSON.parse(saved) : initialSession;
  });
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    if (typeof window === 'undefined') return [initialSession];
    const saved = window.localStorage.getItem('nova-sessions');
    return saved ? JSON.parse(saved) : [initialSession];
  });
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState<string>(getTheme());
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('Ready to chat.');
  const lastMessageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.localStorage.setItem('nova-current-session', JSON.stringify(session));
    window.localStorage.setItem('nova-sessions', JSON.stringify(sessions));
  }, [session, sessions]);

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages]);

  const activeTitle = useMemo(() => session.title || 'New conversation', [session.title]);

  function handleThemeToggle() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    saveTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    document.body.classList.toggle('dark', nextTheme === 'dark');
    setTheme(nextTheme);
  }

  async function sendMessage() {
    if (!query.trim()) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: query.trim(),
      createdAt: new Date().toISOString()
    };
    const updated = { ...session, messages: [...session.messages, userMessage] };
    setSession(updated);
    setQuery('');
    setLoading(true);
    setStatus('Nova is typing...');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000'}/chat/respond`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updated.messages })
      });

      const data = await response.json();
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.reply,
        createdAt: new Date().toISOString()
      };
      const nextSession = { ...updated, messages: [...updated.messages, assistantMessage] };
      setSession(nextSession);
      setStatus('Response generated.');
    } catch (error) {
      setStatus('Unable to generate response.');
    } finally {
      setLoading(false);
    }
  }

  function createNewChat() {
    const newSession: ChatSession = {
      id: crypto.randomUUID(),
      title: 'New conversation',
      messages: [],
      language: 'en'
    };
    setSessions([newSession, ...sessions]);
    setSession(newSession);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[320px_1fr]">
        <Sidebar
          sessions={sessions}
          activeSession={session}
          onSelect={setSession}
          onCreate={createNewChat}
          onThemeToggle={handleThemeToggle}
          theme={theme}
        />
        <main className="flex flex-col border-l border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
          <ChatPanel
            session={session}
            onSend={sendMessage}
            loading={loading}
            query={query}
            setQuery={setQuery}
            status={status}
            lastMessageRef={lastMessageRef}
          />
        </main>
      </div>
    </div>
  );
}
