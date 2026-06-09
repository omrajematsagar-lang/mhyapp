export default function ProfilePage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-10 sm:px-8">
      <div className="rounded-[32px] border border-slate-200/70 bg-white/90 p-10 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/80">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Profile</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">View and manage your account details, billing, and preferences.</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Account details</h2>
            <dl className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div>
                <dt className="font-medium text-slate-900 dark:text-white">Name</dt>
                <dd>Alex Carter</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-900 dark:text-white">Email</dt>
                <dd>alex@novaai.app</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-900 dark:text-white">Member since</dt>
                <dd>March 2026</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Security</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <button className="w-full rounded-full bg-nova-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-nova-600">Logout</button>
              <button className="w-full rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200">Change password</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
