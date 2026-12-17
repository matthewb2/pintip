'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { apiPost, setSession, type AuthUser } from '@/lib/auth';

type LoginResponse = {
  ok: number;
  item: AuthUser & {
    token?: { accessToken: string; refreshToken: string };
  };
};

type Mode = 'login' | 'signup';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: { credential?: string }) => void;
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: Record<string, string | number | boolean | undefined>,
          ) => void;
        };
      };
    };
  }
}

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const googleButtonRef = useRef<HTMLDivElement | null>(null);

  const finishLogin = (res: LoginResponse) => {
    const token = res.item?.token;
    if (!token?.accessToken || !token?.refreshToken) {
      throw new Error('로그인 응답에 토큰이 없습니다.');
    }
    setSession({
      user: {
        _id: res.item._id,
        email: res.item.email,
        name: res.item.name,
        type: res.item.type,
        loginType: res.item.loginType,
        image: res.item.image ?? null,
      },
      accessToken: token.accessToken,
      refreshToken: token.refreshToken,
    });
    router.push('/');
    router.refresh();
  };

  const handleGoogleCredential = async (credential?: string) => {
    if (!credential) {
      setError('Google 인증 정보를 받지 못했습니다.');
      return;
    }
    setError(null);
    setNotice(null);
    setGoogleLoading(true);
    try {
      const res = await apiPost<LoginResponse>('/users/login/google', { credential });
      finishLogin(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google 로그인에 실패했습니다.');
    } finally {
      setGoogleLoading(false);
    }
  };

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !googleButtonRef.current) return;

    const renderGoogleButton = () => {
      if (!window.google || !googleButtonRef.current) return;
      googleButtonRef.current.innerHTML = '';
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response) => {
          void handleGoogleCredential(response.credential);
        },
      });
      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        locale: 'ko',
        width: 360,
        logo_alignment: 'left',
      });
    };

    const existing = document.querySelector('script[data-google-gsi="true"]') as HTMLScriptElement | null;
    if (existing) {
      if (window.google) renderGoogleButton();
      else existing.addEventListener('load', renderGoogleButton, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.googleGsi = 'true';
    script.onload = renderGoogleButton;
    document.head.appendChild(script);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      if (mode === 'signup') {
        await apiPost<LoginResponse>('/users', {
          email: email.trim(),
          password,
          name: name.trim(),
        });
        const loginRes = await apiPost<LoginResponse>('/users/login', {
          email: email.trim(),
          password,
        });
        finishLogin(loginRes);
        return;
      }

      const res = await apiPost<LoginResponse>('/users/login', {
        email: email.trim(),
        password,
      });
      finishLogin(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : '요청에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-slate-900">
          ← 메인으로 돌아가기
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          PinTip 계정
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">
          {mode === 'login' ? '로그인' : '회원가입'}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          {mode === 'login'
            ? '이메일 또는 Google 계정으로 로그인하세요.'
            : '간단한 정보로 PinTip 계정을 만들 수 있습니다.'}
        </p>

        <div className="mt-5 space-y-3">
          {GOOGLE_CLIENT_ID ? (
            <div className="space-y-2">
              <div ref={googleButtonRef} className="flex min-h-[44px] justify-center" />
              {googleLoading && (
                <p className="text-center text-xs text-slate-500">Google 로그인 처리 중...</p>
              )}
            </div>
          ) : (
            <button
              type="button"
              disabled
              className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-500"
              title="NEXT_PUBLIC_GOOGLE_CLIENT_ID 환경변수가 필요합니다"
            >
              <GoogleIcon />
              Google로 계속하기
            </button>
          )}

          {!GOOGLE_CLIENT_ID && (
            <p className="text-center text-[11px] text-amber-700">
              Google 로그인을 사용하려면 <code className="rounded bg-amber-50 px-1">NEXT_PUBLIC_GOOGLE_CLIENT_ID</code>를 설정하세요.
            </p>
          )}

          <div className="flex items-center gap-3 pt-1">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-[11px] font-medium text-slate-400">또는 이메일로 계속</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
              setNotice(null);
            }}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            로그인
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
              setNotice(null);
            }}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              mode === 'signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            회원가입
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-bold text-slate-700">이름 *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700">이메일 *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">비밀번호 *</label>
            <input
              type="password"
              required
              minLength={mode === 'signup' ? 8 : 1}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'signup' ? '8자 이상' : '비밀번호 입력'}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}
          {notice && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700">
              {notice}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full rounded-xl bg-emerald-500 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-600 disabled:opacity-50"
          >
            {loading ? '처리 중...' : mode === 'login' ? '로그인' : '회원가입 후 로그인'}
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] text-slate-400">
          로그인은 프로젝트 관리 기능을 위한 계정입니다. 후원 자체는 지갑만으로 익명 참여할 수 있습니다.
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.874 2.684-6.615Z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332Z" />
      <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.166 6.656 3.58 9 3.58Z" />
    </svg>
  );
}
