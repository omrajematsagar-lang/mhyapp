export default function SettingsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-10 sm:px-8">
      <div className="rounded-[32px] border border-slate-200/70 bg-white/90 p-10 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/80">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Settings</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Manage your AI preferences, API key, and safety options.</p>
        <section className="mt-8 space-y-8">
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">API key management</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Store your OpenAI or Gemini API key securely in your account settings.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">API Key</label>
                <input className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-nova-500 focus:ring-2 focus:ring-nova-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" placeholder="sk-..." />
              </div>
              <button className="h-fit rounded-full bg-nova-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-nova-600">Save key</button>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">AI preferences</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <label className="flex items-center gap-3 rounded-3xl bg-white px-4 py-3 dark:bg-slate-950">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-nova-500" />
                Enable streaming responses
              </label>
              <label className="flex items-center gap-3 rounded-3xl bg-white px-4 py-3 dark:bg-slate-950">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-nova-500" />
                Use text-to-speech for assistant replies
              </label>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
