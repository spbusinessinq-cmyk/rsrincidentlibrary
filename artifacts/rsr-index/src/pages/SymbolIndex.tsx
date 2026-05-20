import { useState, useMemo } from 'react';
import { Hash } from 'lucide-react';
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
        subtitle={`${symbols.length} documented symbols, codes, and dog whistles`}
        badge="RSR INDEX / SYMBOLS"
      />

      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search symbols..."
            className="flex-1 bg-[#0f1117] border border-white/[0.08] rounded-sm px-3 py-2 text-sm font-mono text-slate-200 placeholder:text-slate-600 outline-none focus:border-emerald-500/40"
            data-testid="input-symbol-search"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              className={`font-mono text-[9px] px-2 py-1 rounded-sm border tracking-wider transition-colors ${catFilter === c ? 'bg-white/10 border-white/20 text-slate-200' : 'border-white/[0.04] text-slate-600 hover:text-slate-400'}`}
              data-testid={`filter-category-${c.toLowerCase()}`}
            >
              {c.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <p className="font-mono text-[10px] text-slate-600 mb-4">{filtered.length} SYMBOLS</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((sym, i) => (
            <motion.div
              key={sym.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.4) }}
              className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-4"
              data-testid={`symbol-card-${sym.id}`}
            >
              <div className="flex items-start gap-2 mb-2">
                <ClassificationBadge classification={sym.classification} />
                <span className="font-mono text-[9px] text-slate-600 uppercase mt-0.5">{sym.category.replace(/_/g, ' ')}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-100 mb-2">{sym.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">{sym.summary}</p>
              <div className="border-t border-white/[0.04] pt-3 space-y-2">
                <div>
                  <p className="font-mono text-[9px] text-slate-600 mb-1">ORIGIN CONTEXT</p>
                  <p className="text-[11px] text-slate-500">{sym.originContext}</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] text-amber-700 mb-1">EXTREMIST MISUSE</p>
                  <p className="text-[11px] text-slate-500">{sym.extremistMisuse}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/[0.04]">
                <VerificationBadge status={sym.verificationStatus} />
                <ConfidenceScore score={sym.confidenceScore} />
                <span className="font-mono text-[10px] text-slate-600">{sym.sourceCount} SRC</span>
              </div>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-16"><p className="font-mono text-xs text-slate-600">NO RESULTS</p></div>}
      </div>
    </Layout>
  );
}
