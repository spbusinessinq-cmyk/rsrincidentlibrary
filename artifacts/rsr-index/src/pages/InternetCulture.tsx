import { useState, useMemo } from 'react';
import { Monitor, Search } from 'lucide-react';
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
        badge="Internet Culture"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="relative max-w-sm mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search internet culture entries..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors bg-white"
            data-testid="input-culture-search"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-6 items-center">
          <span className="text-xs text-slate-500 font-medium">Radicalization risk:</span>
          {RISK_LEVELS.map(r => (
            <button
              key={r}
              onClick={() => setRiskFilter(r)}
              className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${riskFilter === r ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
              data-testid={`filter-risk-${r.toLowerCase()}`}
            >
              {r}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-400 font-mono mb-4">{filtered.length} entries</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.5) }}
              className="bg-white border border-slate-200 hover:border-slate-300 transition-colors rounded-xl p-4"
              data-testid={`culture-card-${entry.id}`}
            >
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <ClassificationBadge classification={entry.classification} />
                <RiskBadge level={entry.radicalizationRisk} />
                <span className="text-[10px] font-mono text-slate-400">{entry.category}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2">{entry.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">{entry.summary}</p>

              <div className="border-t border-slate-100 pt-3">
                <p className="text-[10px] text-slate-400 font-mono mb-2 uppercase tracking-wide">Active platforms</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {entry.platforms.map(p => (
                    <span key={p} className="font-mono text-[9px] text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">{p}</span>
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

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-slate-400">No results found.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
