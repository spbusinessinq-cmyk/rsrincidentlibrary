import { useRoute, Link } from 'wouter';
import { Monitor, ArrowLeft, ChevronRight, FileText, AlertCircle, TrendingUp, Users } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { RiskBadge } from '@/components/shared/RiskBadge';
import { platforms } from '@/data/platforms';

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'text-red-700 bg-red-50 border-red-200',
  DECLINING: 'text-amber-700 bg-amber-50 border-amber-200',
  BANNED: 'text-slate-600 bg-slate-100 border-slate-200',
  MONITORED: 'text-green-700 bg-green-50 border-green-200',
};

const MOD_COLORS: Record<string, string> = {
  STRICT: 'text-green-700 bg-green-50 border-green-200',
  MODERATE: 'text-amber-700 bg-amber-50 border-amber-200',
  MINIMAL: 'text-orange-700 bg-orange-50 border-orange-200',
  NONE: 'text-red-700 bg-red-50 border-red-200',
};

export function PlatformDetail() {
  const [, params] = useRoute('/platforms/:id');
  const platform = platforms.find(p => p.id === params?.id);

  if (!platform) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[50vh] p-6">
          <Monitor className="w-10 h-10 text-slate-300 mb-3" />
          <p className="text-slate-500 mb-4">Platform entry not found</p>
          <Link href="/platform-watch">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1.5 font-medium">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Platform Watch
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center gap-2 text-xs">
        <Link href="/platform-watch">
          <span className="text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">Platform Watch</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-green-800 font-medium">{platform.name}</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-800 leading-relaxed">
            Platform risk assessments reflect documented extremist community presence and amplification behaviors.
            Risk levels do not characterize the platform's overall user population or intended purposes.
          </p>
        </div>

        {/* Header */}
        <div className="flex items-center gap-2.5 mb-4 flex-wrap">
          <RiskBadge level={platform.riskLevel} />
          <span className={`text-xs font-semibold font-mono px-2.5 py-1 rounded-full border ${STATUS_COLORS[platform.status] ?? 'text-slate-600 bg-slate-100 border-slate-200'}`}>
            {platform.status}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">{platform.name}</h1>
        <p className="text-lg text-slate-600 leading-relaxed mb-8">{platform.summary}</p>

        {/* Key metadata */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Moderation Level</p>
            <span className={`text-xs font-semibold font-mono px-2 py-0.5 rounded border ${MOD_COLORS[platform.moderation] ?? 'text-slate-600 bg-slate-100 border-slate-200'}`}>
              {platform.moderation}
            </span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Monitor Status</p>
            <span className={`text-xs font-semibold font-mono px-2 py-0.5 rounded border ${STATUS_COLORS[platform.status] ?? 'text-slate-600 bg-slate-100 border-slate-200'}`}>
              {platform.status}
            </span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">User Base</p>
            <p className="text-sm font-semibold text-slate-800">{platform.userBase}</p>
          </div>
        </div>

        {/* Documented ecosystems */}
        {platform.ecosystems.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-slate-400" />
              <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest">Documented Extremist Ecosystems</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {platform.ecosystems.map(eco => (
                <span key={eco} className="text-sm font-mono bg-red-50 border border-red-200 text-red-800 rounded-full px-3 py-1.5">
                  {eco}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Migration patterns */}
        {platform.migrationPatterns.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-slate-400" />
              <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest">Documented Migration Patterns</h2>
            </div>
            <ul className="space-y-2">
              {platform.migrationPatterns.map((pattern, i) => (
                <li key={i} className="flex items-start gap-2.5 text-slate-700">
                  <span className="text-green-700 mt-1 shrink-0 font-bold text-xs">&rsaquo;</span>
                  {pattern}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Amplification behaviors */}
        {platform.amplificationBehaviors.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6">
            <h2 className="text-xs font-semibold text-amber-800 font-mono uppercase tracking-widest mb-3">Amplification Behaviors</h2>
            <ul className="space-y-2">
              {platform.amplificationBehaviors.map((behavior, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-amber-900">
                  <span className="text-amber-500 mt-1 shrink-0 font-bold">&rsaquo;</span>
                  {behavior}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related entries */}
        {platform.relatedIds.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-3">Related Library Entries</h2>
            <div className="flex flex-wrap gap-2">
              {platform.relatedIds.map(id => (
                <Link key={id} href={`/entry/${id}`}>
                  <span className="text-sm font-mono bg-white border border-slate-200 hover:border-green-300 hover:bg-green-50 text-slate-700 hover:text-green-800 rounded-full px-3 py-1.5 cursor-pointer transition-colors">
                    {id.replace(/-/g, ' ')}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
          <Link href="/platform-watch">
            <button className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Platform Watch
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
