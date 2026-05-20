import { useState, useMemo } from 'react';
import { Hash, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { symbols } from '@/data/symbols';
import type { Classification } from '@/data/types';

const CATEGORIES = ['ALL', 'NUMERIC_DOGWHISTLE', 'VISUAL_SYMBOL', 'CODED_SLOGAN', 'MEME_ICONOGRAPHY', 'HISTORICAL_MISUSE'] as const;

export function SymbolIndex() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('ALL');
  const [clsFilter, setClsFilter] = useState<Classification | 'all'>('all');

  const filtered = useMemo(() =>
    symbols.filter(s => {
      const matchCat = catFilter === 'ALL' || s.category === catFilter;
      const matchCls = clsFilter === 'all' || s.classification === clsFilter;
      const q = search.toLowerCase();
      const matchSearch = !q || s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q);
      return matchCat && matchCls && matchSearch;
    }),
    [search, catFilter, clsFilter]
  );

  return (
    <Layout>
      <PageHeader
        icon={Hash}
        title="Symbol Index"
        subtitle={`${symbols.length} documented symbols, codes, and dogwhistles`}
        badge="Symbols & Language"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="relative max-w-sm mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search symbols..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors bg-white"
            data-testid="input-symbol-search"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${catFilter === c ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
              data-testid={`filter-category-${c.toLowerCase()}`}
            >
              {c.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-400 font-mono mb-4">{filtered.length} symbols</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((sym, i) => (
            <motion.div
              key={sym.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.4) }}
              className="bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors"
              data-testid={`symbol-card-${sym.id}`}
            >
              <div className="flex items-start gap-2 mb-2">
                <ClassificationBadge classification={sym.classification} />
                <span className="text-[10px] font-mono text-slate-400 uppercase mt-0.5">{sym.category.replace(/_/g, ' ')}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2">{sym.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">{sym.summary}</p>
              <div className="border-t border-slate-100 pt-3 space-y-2">
                <div>
                  <p className="text-[10px] text-slate-400 font-mono mb-1 uppercase tracking-wide">Origin Context</p>
                  <p className="text-xs text-slate-600">{sym.originContext}</p>
                </div>
                <div>
                  <p className="text-[10px] text-amber-700 font-mono mb-1 uppercase tracking-wide">Extremist Misuse</p>
                  <p className="text-xs text-slate-600">{sym.extremistMisuse}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-100">
                <VerificationBadge status={sym.verificationStatus} />
                <ConfidenceScore score={sym.confidenceScore} />
                <span className="text-[10px] text-slate-400 font-mono">{sym.sourceCount} src</span>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-slate-400">No symbols found.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
