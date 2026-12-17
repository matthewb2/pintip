import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DUMMY_PROJECTS } from '@/data/projects';
import { TipWidgetPanel } from '@/components/TipWidgetPanel';

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = DUMMY_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-slate-900">
          ← 전체 프로젝트 목록으로
        </Link>
      </div>

      {/* 상단: 한두 줄 요약 명함형 카드 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                {project.category}
              </span>
              <span className="text-xs font-medium text-slate-500">{project.updatedAt}</span>
            </div>

            <h1 className="text-2xl font-extrabold text-slate-900">{project.title}</h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">{project.tagline}</p>

            <div className="pt-1">
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-emerald-600"
              >
                🔗 공식 사이트 / 저장소 ({project.websiteUrl})
              </a>
            </div>
          </div>

          <div className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-center">
            <div>
              <div className="text-[11px] font-medium text-slate-500">온체인 건수</div>
              <div className="mt-0.5 text-lg font-extrabold text-slate-900">
                {project.supporterCount}건
              </div>
            </div>
            <div className="w-px bg-slate-200" />
            <div>
              <div className="text-[11px] font-medium text-slate-500">누적 집계액</div>
              <div className="mt-0.5 text-lg font-extrabold text-emerald-600">
                ${project.totalUsd}
              </div>
            </div>
          </div>
        </div>
      </section>

      <TipWidgetPanel project={project} />
    </div>
  );
}
