import { useRoute, Link } from 'wouter';
import { ChevronRight, ArrowLeft, BookOpen } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { SourceCountBadge } from '@/components/shared/SourceCountBadge';
import { ideologies } from '@/data/ideologies';
import { groups } from '@/data/groups';
import { symbols } from '@/data/symbols';
import { internetCulture } from '@/data/internetCulture';

function findEntry(id: string) {
  const ideology = ideologies.find(e => e.id === id);
  if (ideology) return { entry: ideology, type: 'Ideology' };
  const group = groups.find(e => e.id === id);
  if (group) return { entry: group, type: 'Group' };
  const symbol = symbols.find(e => e.id === id);
  if (symbol) return { entry: symbol, type: 'Symbol' };
  const culture = internetCulture.find(e => e.id === id);
  if (culture) return { entry: culture, type: 'Internet Culture' };
  return null;
}

export function EntryDetail() {
  const [, params] = useRoute('/entry/:id');
  const found = findEntry(params?.id || '');

  if (!found) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-64 p-6">
          <BookOpen className="w-8 h-8 text-slate-700 mb-3" />
          <p className="font-mono text-xs text-slate-600 mb-4">ENTRY NOT FOUND</p>
          <Link href="/index-library">
            <button className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" /> BACK TO INDEX
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  const { entry, type } = found;
  const hasDescription = 'description' in entry;
  const hasTags = 'tags' in entry;
  const hasRelatedIds = 'relatedIds' in entry;
  const hasVerification = 'verificationStatus' in entry;
  const hasConfidence = 'confidenceScore' in entry;
  const hasSourceCount = 'sourceCount' in entry;
  const hasStatus = 'status' in entry;
  const hasCategory = 'category' in entry;
  const hasPlatforms = 'platforms' in entry;
  const hasFoundedEra = 'foundedEra' in entry;
  const hasOriginContext = 'originContext' in entry;
  const hasExtremistMisuse = 'extremistMisuse' in entry;
  const hasRadicalizationRisk = 'radicalizationRisk' in entry;

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="px-6 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <Link href="/index-library">
          <span className="font-mono text-[10px] text-slate-600 hover:text-slate-400 cursor-pointer">INDEX</span>
        </Link>
        <ChevronRight className="w-3 h-3 text-slate-700" />
        <span className="font-mono text-[10px] text-slate-600">{type.toUpperCase()}</span>
        <ChevronRight className="w-3 h-3 text-slate-700" />
        <span className="font-mono text-[10px] text-emerald-500 truncate">{entry.title.toUpperCase()}</span>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <ClassificationBadge classification={entry.classification} size="md" />
            <span className="font-mono text-[9px] text-slate-600 uppercase">{type}</span>
            {hasCategory && <span className="font-mono text-[9px] text-slate-600">{(entry as { category: string }).category}</span>}
          </div>
          <h1 className="font-['Orbitron'] text-2xl font-bold text-slate-100 tracking-wide mb-4">{entry.title}</h1>
          <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-emerald-600 pl-4">{entry.summary}</p>
        </div>

        {/* Metadata bar */}
        <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-[#0f1117] border border-white/[0.06] rounded-sm">
          {hasVerification && <VerificationBadge status={(entry as { verificationStatus: 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'DISPUTED' | 'ARCHIVAL' | 'UNDER_REVIEW' }).verificationStatus} />}
          {hasConfidence && <ConfidenceScore score={(entry as { confidenceScore: number }).confidenceScore} showBar />}
          {hasSourceCount && <SourceCountBadge count={(entry as { sourceCount: number }).sourceCount} />}
          {hasStatus && (
            <span className="font-mono text-[10px] font-semibold text-amber-400">{(entry as { status: string }).status}</span>
          )}
          {hasFoundedEra && (
            <span className="font-mono text-[10px] text-slate-500">EST. {(entry as { foundedEra: string }).foundedEra}</span>
          )}
          {hasRadicalizationRisk && (
            <span className="font-mono text-[10px] text-red-400 font-semibold">
              {(entry as { radicalizationRisk: string }).radicalizationRisk} RADICALIZATION RISK
            </span>
          )}
        </div>

        {/* Description */}
        {hasDescription && (
          <div className="mb-6">
            <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-3">ANALYSIS</h2>
            <div className="space-y-3">
              {((entry as { description: string }).description).split('\n\n').map((para, i) => (
                <p key={i} className="text-sm text-slate-400 leading-relaxed">{para}</p>
              ))}
            </div>
          </div>
        )}

        {/* Symbol-specific fields */}
        {hasOriginContext && (
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-[#0f1117] border border-white/[0.06] rounded-sm">
              <p className="font-mono text-[9px] text-slate-600 mb-2">ORIGIN CONTEXT</p>
              <p className="text-sm text-slate-400">{(entry as { originContext: string }).originContext}</p>
            </div>
            {hasExtremistMisuse && (
              <div className="p-4 bg-amber-900/10 border border-amber-800/30 rounded-sm">
                <p className="font-mono text-[9px] text-amber-700 mb-2">EXTREMIST MISUSE</p>
                <p className="text-sm text-slate-400">{(entry as { extremistMisuse: string }).extremistMisuse}</p>
              </div>
            )}
          </div>
        )}

        {/* Platforms */}
        {hasPlatforms && (entry as { platforms: string[] }).platforms.length > 0 && (
          <div className="mb-6">
            <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-3">ACTIVE PLATFORMS</h2>
            <div className="flex flex-wrap gap-2">
              {(entry as { platforms: string[] }).platforms.map(p => (
                <span key={p} className="font-mono text-xs text-slate-400 bg-white/[0.04] border border-white/[0.06] px-2 py-1 rounded-sm">{p}</span>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {hasTags && (entry as { tags: string[] }).tags.length > 0 && (
          <div className="mb-6">
            <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-3">TAGS</h2>
            <div className="flex flex-wrap gap-1.5">
              {(entry as { tags: string[] }).tags.map(tag => (
                <span key={tag} className="font-mono text-[10px] text-slate-500 bg-white/[0.03] border border-white/[0.05] px-2 py-0.5 rounded-sm">{tag}</span>
              ))}
            </div>
          </div>
        )}

        {/* Related entries */}
        {hasRelatedIds && (entry as { relatedIds: string[] }).relatedIds.length > 0 && (
          <div className="mb-6">
            <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-3">RELATED ENTRIES</h2>
            <div className="flex flex-wrap gap-2">
              {(entry as { relatedIds: string[] }).relatedIds.map(rid => {
                const related = findEntry(rid);
                return (
                  <Link key={rid} href={`/entry/${rid}`}>
                    <span className="font-mono text-[10px] text-emerald-500 hover:text-emerald-300 bg-emerald-500/5 border border-emerald-500/15 px-2 py-1 rounded-sm cursor-pointer transition-colors">
                      {related?.entry.title || rid}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-8">
          <Link href="/index-library">
            <button className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1 transition-colors">
              <ArrowLeft className="w-3 h-3" /> BACK TO INDEX
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
