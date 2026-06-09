'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000'}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    setLoading(false);

    if (response.ok) {
      router.push('/chat');
      return;
    }

    const data = await response.json();
    setError(data?.message || 'Unable to log in.');
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-16 sm:px-8">
      <div className="rounded-[32px] border border-slate-200/80 bg-white/95 p-10 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/90">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Sign in to Nova AI</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Continue with your email to access your secure AI workspace.</p>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-nova-500 focus:ring-2 focus:ring-nova-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-nova-500 focus:ring-2 focus:ring-nova-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button className="w-full rounded-full bg-nova-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-nova-600" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Don&apos;t have an account?{' '}
          <a href="/register" className="font-semibold text-nova-600 hover:text-nova-700">Create one</a>
        </p>
      </div>
    </main>
  );
}
