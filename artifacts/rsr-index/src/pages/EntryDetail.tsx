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
          <BookOpen className="w-10 h-10 text-slate-300 mb-3" />
          <p className="text-sm text-slate-500 mb-4">Entry not found</p>
          <Link href="/library">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1.5 font-medium">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Library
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
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center gap-2">
        <Link href="/library">
          <span className="text-xs text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">Library</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-xs text-slate-500">{type}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-xs text-green-800 font-medium truncate">{entry.title}</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <ClassificationBadge classification={entry.classification} size="md" />
            <span className="text-xs text-slate-500">{type}</span>
            {hasCategory && <span className="text-xs text-slate-400">{(entry as { category: string }).category}</span>}
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">{entry.title}</h1>
          <p className="text-sm text-slate-700 leading-relaxed border-l-4 border-green-700 pl-4 bg-green-50 rounded-r-lg py-3 pr-4">{entry.summary}</p>
        </div>

        {/* Metadata bar */}
        <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
          {hasVerification && <VerificationBadge status={(entry as { verificationStatus: 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'DISPUTED' | 'ARCHIVAL' | 'UNDER_REVIEW' }).verificationStatus} />}
          {hasConfidence && <ConfidenceScore score={(entry as { confidenceScore: number }).confidenceScore} showBar />}
          {hasSourceCount && <SourceCountBadge count={(entry as { sourceCount: number }).sourceCount} />}
          {hasStatus && (
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full font-mono">
              {(entry as { status: string }).status}
            </span>
          )}
          {hasFoundedEra && (
            <span className="text-xs text-slate-500 font-mono">Est. {(entry as { foundedEra: string }).foundedEra}</span>
          )}
          {hasRadicalizationRisk && (
            <span className="text-xs text-red-700 font-semibold bg-red-50 border border-red-200 px-2 py-0.5 rounded-full font-mono">
              {(entry as { radicalizationRisk: string }).radicalizationRisk} risk
            </span>
          )}
        </div>

        {/* Description */}
        {hasDescription && (
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-900 mb-3 pb-3 border-b border-slate-200">Analysis</h2>
            <div className="space-y-3">
              {((entry as { description: string }).description).split('\n\n').map((para, i) => (
                <p key={i} className="text-sm text-slate-600 leading-relaxed">{para}</p>
              ))}
            </div>
          </div>
        )}

        {/* Symbol-specific fields */}
        {hasOriginContext && (
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <p className="text-xs text-slate-400 font-mono mb-2 uppercase tracking-wide">Origin Context</p>
              <p className="text-sm text-slate-700">{(entry as { originContext: string }).originContext}</p>
            </div>
            {hasExtremistMisuse && (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <p className="text-xs text-amber-700 font-mono mb-2 uppercase tracking-wide">Extremist Misuse</p>
                <p className="text-sm text-slate-700">{(entry as { extremistMisuse: string }).extremistMisuse}</p>
              </div>
            )}
          </div>
        )}

        {/* Platforms */}
        {hasPlatforms && (entry as { platforms: string[] }).platforms.length > 0 && (
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-900 mb-3 pb-3 border-b border-slate-200">Active Platforms</h2>
            <div className="flex flex-wrap gap-2">
              {(entry as { platforms: string[] }).platforms.map(p => (
                <span key={p} className="font-mono text-xs text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full">{p}</span>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {hasTags && (entry as { tags: string[] }).tags.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide font-mono">Tags</h2>
            <div className="flex flex-wrap gap-1.5">
              {(entry as { tags: string[] }).tags.map(tag => (
                <span key={tag} className="font-mono text-[10px] text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full">{tag}</span>
              ))}
            </div>
          </div>
        )}

        {/* Related entries */}
        {hasRelatedIds && (entry as { relatedIds: string[] }).relatedIds.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide font-mono">Related Entries</h2>
            <div className="flex flex-wrap gap-2">
              {(entry as { relatedIds: string[] }).relatedIds.map(rid => {
                const related = findEntry(rid);
                return (
                  <Link key={rid} href={`/entry/${rid}`}>
                    <span className="text-xs text-green-800 hover:text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full cursor-pointer transition-colors font-medium">
                      {related?.entry.title || rid}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-slate-200">
          <Link href="/library">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1.5 font-medium transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Library
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
