import { useState, useMemo } from 'react';
import { Monitor } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { RiskBadge } from '@/components/shared/RiskBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { SourceCountBadge } from '@/components/shared/SourceCountBadge';
import { internetCulture } from '@/data/internetCulture';
import type { Classification } from '@/data/types';

const RISK_LEVELS = ['ALL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const;

export function InternetCulture() {
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<string>('ALL');
  const [clsFilter, setClsFilter] = useState<Classification | 'all'>('all');

  const filtered = useMemo(() =>
    internetCulture.filter(e => {
      const matchRisk = riskFilter === 'ALL' || e.radicalizationRisk === riskFilter;
      const matchCls = clsFilter === 'all' || e.classification === clsFilter;
      const q = search.toLowerCase();
      const matchSearch = !q || e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q);
      return matchRisk && matchCls && matchSearch;
    }),
    [search, riskFilter, clsFilter]
  );

  return (
    <Layout>
      <PageHeader
        icon={Monitor}
        title="Internet Culture Analysis"
        subtitle={`${internetCulture.length} documented subcultures, platform dynamics, and radicalization mechanisms`}
        badge="RSR INDEX / INTERNET CULTURE"
      />

      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search internet culture entries..."
            className="flex-1 bg-[#0f1117] border border-white/[0.08] rounded-sm px-3 py-2 text-sm font-mono text-slate-200 placeholder:text-slate-600 outline-none focus:border-emerald-500/40"
            data-testid="input-culture-search"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="font-mono text-[9px] text-slate-600 self-center">RADICALIZATION RISK:</span>
          {RISK_LEVELS.map(r => (
            <button
              key={r}
              onClick={() => setRiskFilter(r)}
              className={`font-mono text-[10px] px-2 py-1 rounded-sm border tracking-wider transition-colors ${riskFilter === r ? 'bg-white/10 border-white/20 text-slate-200' : 'border-white/[0.04] text-slate-600 hover:text-slate-400'}`}
              data-testid={`filter-risk-${r.toLowerCase()}`}
            >
              {r}
            </button>
          ))}
        </div>

        <p className="font-mono text-[10px] text-slate-600 mb-4">{filtered.length} ENTRIES</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.5) }}
              className="bg-[#0f1117] border border-white/[0.06] hover:border-emerald-500/20 transition-colors rounded-sm p-4"
              data-testid={`culture-card-${entry.id}`}
            >
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <ClassificationBadge classification={entry.classification} />
                <RiskBadge level={entry.radicalizationRisk} />
                <span className="font-mono text-[9px] text-slate-600">{entry.category}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-100 mb-2">{entry.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">{entry.summary}</p>

              <div className="border-t border-white/[0.04] pt-3">
                <p className="font-mono text-[9px] text-slate-600 mb-2">ACTIVE PLATFORMS</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {entry.platforms.map(p => (
                    <span key={p} className="font-mono text-[9px] text-slate-500 bg-white/[0.03] border border-white/[0.05] px-1.5 py-0.5 rounded-sm">{p}</span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <ConfidenceScore score={entry.confidenceScore} />
                  <SourceCountBadge count={entry.sourceCount} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-16"><p className="font-mono text-xs text-slate-600">NO RESULTS</p></div>}
      </div>
    </Layout>
  );
}
