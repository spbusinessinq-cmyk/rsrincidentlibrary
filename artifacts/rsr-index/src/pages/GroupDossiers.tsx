import { useState, useMemo } from 'react';
import { Users, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { DossierCard } from '@/components/shared/DossierCard';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { groups } from '@/data/groups';
import type { Classification } from '@/data/types';

const STATUS_OPTS = ['ALL', 'ACTIVE', 'DEFUNCT', 'FRAGMENTED', 'MONITORED'] as const;
const TIERS: Classification[] = ['PHILOSOPHICAL', 'CULTURAL_FRINGE', 'WATCH', 'EXTREMIST', 'VIOLENT'];

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'bg-red-50 text-red-800 border-red-200',
  MONITORED: 'bg-amber-50 text-amber-800 border-amber-200',
  FRAGMENTED: 'bg-orange-50 text-orange-700 border-orange-200',
  DEFUNCT: 'bg-slate-100 text-slate-500 border-slate-200',
};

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

  return (
    <Layout>
      <PageHeader
        icon={Users}
        title="Group Dossiers"
        subtitle={`${groups.length} documented organizations, networks, and communities`}
        badge="Groups & Networks"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search groups..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors bg-white"
              data-testid="input-group-search"
            />
          </div>
          <div className="flex gap-1 flex-wrap">
            {STATUS_OPTS.map(s => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`text-xs font-mono px-2.5 py-1.5 rounded-full border transition-colors ${
                  status === s
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
                data-testid={`filter-status-${s.toLowerCase()}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${filter === 'all' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
          >
            All Tiers
          </button>
          {TIERS.map(t => (
            <button key={t} onClick={() => setFilter(t === filter ? 'all' : t)} className="cursor-pointer">
              <ClassificationBadge classification={t} size="md" />
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-400 font-mono mb-4">{filtered.length} groups</p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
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
                href={`/dossiers/${grp.id}`}
                extra={
                  <div className="mt-2 flex items-center gap-2 flex-wrap">
                    <span className={`text-[10px] font-semibold font-mono px-2 py-0.5 rounded-full border ${STATUS_COLORS[grp.status] ?? 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                      {grp.status}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{grp.foundedEra}</span>
                    <span className="text-[10px] text-slate-400">{grp.category}</span>
                  </div>
                }
              />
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
