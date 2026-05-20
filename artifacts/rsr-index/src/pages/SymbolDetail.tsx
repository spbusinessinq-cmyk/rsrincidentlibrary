import { useRoute, Link } from 'wouter';
import { Hash, ArrowLeft, ChevronRight, AlertTriangle, FileText, BookOpen, ExternalLink } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { SourceCountBadge } from '@/components/shared/SourceCountBadge';
import { symbols } from '@/data/symbols';
import { gpaheSymbols } from '@/data/imports/gpaheSymbols.manual';

const CATEGORY_LABELS: Record<string, string> = {
  NUMERIC_DOGWHISTLE: 'Numeric Dogwhistle',
  VISUAL_SYMBOL: 'Visual Symbol',
  CODED_SLOGAN: 'Coded Slogan',
  MEME_ICONOGRAPHY: 'Meme Iconography',
  HISTORICAL_MISUSE: 'Historical Misuse',
};

export function SymbolDetail() {
  const [, params] = useRoute('/symbols/:id');
  const symbol = symbols.find(s => s.id === params?.id);

  if (!symbol) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[50vh] p-6">
          <Hash className="w-10 h-10 text-slate-300 mb-3" />
          <p className="text-slate-500 mb-4">Symbol entry not found</p>
          <Link href="/symbols">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1.5 font-medium">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Symbol Index
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  const img = symbol.imageData;
  const hasValidImage = symbol.imageStatus === 'approved' && !!(img?.imageUrl);
  const gpaheRecord = gpaheSymbols.find(g => g.rsrSymbolId === symbol.id);

  return (
    <Layout>
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center gap-2 text-xs">
        <Link href="/symbols">
          <span className="text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">Symbol Index</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-green-800 font-medium truncate">{symbol.title}</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <ClassificationBadge classification={symbol.classification} size="md" />
          <span className="text-xs font-mono text-slate-500 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-0.5">
            {CATEGORY_LABELS[symbol.category] ?? symbol.category.replace(/_/g, ' ')}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">{symbol.title}</h1>
        <p className="text-lg text-slate-600 leading-relaxed mb-8">{symbol.summary}</p>

        {/* Image policy note */}
        <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 mb-4">
          <span className="text-[10px] font-mono text-slate-400 leading-relaxed">
            External symbol databases may be cited as research sources. Images are only displayed when free-use licensing, public-domain status, or explicit permission is confirmed.{' '}
            <a href="/image-ethics" className="underline hover:text-slate-600">Image policy</a>
          </span>
        </div>

        {/* Controlled image display */}
        <div className="mb-8">
          {hasValidImage ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              {img!.sensitivityLevel === 'HIGH' && (
                <div className="flex items-center gap-2 mb-4 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <p className="text-sm text-amber-800">Sensitive symbol — shown in analytical context only. Not for decorative or promotional use.</p>
                </div>
              )}
              <div className="flex justify-center mb-3">
                <img
                  src={img!.imageUrl}
                  alt={`Controlled reference: ${symbol.title}`}
                  className="max-h-36 max-w-xs object-contain grayscale opacity-60 rounded border border-slate-200"
                />
              </div>
              <p className="text-sm text-slate-600 text-center mb-1">{img!.caption}</p>
              <p className="text-xs text-slate-400 text-center font-mono">
                Credit: {img!.credit} &middot; License: {img!.license} &middot;{' '}
                <a href={img!.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Source</a>
              </p>
              {img!.license === 'Original RSR INDEX educational asset' && (
                <p className="text-[10px] text-slate-400 text-center font-mono mt-2 italic leading-relaxed">
                  This visual is an original RSR INDEX educational reference, not an endorsement, reproduction of propaganda, or third-party database asset.
                </p>
              )}
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                <BookOpen className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <p className="font-medium text-slate-700 mb-1">Visual reference pending review</p>
                <p className="text-sm text-slate-500 leading-relaxed mb-3">
                  RSR INDEX only displays images with a verified free-use license, public-domain status,
                  or documented government-source attribution. A licensed visual reference for this entry
                  has not yet been cleared for display.
                </p>
                <Link href="/image-ethics">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 underline underline-offset-2 cursor-pointer transition-colors">
                    <ExternalLink className="w-3 h-3" />
                    RSR INDEX image policy
                  </span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Analysis sections */}
        <div className="space-y-4 mb-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xs font-semibold text-green-800 font-mono uppercase tracking-widest mb-3">Historical &amp; Normal Context</h2>
            <p className="text-slate-700 leading-relaxed">{symbol.originContext}</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <h2 className="text-xs font-semibold text-amber-900 font-mono uppercase tracking-widest">Extremist Misuse</h2>
            </div>
            <p className="text-amber-900 leading-relaxed">{symbol.extremistMisuse}</p>
          </div>

          {symbol.description && symbol.description !== symbol.summary && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-xs font-semibold text-slate-600 font-mono uppercase tracking-widest mb-3">Detailed Analysis</h2>
              <p className="text-slate-700 leading-relaxed">{symbol.description}</p>
            </div>
          )}

          {symbol.commonEnvironments && symbol.commonEnvironments.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-xs font-semibold text-slate-600 font-mono uppercase tracking-widest mb-3">Common Misuse Environments</h2>
              <ul className="space-y-1.5">
                {symbol.commonEnvironments.map(env => (
                  <li key={env} className="flex items-start gap-2 text-slate-700">
                    <span className="text-green-700 mt-1 shrink-0 font-bold text-xs">&#9656;</span>
                    {env}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-red-50 border border-red-200 rounded-xl p-5">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-red-900 mb-1">Research Caution</p>
                <p className="text-sm text-red-800 leading-relaxed">
                  {symbol.cautionNote ?? 'Symbol documentation is for threat assessment, educational, and research use only. Context is essential — many symbols have legitimate uses outside extremist contexts. Do not use symbol identification alone as the basis for any assessment. Consult trained threat assessment professionals.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Metadata grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Verification</p>
            <VerificationBadge status={symbol.verificationStatus} />
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Confidence</p>
            <ConfidenceScore score={symbol.confidenceScore} />
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Sources</p>
            <SourceCountBadge count={symbol.sourceCount} />
          </div>
        </div>

        {/* Tags */}
        {symbol.tags.length > 0 && (
          <div className="mb-8">
            <p className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3">Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {symbol.tags.map(tag => (
                <span key={tag} className="text-xs font-mono bg-white border border-slate-200 text-slate-600 rounded-full px-2.5 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
          <Link href="/symbols">
            <button className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Symbol Index
            </button>
          </Link>
          <div className="flex items-center gap-2 flex-wrap">
            {gpaheRecord && (
              <a
                href={gpaheRecord.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-50 hover:border-slate-300"
              >
                <ExternalLink className="w-3 h-3" />
                GPAHE Reference
              </a>
            )}
            <Link href="/corrections">
              <button className="flex items-center gap-1.5 text-xs text-green-800 hover:text-green-900 border border-green-300 rounded-lg px-3 py-1.5 transition-colors hover:bg-green-50">
                <FileText className="w-3 h-3" /> Submit Correction
              </button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
