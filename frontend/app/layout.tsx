import type { Metadata } from 'next';
import Link from 'next/link';
import { PinTipLogo } from '@/components/PinTipLogo';
import { AuthButton } from '@/components/AuthButton';
import './globals.css';

export const metadata: Metadata = {
  title: 'PinTip 핀팁 — 한두 줄로 시작하는 비수탁형 투명 후원 위젯',
  description:
    '댓글·심사·복잡한 절차 없이 지갑 주소와 한두 줄 소개만으로 후원 위젯을 발급받으세요.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
            <Link href="/" className="hover:opacity-90">
              <PinTipLogo />
            </Link>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden text-xs font-medium text-slate-500 md:inline">
                익명 보장 · 온체인 투명 집계 · 수수료 0%
              </span>
              <AuthButton />
              <Link
                href="/create"
                className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600"
              >
                + 한두 줄로 위젯 만들기
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>

        <footer className="mt-16 border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
          PinTip(핀팁)은 자금을 보관하지 않으며 모든 후원 내역은 블록체인 트랜잭션으로 투명하게
          공개됩니다.
        </footer>
      </body>
    </html>
  );
}
