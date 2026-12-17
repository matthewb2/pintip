import Link from 'next/link';
import { DUMMY_PROJECTS } from '@/data/projects';

export default function HomePage() {
  const recentTxLogs = DUMMY_PROJECTS.flatMap((p) =>
    p.logs.map((log) => ({
      ...log,
      projectTitle: p.title,
      projectSlug: p.slug,
      network: p.network,
    })),
  ).slice(0, 4);

  return (
    <div className="space-y-10">
      {/* 경량 히어로 & 온체인 실시간 원장 요약 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            비수탁형 · 익명 지갑 후원 · 온체인 투명 공개
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            한두 줄로 꽂아두는 가장 투명한 후원 배지
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            장황한 소개글도, 분쟁을 부르는 댓글창도 없습니다. 수취 지갑과 한두 줄 설명만으로 위젯을
            발급받고 모든 후원 내역을 블록체인 원장으로 투명하게 공개하세요.
          </p>
        </div>

        {/* 실시간 온체인 트랜잭션 로그 (메시지/댓글 없는 순수 거래 기록) */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">실시간 온체인 후원 원장</p>
            <span className="text-[11px] text-slate-400">블록체인 검증 완료 내역</span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {recentTxLogs.map((tx) => (
              <Link
                key={tx.id}
                href={`/p/${tx.projectSlug}`}
                className="rounded-xl border border-slate-100 bg-slate-50 p-3 transition hover:border-emerald-300 hover:bg-emerald-50/30"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-emerald-600">
                    +{tx.amount} {tx.token}
                  </span>
                  <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 border border-slate-200">
                    {tx.network}
                  </span>
                </div>
                <p className="mt-1.5 truncate text-xs font-bold text-slate-800">
                  {tx.projectTitle}
                </p>
                <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>{tx.senderAddress}</span>
                  <span>{tx.createdAt}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 한두 줄 명함형 프로젝트 목록 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">등록된 프로젝트</h2>
          <span className="text-xs text-slate-500">총 {DUMMY_PROJECTS.length}개</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {DUMMY_PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/p/${project.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-400 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                      {project.category}
                    </span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      {project.network}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.walletAddress.slice(0, 6)}...{project.walletAddress.slice(-4)}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-emerald-600">
                  {project.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{project.tagline}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                <span className="font-semibold text-slate-700">
                  누적 {project.supporterCount}건 ·{' '}
                  <span className="text-emerald-600">${project.totalUsd}</span>
                </span>
                <span className="font-semibold text-emerald-600 transition-transform group-hover:translate-x-0.5">
                  후원 및 원장 보기 →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
