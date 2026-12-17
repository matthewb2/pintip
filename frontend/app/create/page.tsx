'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CreateProjectPage() {
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [network, setNetwork] = useState<'Base' | 'Polygon' | 'Arbitrum'>('Base');
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !tagline.trim() || !walletAddress.trim()) return;

    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9가-힣]+/g, '-')
        .replace(/^-|-$/g, '') || `project-${Date.now()}`;

    setCreatedSlug(slug);
  };

  const generatedHtml = createdSlug
    ? `<script src="https://pintip.kr/widget.js" data-project="${createdSlug}"></script>`
    : '';

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-slate-900">
          ← 메인으로 돌아가기
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          심사 없음 · 1분 즉시 발급
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900">한두 줄로 후원 위젯 만들기</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          예산서나 상세 이미지는 필요 없습니다. 프로젝트 소개 한두 줄과 수취 지갑 주소만 입력하세요.
        </p>

        {!createdSlug ? (
          <form onSubmit={handleCreate} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700">1. 프로젝트 이름 *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 무료 웹 워드프로세서 Doc3"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700">
                  2. 한두 줄 소개 * (최대 140자)
                </label>
                <span className="text-[11px] text-slate-400">{tagline.length} / 140</span>
              </div>
              <textarea
                rows={2}
                maxLength={140}
                required
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="어떤 프로젝트인지 한두 줄로 간결하게 적어주세요."
                className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                3. 공식 사이트 또는 저장소 URL
              </label>
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-bold text-slate-700">4. 네트워크 *</label>
                <select
                  value={network}
                  onChange={(e) => setNetwork(e.target.value as 'Base' | 'Polygon' | 'Arbitrum')}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="Base">Base</option>
                  <option value="Polygon">Polygon</option>
                  <option value="Arbitrum">Arbitrum</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700">
                  5. 수취 지갑 주소 (비수탁 직접 수령) *
                </label>
                <input
                  type="text"
                  required
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  placeholder="0x..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-emerald-500 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-600"
            >
              즉시 후원 위젯 코드 발급받기
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
            <div className="text-sm font-bold text-emerald-800">위젯 발급이 완료되었습니다!</div>
            <p className="text-xs text-slate-600">
              아래 한 줄을 홈페이지에 붙여넣으면 지갑 주소 노출 없이 바로 후원을 받고 온체인 내역이
              투명하게 집계됩니다.
            </p>

            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">임베드 스크립트</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(generatedHtml);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="font-bold text-emerald-600 hover:underline"
                >
                  {copied ? '복사됨!' : '코드 복사'}
                </button>
              </div>
              <pre className="mt-1.5 overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100">
                <code>{generatedHtml}</code>
              </pre>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCreatedSlug(null)}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                다시 작성하기
              </button>
              <Link
                href="/"
                className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                메인 피드로 이동
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
