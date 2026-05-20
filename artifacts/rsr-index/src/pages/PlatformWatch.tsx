import { Monitor, AlertCircle } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { RiskBadge } from '@/components/shared/RiskBadge';
import { platforms } from '@/data/platforms';

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'text-red-400 bg-red-900/20 border-red-800',
  DECLINING: 'text-amber-400 bg-amber-900/20 border-amber-800',
  BANNED: 'text-slate-400 bg-slate-900/20 border-slate-700',
  MONITORED: 'text-emerald-400 bg-emerald-900/20 border-emerald-800',
};

const MOD_COLORS: Record<string, string> = {
  STRICT: 'text-emerald-400',
  MODERATE: 'text-amber-400',
  MINIMAL: 'text-orange-400',
  NONE: 'text-red-400',
};

export function PlatformWatch() {
  return (
    <Layout>
      <PageHeader
        icon={Monitor}
        title="Platform Watch"
        subtitle="Real-time tracking of extremist platform ecosystems and migration patterns"
        badge="RSR INDEX / PLATFORMS"
      />

      <div className="px-6 py-4 bg-amber-500/5 border-b border-amber-500/10">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p className="font-mono text-[10px] text-amber-400/80 leading-relaxed">
            Platform risk assessments reflect documented extremist community presence and amplification behaviors. Risk levels do not characterize the platforms' overall user populations or intended purposes.
          </p>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platforms.map(platform => (
            <div
              key={platform.id}
              className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-5"
              data-testid={`platform-card-${platform.id}`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-['Orbitron'] text-sm font-bold text-slate-100 mb-1">{platform.name}</h3>
                  <p className="font-mono text-[9px] text-slate-600">{platform.userBase}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className={`font-mono text-[9px] font-bold border rounded px-1.5 py-0.5 ${STATUS_COLORS[platform.status]}`}>
                    {platform.status}
                  </span>
                  <RiskBadge level={platform.riskLevel} />
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">{platform.summary}</p>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="font-mono text-[9px] text-slate-600 mb-2">MIGRATION PATTERNS</p>
                  <ul className="space-y-1">
                    {platform.migrationPatterns.slice(0, 3).map((p, i) => (
                      <li key={i} className="font-mono text-[9px] text-slate-500 flex items-start gap-1">
                        <span className="text-emerald-700 mt-0.5 shrink-0">→</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[9px] text-slate-600 mb-2">AMPLIFICATION BEHAVIORS</p>
                  <ul className="space-y-1">
                    {platform.amplificationBehaviors.slice(0, 3).map((b, i) => (
                      <li key={i} className="font-mono text-[9px] text-slate-500 flex items-start gap-1">
                        <span className="text-amber-700 mt-0.5 shrink-0">!</span> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-white/[0.04] pt-3 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[9px] text-slate-600 mb-1">MODERATION LEVEL</p>
                  <span className={`font-mono text-[10px] font-bold ${MOD_COLORS[platform.moderation]}`}>
                    {platform.moderation}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[9px] text-slate-600 mb-1">ACTIVE ECOSYSTEMS</p>
                  <div className="flex flex-wrap gap-1 justify-end">
                    {platform.ecosystems.slice(0, 2).map(e => (
                      <span key={e} className="font-mono text-[8px] text-slate-600 bg-white/[0.02] border border-white/[0.04] px-1 py-0.5 rounded-sm">{e}</span>
                    ))}
                    {platform.ecosystems.length > 2 && (
                      <span className="font-mono text-[8px] text-slate-700">+{platform.ecosystems.length - 2}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
