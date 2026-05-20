import { Monitor, AlertCircle } from 'lucide-react';
import { Link } from 'wouter';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { RiskBadge } from '@/components/shared/RiskBadge';
import { platforms } from '@/data/platforms';

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'text-red-700 bg-red-50 border-red-200',
  DECLINING: 'text-amber-700 bg-amber-50 border-amber-200',
  BANNED: 'text-slate-600 bg-slate-100 border-slate-200',
  MONITORED: 'text-green-700 bg-green-50 border-green-200',
};

const MOD_COLORS: Record<string, string> = {
  STRICT: 'text-green-700',
  MODERATE: 'text-amber-700',
  MINIMAL: 'text-orange-700',
  NONE: 'text-red-700',
};

export function PlatformWatch() {
  return (
    <Layout>
      <PageHeader
        icon={Monitor}
        title="Platform Watch"
        subtitle="Tracking of extremist platform ecosystems and migration patterns"
        badge="Platform Watch"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              Platform risk assessments reflect documented extremist community presence and amplification behaviors. Risk levels do not characterize the platforms' overall user populations or intended purposes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platforms.map(platform => (
            <Link key={platform.id} href={`/platforms/${platform.id}`}>
              <div
                className="bg-white border border-slate-200 rounded-xl p-5 hover:border-green-300 hover:shadow-sm transition-all cursor-pointer h-full"
                data-testid={`platform-card-${platform.id}`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-1">{platform.name}</h3>
                    <p className="text-xs text-slate-500">{platform.userBase}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className={`font-mono text-[9px] font-bold border rounded-full px-2 py-0.5 ${STATUS_COLORS[platform.status] ?? 'text-slate-600 bg-slate-100 border-slate-200'}`}>
                      {platform.status}
                    </span>
                    <RiskBadge level={platform.riskLevel} />
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed mb-4">{platform.summary}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-[10px] text-slate-400 font-mono mb-2 uppercase tracking-wide">Migration patterns</p>
                    <ul className="space-y-1">
                      {platform.migrationPatterns.slice(0, 3).map((p, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                          <span className="text-green-700 mt-0.5 shrink-0 font-bold">→</span> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-mono mb-2 uppercase tracking-wide">Amplification behaviors</p>
                    <ul className="space-y-1">
                      {platform.amplificationBehaviors.slice(0, 3).map((b, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                          <span className="text-amber-600 mt-0.5 shrink-0">!</span> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 font-mono mb-1 uppercase tracking-wide">Moderation level</p>
                    <span className={`text-xs font-semibold ${MOD_COLORS[platform.moderation] ?? 'text-slate-600'}`}>
                      {platform.moderation}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-mono mb-1 uppercase tracking-wide">Active ecosystems</p>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {platform.ecosystems.slice(0, 2).map(e => (
                        <span key={e} className="font-mono text-[9px] text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">{e}</span>
                      ))}
                      {platform.ecosystems.length > 2 && (
                        <span className="font-mono text-[9px] text-slate-400">+{platform.ecosystems.length - 2}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
