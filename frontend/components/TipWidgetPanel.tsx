'use client';

import { useState } from 'react';
import { OnchainTipLog, Project } from '@/data/projects';

const PRESETS = [
  { label: '☕ 가벼운 응원', amount: '3' },
  { label: '🍱 든든한 한 끼', amount: '10' },
  { label: '🚀 서버비 보태기', amount: '25' },
];

export function TipWidgetPanel({ project }: { project: Project }) {
  const [selectedAmount, setSelectedAmount] = useState('3');
  const [token, setToken] = useState<'USDC' | 'USDT'>('USDC');
  const [logs, setLogs] = useState<OnchainTipLog[]>(project.logs);
  const [isSending, setIsSending] = useState(false);
  const [txSuccess, setTxSuccess] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<'html' | 'md' | 'wallet' | null>(null);

  const embedHtml = `<script src="https://pintip.kr/widget.js" data-project="${project.slug}"></script>`;
  const embedMarkdown = `[![PinTip 후원하기](https://pintip.kr/badge/${project.slug}.svg)](https://pintip.kr/p/${project.slug})`;

  const handleCopy = (text: string, type: 'html' | 'md' | 'wallet') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSimulateTip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAmount || Number(selectedAmount) <= 0) return;

    setIsSending(true);
    setTxSuccess(null);

    // 실제 연동 시 지갑(wagmi/viem) 서명 후 온체인 트랜잭션 해시 반환
    setTimeout(() => {
      const randomHex = (len: number) =>
        Array.from({ length: len }, () => Math.floor(Math.random() * 16).toString(16)).join('');

      const fakeHash = `0x${randomHex(8)}...${randomHex(4)}`;
      const fakeSender = `0x${randomHex(4)}...${randomHex(4)}`;

      const newLog: OnchainTipLog = {
        id: Date.now().toString(),
        senderAddress: fakeSender,
        amount: selectedAmount,
        token,
        txHash: fakeHash,
        createdAt: '방금 전',
      };

      setLogs([newLog, ...logs]);
      setIsSending(false);
      setTxSuccess(fakeHash);
    }, 500);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* 좌측: 2클릭 비수탁형 후원 위젯 & 투명 온체인 원장 */}
      <div className="space-y-6 lg:col-span-7">
        <form
          onSubmit={handleSimulateTip}
          className="rounded-2xl border-2 border-emerald-500/30 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">익명 지갑으로 바로 후원하기</h2>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
              {project.network} 네트워크
            </span>
          </div>

          {/* 1단계: 금액 선택 */}
          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-500">1. 후원 금액 선택</label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {PRESETS.map((preset) => {
                const active = selectedAmount === preset.amount;
                return (
                  <button
                    key={preset.amount}
                    type="button"
                    onClick={() => setSelectedAmount(preset.amount)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition ${
                      active
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{preset.label}</div>
                    <div className="mt-0.5 text-sm font-extrabold">${preset.amount}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                  $
                </span>
                <input
                  type="number"
                  min="1"
                  step="any"
                  value={selectedAmount}
                  onChange={(e) => setSelectedAmount(e.target.value)}
                  placeholder="직접 입력"
                  className="w-full rounded-xl border border-slate-200 py-2 pl-7 pr-3 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <select
                value={token}
                onChange={(e) => setToken(e.target.value as 'USDC' | 'USDT')}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="USDC">USDC</option>
                <option value="USDT">USDT</option>
              </select>
            </div>
          </div>

          {/* 2단계: 지갑 서명 실행 */}
          <button
            type="submit"
            disabled={isSending}
            className="mt-5 w-full rounded-xl bg-emerald-500 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-600 disabled:opacity-50"
          >
            {isSending
              ? '지갑 서명 처리 중...'
              : `2. 지갑 연결 후 ${selectedAmount || 0} ${token} 즉시 전송`}
          </button>

          <p className="mt-2.5 text-center text-[11px] text-slate-400">
            별도 회원가입이나 개인정보 입력 없이 창작자 지갑으로 직접 전송됩니다.
          </p>

          {txSuccess && (
            <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800">
              트랜잭션이 온체인에 기록되었습니다. TxHash:{' '}
              <span className="font-mono font-bold">{txSuccess}</span>
            </div>
          )}
        </form>

        {/* 댓글 없는 투명 온체인 후원 원장 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              투명 후원 내역 (온체인 원장) <span className="text-emerald-600">{logs.length}건</span>
            </h3>
            <span className="text-[11px] text-slate-400">위변조 불가 공개 기록</span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400">
                  <th className="pb-2 font-medium">후원 지갑 (익명)</th>
                  <th className="pb-2 font-medium">금액</th>
                  <th className="pb-2 font-medium">트랜잭션 (TxHash)</th>
                  <th className="pb-2 text-right font-medium">시각</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/70">
                    <td className="py-3 font-mono font-semibold text-slate-700">
                      {log.senderAddress}
                    </td>
                    <td className="py-3 font-bold text-emerald-600">
                      +{log.amount} {log.token}
                    </td>
                    <td className="py-3 font-mono text-slate-500">{log.txHash}</td>
                    <td className="py-3 text-right text-slate-400">{log.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 우측: 수취 지갑 검증 정보 & 홈페이지 위젯 코드 */}
      <aside className="space-y-4 lg:col-span-5">
        {/* 창작자 수취 지갑 공개 카드 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">창작자 수취 지갑 (직접 수령)</span>
            <button
              type="button"
              onClick={() => handleCopy(project.walletAddress, 'wallet')}
              className="text-xs font-semibold text-emerald-600 hover:underline"
            >
              {copiedType === 'wallet' ? '복사됨!' : '주소 복사'}
            </button>
          </div>
          <p className="mt-2 break-all rounded-lg bg-slate-50 p-2.5 font-mono text-xs text-slate-700 border border-slate-100">
            {project.walletAddress}
          </p>
        </div>

        {/* 임베드 위젯 코드 복사 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <span className="text-xs font-bold text-emerald-600">창작자용 위젯 스니펫</span>
          <h3 className="mt-1 text-base font-bold text-slate-900">내 홈페이지에 배지 붙이기</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            코드 한 줄만 붙여넣으면 방문자가 클릭 몇 번으로 후원하고 내역이 자동 집계됩니다.
          </p>

          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
            <p className="mb-2 text-[11px] text-slate-400">실제 노출 미리보기</p>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span>PinTip으로 후원하기</span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] text-emerald-300">
                ${project.totalUsd} 집계됨
              </span>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">웹사이트용 HTML</span>
              <button
                type="button"
                onClick={() => handleCopy(embedHtml, 'html')}
                className="font-semibold text-emerald-600 hover:underline"
              >
                {copiedType === 'html' ? '복사됨!' : '코드 복사'}
              </button>
            </div>
            <pre className="mt-1.5 overflow-x-auto rounded-lg bg-slate-900 p-2.5 text-[11px] text-slate-200">
              <code>{embedHtml}</code>
            </pre>
          </div>

          <div className="mt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">GitHub README용 마크다운</span>
              <button
                type="button"
                onClick={() => handleCopy(embedMarkdown, 'md')}
                className="font-semibold text-emerald-600 hover:underline"
              >
                {copiedType === 'md' ? '복사됨!' : '코드 복사'}
              </button>
            </div>
            <pre className="mt-1.5 overflow-x-auto rounded-lg bg-slate-900 p-2.5 text-[11px] text-slate-200">
              <code>{embedMarkdown}</code>
            </pre>
          </div>
        </div>
      </aside>
    </div>
  );
}
