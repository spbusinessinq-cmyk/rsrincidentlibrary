import { useRoute, Link } from 'wouter';
import { Users, ArrowLeft, ChevronRight, AlertTriangle, FileText, ExternalLink, Shield } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { SourceCountBadge } from '@/components/shared/SourceCountBadge';
import { groups } from '@/data/groups';
import { sources } from '@/data/sources';

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: 'bg-red-50 text-red-800 border-red-200',
  MONITORED: 'bg-amber-50 text-amber-800 border-amber-200',
  FRAGMENTED: 'bg-orange-50 text-orange-800 border-orange-200',
  DEFUNCT: 'bg-slate-100 text-slate-600 border-slate-200',
};

const LABEL_COLORS: Record<string, string> = {
  DOJ: 'text-blue-800 bg-blue-50 border-blue-200',
  FBI: 'text-blue-700 bg-blue-50 border-blue-200',
  DHS: 'text-green-800 bg-green-50 border-green-200',
  COURT_RECORDS: 'text-purple-800 bg-purple-50 border-purple-200',
  ACADEMIC: 'text-amber-800 bg-amber-50 border-amber-200',
  LOCAL_REPORTING: 'text-slate-700 bg-slate-100 border-slate-200',
  INVESTIGATIVE: 'text-orange-800 bg-orange-50 border-orange-200',
  PUBLIC_STATEMENT: 'text-sky-800 bg-sky-50 border-sky-200',
  ARCHIVE: 'text-slate-600 bg-slate-100 border-slate-200',
  WATCHDOG: 'text-red-800 bg-red-50 border-red-200',
};

export function DossierDetail() {
  const [, params] = useRoute('/dossiers/:id');
  const group = groups.find(g => g.id === params?.id);

  if (!group) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[50vh] p-6">
          <Users className="w-10 h-10 text-slate-300 mb-3" />
          <p className="text-slate-500 mb-4">Group dossier not found</p>
          <Link href="/dossiers">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1.5 font-medium">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Dossiers
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  const relatedSources = sources.filter(s =>
    s.relatedIds.some(id => group.relatedIds.includes(id) || id === group.id)
  );

  return (
    <Layout>
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center gap-2 text-xs">
        <Link href="/dossiers">
          <span className="text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">Group Dossiers</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-green-800 font-medium truncate">{group.title}</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex items-center gap-2.5 mb-4 flex-wrap">
          <ClassificationBadge classification={group.classification} size="md" />
          <span className={`text-xs font-semibold font-mono px-2.5 py-1 rounded-full border ${STATUS_STYLES[group.status] ?? 'bg-slate-100 text-slate-600 border-slate-200'}`}>
            {group.status}
          </span>
          <span className="text-sm text-slate-500">{group.category}</span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">{group.title}</h1>
        <p className="text-lg text-slate-600 leading-relaxed mb-6">{group.summary}</p>

        {/* Editorial disclaimer */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8 flex items-start gap-2.5">
          <Shield className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
          <p className="text-sm text-blue-800 leading-relaxed">
            This dossier documents publicly available information only — government reports, court records, academic research, and established investigative journalism.
            RSR INDEX does not publish private addresses, identify private individuals, or provide operational intelligence.
          </p>
        </div>

        {/* Description */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
          <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-4">Overview</h2>
          <p className="text-slate-700 leading-relaxed">{group.description}</p>
        </div>

        {/* Metadata grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Activity Status</p>
            <span className={`text-xs font-semibold font-mono px-2 py-0.5 rounded border ${STATUS_STYLES[group.status] ?? 'bg-slate-100 text-slate-600 border-slate-200'}`}>
              {group.status}
            </span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Founded Era</p>
            <p className="text-sm font-semibold text-slate-800">{group.foundedEra}</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Last Reviewed</p>
            <p className="text-sm font-semibold text-slate-800">
              {new Date(group.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Platforms */}
        {group.platforms.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
            <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-1">Publicly Documented Platforms</h2>
            <p className="text-xs text-slate-400 mb-3">Platforms where community activity has been documented in public-record sources.</p>
            <div className="flex flex-wrap gap-2">
              {group.platforms.map(p => (
                <span key={p} className="text-sm font-mono bg-slate-100 border border-slate-200 text-slate-700 rounded-full px-3 py-1.5">
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Confidence */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Verification</p>
            <VerificationBadge status={group.verificationStatus} />
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Confidence</p>
            <ConfidenceScore score={group.confidenceScore} />
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Sources</p>
            <SourceCountBadge count={group.sourceCount} />
          </div>
        </div>

        {/* Source Room */}
        {relatedSources.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-3">Source Room</h2>
            <div className="space-y-2">
              {relatedSources.slice(0, 5).map(src => (
                <Link key={src.id} href={`/sources/${src.id}`}>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-green-300 hover:bg-green-50/30 transition-all cursor-pointer flex items-start gap-3">
                    <span className={`text-[9px] font-bold font-mono border rounded-full px-2 py-0.5 shrink-0 mt-0.5 ${LABEL_COLORS[src.label] ?? 'text-slate-600 bg-slate-100 border-slate-200'}`}>
                      {src.label.replace(/_/g, ' ')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900 leading-snug">{src.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{src.organization} &middot; {src.year}</p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                  </div>
                </Link>
              ))}
              {relatedSources.length > 5 && (
                <Link href="/source-vault">
                  <p className="text-sm text-green-800 hover:text-green-900 mt-2 text-center transition-colors cursor-pointer">
                    View all {relatedSources.length} related sources &rarr;
                  </p>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Tags */}
        {group.tags.length > 0 && (
          <div className="mb-8">
            <p className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3">Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {group.tags.map(tag => (
                <span key={tag} className="text-xs font-mono bg-white border border-slate-200 text-slate-600 rounded-full px-2.5 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Confidence note */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-8">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">Confidence Note</p>
          <p className="text-sm text-slate-600 leading-relaxed">
            This entry is assessed at {group.confidenceScore}% confidence based on {group.sourceCount} cross-referenced sources.
            Assessments reflect documented public-record information as of the last review date.
            Classifications may change as new information becomes available.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
          <Link href="/dossiers">
            <button className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Dossiers
            </button>
          </Link>
          <Link href="/corrections">
            <button className="flex items-center gap-1.5 text-xs text-green-800 hover:text-green-900 border border-green-300 rounded-lg px-3 py-1.5 transition-colors hover:bg-green-50">
              <FileText className="w-3 h-3" /> Submit Correction
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
