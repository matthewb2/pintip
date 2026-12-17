'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { clearSession, getSession, type AuthSession } from '@/lib/auth';

export function AuthButton() {
  const [session, setSessionState] = useState<AuthSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSessionState(getSession());
      setReady(true);
    };
    sync();
    window.addEventListener('pintip-auth-changed', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('pintip-auth-changed', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  // Avoid hydration mismatch by rendering a stable placeholder until mounted.
  if (!ready) {
    return (
      <Link
        href="/login"
        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
      >
        로그인
      </Link>
    );
  }

  if (session?.user) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden max-w-[140px] truncate text-xs font-medium text-slate-600 sm:inline" title={session.user.email}>
          {session.user.name || session.user.email}
        </span>
        <button
          type="button"
          onClick={() => {
            clearSession();
            setSessionState(null);
          }}
          className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          로그아웃
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
    >
      로그인
    </Link>
  );
}
