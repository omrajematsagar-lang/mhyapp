import Link from 'next/link';
import { MessageSquare, Sparkles, Shield, Cloud } from 'lucide-react';

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-[32px] border border-slate-200/70 bg-white/90 p-10 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/80 dark:shadow-none">
          <span className="inline-flex rounded-full bg-nova-50 px-4 py-2 text-sm font-semibold text-nova-700 dark:bg-slate-800 dark:text-slate-100">AI-powered assistant for teams and creators</span>
          <h1 className="mt-8 text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">Nova AI — your intelligent chat companion.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Ask questions, summarize documents, generate code, translate content, and collaborate with a powerful AI assistant built for modern productivity.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/chat" className="rounded-full bg-nova-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-nova-600">Start chat</Link>
            <Link href="/login" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-100">Log in</Link>
          </div>
        </div>
        <div className="space-y-4">
          {[
            { icon: Sparkles, title: 'Context-aware', body: 'Keep conversation context across session messages.' },
            { icon: Shield, title: 'Secure backend', body: 'JWT auth, validation, and safe file handling.' },
            { icon: Cloud, title: 'AI integrations', body: 'OpenAI or Gemini API support for text and images.' },
            { icon: MessageSquare, title: 'Modern UI', body: 'Responsive chat interface with dark mode and message controls.' }
          ].map((feature) => (
            <div key={feature.title} className="rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/80">
              <feature.icon className="h-7 w-7 text-nova-500" />
              <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
