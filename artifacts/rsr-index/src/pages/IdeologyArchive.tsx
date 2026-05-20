import { useState, useMemo } from 'react';
import { Brain, Search } from 'lucide-react';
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
        badge="Ideologies"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search ideologies, tags..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors bg-white"
              data-testid="input-ideology-search"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${filter === 'all' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
          >
            All ({ideologies.length})
          </button>
          {TIERS.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t === filter ? 'all' : t)}
              className="cursor-pointer"
              data-testid={`filter-${t.toLowerCase()}`}
            >
              <ClassificationBadge classification={t} size="md" />
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-400 font-mono mb-4">{filtered.length} entries</p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((ide, i) => (
            <motion.div
              key={ide.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.5) }}
            >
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

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-slate-400">No results found. Try a different search term.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
