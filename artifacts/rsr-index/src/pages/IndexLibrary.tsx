import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Filter } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { DossierCard } from '@/components/shared/DossierCard';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ideologies } from '@/data/ideologies';
import { groups } from '@/data/groups';
import { symbols } from '@/data/symbols';
import { internetCulture } from '@/data/internetCulture';
import type { Classification } from '@/data/types';

type Category = 'all' | 'ideology' | 'group' | 'symbol' | 'internet-culture';

const CLASSIFICATIONS: Classification[] = ['PHILOSOPHICAL', 'CULTURAL_FRINGE', 'WATCH', 'EXTREMIST', 'VIOLENT'];

const ALL_ENTRIES = [
  ...ideologies.map(e => ({ ...e, _type: 'ideology' as const })),
  ...groups.map(e => ({ ...e, _type: 'group' as const })),
  ...symbols.map(e => ({ ...e, _type: 'symbol' as const })),
  ...internetCulture.map(e => ({ ...e, _type: 'internet-culture' as const, verificationStatus: 'VERIFIED' as const })),
];

export function IndexLibrary() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('all');
  const [classification, setClassification] = useState<Classification | 'all'>('all');

  const filtered = useMemo(() => {
    return ALL_ENTRIES.filter(e => {
      const matchesCategory = category === 'all' || e._type === category;
      const matchesClass = classification === 'all' || e.classification === classification;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        ('tags' in e && e.tags.some((t: string) => t.includes(q)));
      return matchesCategory && matchesClass && matchesSearch;
    });
  }, [search, category, classification]);

  return (
    <Layout>
      <PageHeader
        icon={BookOpen}
        title="INDEX Library"
        subtitle="Searchable intelligence encyclopedia — ideologies, groups, symbols, internet culture"
        badge="RSR INDEX / LIBRARY"
      />

      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search entries..."
            className="flex-1 bg-[#0f1117] border border-white/[0.08] rounded-sm px-3 py-2 text-sm font-mono text-slate-200 placeholder:text-slate-600 outline-none focus:border-emerald-500/40"
            data-testid="input-library-search"
          />
          <div className="flex gap-2 flex-wrap">
            <div className="flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-slate-600" />
              {(['all', 'ideology', 'group', 'symbol', 'internet-culture'] as Category[]).map(c => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`font-mono text-[10px] px-2 py-1 rounded-sm tracking-wider transition-colors ${
                    category === c
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'text-slate-600 hover:text-slate-400 border border-white/[0.04]'
                  }`}
                  data-testid={`filter-category-${c}`}
                >
                  {c.toUpperCase().replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setClassification('all')}
            className={`font-mono text-[10px] px-2 py-1 rounded-sm tracking-wider transition-colors ${
              classification === 'all'
                ? 'bg-white/10 text-slate-200'
                : 'text-slate-600 hover:text-slate-400'
            }`}
          >
            ALL TIERS
          </button>
          {CLASSIFICATIONS.map(cls => (
            <button
              key={cls}
              onClick={() => setClassification(cls === classification ? 'all' : cls)}
              data-testid={`filter-classification-${cls.toLowerCase()}`}
            >
              <ClassificationBadge classification={cls} size="md" />
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="font-mono text-[10px] text-slate-600">
            {filtered.length} ENTRIES MATCHING CRITERIA
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filtered.map((e, i) => (
            <motion.div
              key={`${e._type}-${e.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.4) }}
            >
              <DossierCard
                id={e.id}
                title={e.title}
                summary={e.summary}
                classification={e.classification}
                verificationStatus={'verificationStatus' in e ? e.verificationStatus : undefined}
                confidenceScore={'confidenceScore' in e ? e.confidenceScore : undefined}
                sourceCount={'sourceCount' in e ? e.sourceCount : undefined}
                tags={'tags' in e ? e.tags : undefined}
                type={e._type}
                href={e._type === 'case-file' ? `/case-files/${e.id}` : `/entry/${e.id}`}
              />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-mono text-xs text-slate-600">NO ENTRIES MATCH CURRENT FILTERS</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
