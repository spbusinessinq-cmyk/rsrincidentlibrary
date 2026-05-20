import { useState, useMemo } from 'react';
import { Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { DossierCard } from '@/components/shared/DossierCard';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { groups } from '@/data/groups';
import type { Classification } from '@/data/types';

const STATUS_OPTS = ['ALL', 'ACTIVE', 'DEFUNCT', 'FRAGMENTED', 'MONITORED'] as const;
const TIERS: Classification[] = ['PHILOSOPHICAL', 'CULTURAL_FRINGE', 'WATCH', 'EXTREMIST', 'VIOLENT'];

export function GroupDossiers() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string>('ALL');
  const [filter, setFilter] = useState<Classification | 'all'>('all');

  const filtered = useMemo(() =>
    groups.filter(g => {
      const matchStatus = status === 'ALL' || g.status === status;
      const matchClass = filter === 'all' || g.classification === filter;
      const q = search.toLowerCase();
      const matchSearch = !q || g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q) || g.tags.some(t => t.includes(q));
      return matchStatus && matchClass && matchSearch;
    }),
    [search, status, filter]
  );

  const statusColor = (s: string) => ({
    ACTIVE: 'text-red-400',
    MONITORED: 'text-amber-400',
    FRAGMENTED: 'text-orange-400',
    DEFUNCT: 'text-slate-500',
  }[s] || 'text-slate-500');

  return (
    <Layout>
      <PageHeader
        icon={Users}
        title="Group Dossiers"
        subtitle={`${groups.length} documented organizations and communities`}
        badge="RSR INDEX / GROUPS"
      />

      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search groups..."
            className="flex-1 bg-[#0f1117] border border-white/[0.08] rounded-sm px-3 py-2 text-sm font-mono text-slate-200 placeholder:text-slate-600 outline-none focus:border-emerald-500/40"
            data-testid="input-group-search"
          />
          <div className="flex gap-1 flex-wrap">
            {STATUS_OPTS.map(s => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`font-mono text-[10px] px-2 py-1 rounded-sm border tracking-wider transition-colors ${status === s ? 'bg-white/10 border-white/20 text-slate-200' : 'border-white/[0.04] text-slate-600 hover:text-slate-400'}`}
                data-testid={`filter-status-${s.toLowerCase()}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setFilter('all')} className={`font-mono text-[10px] px-2.5 py-1 rounded-sm border tracking-wider ${filter === 'all' ? 'bg-white/10 border-white/20 text-slate-200' : 'border-white/[0.04] text-slate-600 hover:text-slate-400'}`}>
            ALL TIERS
          </button>
          {TIERS.map(t => (
            <button key={t} onClick={() => setFilter(t === filter ? 'all' : t)}>
              <ClassificationBadge classification={t} size="md" />
            </button>
          ))}
        </div>

        <p className="font-mono text-[10px] text-slate-600 mb-4">{filtered.length} GROUPS</p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filtered.map((grp, i) => (
            <motion.div key={grp.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.4) }}>
              <DossierCard
                id={grp.id}
                title={grp.title}
                summary={grp.summary}
                classification={grp.classification}
                verificationStatus={grp.verificationStatus}
                confidenceScore={grp.confidenceScore}
                sourceCount={grp.sourceCount}
                tags={grp.tags}
                type="group"
                extra={
                  <div className="mt-2 flex items-center gap-3">
                    <span className={`font-mono text-[10px] font-semibold ${statusColor(grp.status)}`}>{grp.status}</span>
                    <span className="font-mono text-[10px] text-slate-600">{grp.foundedEra}</span>
                    <span className="font-mono text-[10px] text-slate-600">{grp.category}</span>
                  </div>
                }
              />
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-16"><p className="font-mono text-xs text-slate-600">NO RESULTS</p></div>}
      </div>
    </Layout>
  );
}
