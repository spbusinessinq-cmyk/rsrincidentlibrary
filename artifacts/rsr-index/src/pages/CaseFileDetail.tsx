import { useRoute, Link } from 'wouter';
import { FolderOpen, ArrowLeft, ChevronRight, ShieldCheck } from 'lucide-react';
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
          <FolderOpen className="w-10 h-10 text-slate-300 mb-3" />
          <p className="text-sm text-slate-500 mb-4">Case file not found</p>
          <Link href="/case-files">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1 font-medium">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Case Files
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center gap-2">
        <Link href="/case-files">
          <span className="text-xs text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">Case Files</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-xs text-green-800 font-medium truncate">{cf.title}</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <ClassificationBadge classification={cf.classification} size="md" />
            <span className="text-xs text-slate-400 font-mono">Published {cf.publishedDate}</span>
            <span className="text-xs text-slate-400 font-mono">Updated {cf.lastUpdated}</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">{cf.title}</h1>
          <p className="text-sm text-slate-500 italic mb-4">{cf.subtitle}</p>
          <p className="text-sm text-slate-700 leading-relaxed border-l-4 border-green-700 pl-4 bg-green-50 rounded-r-lg py-3 pr-4">{cf.summary}</p>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap gap-4 mb-8 p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <ConfidenceScore score={cf.confidenceScore} showBar />
          <SourceCountBadge count={cf.sourceCount} />
          <div className="flex flex-wrap gap-1">
            {cf.tags.map(tag => (
              <span key={tag} className="font-mono text-[9px] text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">{tag}</span>
            ))}
          </div>
        </div>

        {/* Key Findings */}
        <div className="mb-8 p-5 bg-green-50 border border-green-200 rounded-xl">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-4 h-4 text-green-800" />
            <h2 className="text-sm font-bold text-green-900 uppercase tracking-wide">Key Findings</h2>
          </div>
          <ol className="space-y-3">
            {cf.keyFindings.map((finding, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-green-700 shrink-0 mt-0.5 w-5">{String(i + 1).padStart(2, '0')}.</span>
                <p className="text-sm text-slate-700 leading-relaxed">{finding}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {cf.sections.map((section, i) => (
            <div key={i} data-testid={`section-${i}`}>
              <h2 className="text-base font-bold text-slate-900 mb-3 pb-3 border-b border-slate-200">
                {section.heading}
              </h2>
              <div className="text-sm text-slate-600 leading-relaxed space-y-3">
                {section.content.split('\n').map((para, pi) => (
                  <p key={pi}>{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-10 p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <p className="text-xs text-slate-500 leading-relaxed font-mono">
            This case file is an analytical research document. All content is for research and education purposes.
            No manifesto content, tactical details, or private identifying information is included.
            Sources are available in the Source Vault. Confidence score reflects source availability and analytical certainty.
          </p>
        </div>

        <div className="mt-8">
          <Link href="/case-files">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1.5 font-medium transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Case Files
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
