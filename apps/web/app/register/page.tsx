'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000'}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    setLoading(false);

    if (response.ok) {
      router.push('/login');
      return;
    }

    const data = await response.json();
    setError(data?.message || 'Unable to create account.');
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-16 sm:px-8">
      <div className="rounded-[32px] border border-slate-200/80 bg-white/95 p-10 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/90">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Create your Nova AI account</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Register now and keep your AI conversations secure with persistent history.</p>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Full name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-nova-500 focus:ring-2 focus:ring-nova-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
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
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Already registered?{' '}
          <a href="/login" className="font-semibold text-nova-600 hover:text-nova-700">Sign in</a>
        </p>
      </div>
    </main>
  );
}
