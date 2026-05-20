import { useState, useMemo } from 'react';
import { Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { DossierCard } from '@/components/shared/DossierCard';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ideologies } from '@/data/ideologies';
import type { Classification } from '@/data/types';

const TIERS: Classification[] = ['PHILOSOPHICAL', 'CULTURAL_FRINGE', 'WATCH', 'EXTREMIST', 'VIOLENT'];

export function IdeologyArchive() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Classification | 'all'>('all');

  const filtered = useMemo(() =>
    ideologies.filter(e => {
      const matchClass = filter === 'all' || e.classification === filter;
      const q = search.toLowerCase();
      const matchSearch = !q || e.title.toLowerCase().includes(q) || e.tags.some(t => t.includes(q)) || e.summary.toLowerCase().includes(q);
      return matchClass && matchSearch;
    }),
    [search, filter]
  );

  return (
    <Layout>
      <PageHeader
        icon={Brain}
        title="Ideology Archive"
        subtitle={`${ideologies.length} documented ideological systems — philosophical to violent`}
        badge="RSR INDEX / IDEOLOGIES"
      />

      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search ideologies, tags..."
            className="flex-1 bg-[#0f1117] border border-white/[0.08] rounded-sm px-3 py-2 text-sm font-mono text-slate-200 placeholder:text-slate-600 outline-none focus:border-emerald-500/40"
            data-testid="input-ideology-search"
          />
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`font-mono text-[10px] px-2.5 py-1 rounded-sm border tracking-wider ${filter === 'all' ? 'bg-white/10 border-white/20 text-slate-200' : 'border-white/[0.04] text-slate-600 hover:text-slate-400'}`}
          >
            ALL
          </button>
          {TIERS.map(t => (
            <button key={t} onClick={() => setFilter(t === filter ? 'all' : t)} data-testid={`filter-${t.toLowerCase()}`}>
              <ClassificationBadge classification={t} size="md" />
            </button>
          ))}
        </div>

        <p className="font-mono text-[10px] text-slate-600 mb-4">{filtered.length} ENTRIES</p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filtered.map((ide, i) => (
            <motion.div key={ide.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.5) }}>
              <DossierCard
                id={ide.id}
                title={ide.title}
                summary={ide.summary}
                classification={ide.classification}
                verificationStatus={ide.verificationStatus}
                confidenceScore={ide.confidenceScore}
                sourceCount={ide.sourceCount}
                tags={ide.tags}
                type="ideology"
              />
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-16"><p className="font-mono text-xs text-slate-600">NO RESULTS</p></div>}
      </div>
    </Layout>
  );
}
