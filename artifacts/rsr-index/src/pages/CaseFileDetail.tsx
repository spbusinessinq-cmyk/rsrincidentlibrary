import { useRoute, Link } from 'wouter';
import { FolderOpen, ArrowLeft, ChevronRight } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { SourceCountBadge } from '@/components/shared/SourceCountBadge';
import { caseFiles } from '@/data/caseFiles';

export function CaseFileDetail() {
  const [, params] = useRoute('/case-files/:id');
  const cf = caseFiles.find(c => c.id === params?.id);

  if (!cf) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-64 p-6">
          <FolderOpen className="w-8 h-8 text-slate-700 mb-3" />
          <p className="font-mono text-xs text-slate-600 mb-4">CASE FILE NOT FOUND</p>
          <Link href="/case-files">
            <button className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" /> BACK TO CASE FILES
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="px-6 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <Link href="/case-files">
          <span className="font-mono text-[10px] text-slate-600 hover:text-slate-400 cursor-pointer">CASE FILES</span>
        </Link>
        <ChevronRight className="w-3 h-3 text-slate-700" />
        <span className="font-mono text-[10px] text-emerald-500 truncate">{cf.title.toUpperCase()}</span>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <ClassificationBadge classification={cf.classification} size="md" />
            <span className="font-mono text-[9px] text-slate-600">PUBLISHED {cf.publishedDate}</span>
            <span className="font-mono text-[9px] text-slate-600">UPDATED {cf.lastUpdated}</span>
          </div>
          <h1 className="font-['Orbitron'] text-xl font-bold text-slate-100 tracking-wide mb-2">{cf.title}</h1>
          <p className="text-sm text-slate-500 font-mono mb-4">{cf.subtitle}</p>
          <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-emerald-600 pl-4">{cf.summary}</p>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap gap-4 mb-8 p-4 bg-[#0f1117] border border-white/[0.06] rounded-sm">
          <ConfidenceScore score={cf.confidenceScore} showBar />
          <SourceCountBadge count={cf.sourceCount} />
          <div className="flex flex-wrap gap-1">
            {cf.tags.map(tag => (
              <span key={tag} className="font-mono text-[9px] text-slate-600 bg-white/[0.02] border border-white/[0.04] px-1.5 py-0.5 rounded-sm">{tag}</span>
            ))}
          </div>
        </div>

        {/* Key Findings */}
        <div className="mb-8 p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-sm">
          <h2 className="font-['Orbitron'] text-xs font-bold text-emerald-500 tracking-wider mb-3">KEY FINDINGS</h2>
          <ol className="space-y-2">
            {cf.keyFindings.map((finding, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-mono text-[10px] font-bold text-emerald-700 shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}.</span>
                <p className="text-xs text-slate-300 leading-relaxed">{finding}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {cf.sections.map((section, i) => (
            <div key={i} className="prose-dark" data-testid={`section-${i}`}>
              <h2 className="font-['Orbitron'] text-sm font-bold text-slate-200 tracking-wide mb-3 pb-2 border-b border-white/[0.06]">
                {section.heading}
              </h2>
              <div className="text-sm text-slate-400 leading-relaxed space-y-3">
                {section.content.split('\n').map((para, pi) => (
                  <p key={pi}>{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-10 p-4 bg-[#0f1117] border border-white/[0.06] rounded-sm">
          <p className="font-mono text-[9px] text-slate-700 leading-relaxed">
            This case file is an analytical research document. All content is for research and education purposes.
            No manifesto content, tactical details, or private identifying information is included.
            Sources are available in the Source Vault. Confidence score reflects source availability and analytical certainty.
          </p>
        </div>

        <div className="mt-6">
          <Link href="/case-files">
            <button className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1 transition-colors">
              <ArrowLeft className="w-3 h-3" /> BACK TO CASE FILES
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
