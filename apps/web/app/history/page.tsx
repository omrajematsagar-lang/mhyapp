export default function ChatHistoryPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10 sm:px-8">
      <div className="rounded-[32px] border border-slate-200/70 bg-white/90 p-10 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/80">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Chat history</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Review past conversations, export transcripts, and continue your work with Nova AI.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Chat session {index + 1}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">A conversation summary or the last prompt from this session.</p>
              <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                <span>Export</span>
                <button className="rounded-full border border-slate-300 px-3 py-1 text-slate-600 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200">PDF</button>
                <button className="rounded-full border border-slate-300 px-3 py-1 text-slate-600 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200">TXT</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
