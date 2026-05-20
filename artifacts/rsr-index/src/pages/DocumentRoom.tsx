import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { FolderOpen, Search, ExternalLink, Shield } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { sources } from '@/data/sources';
import type { SourceLabel } from '@/data/types';

const LABEL_COLORS: Record<SourceLabel, string> = {
  DOJ: 'text-blue-800 bg-blue-50 border-blue-200',
  FBI: 'text-blue-700 bg-blue-50 border-blue-200',
  DHS: 'text-green-800 bg-green-50 border-green-200',
  COURT_RECORDS: 'text-purple-800 bg-purple-50 border-purple-200',
  ACADEMIC: 'text-amber-800 bg-amber-50 border-amber-200',
  LOCAL_REPORTING: 'text-slate-700 bg-slate-100 border-slate-200',
  INVESTIGATIVE: 'text-orange-800 bg-orange-50 border-orange-200',
  PUBLIC_STATEMENT: 'text-sky-800 bg-sky-50 border-sky-200',
  ARCHIVE: 'text-slate-600 bg-slate-100 border-slate-200',
  WATCHDOG: 'text-red-800 bg-red-50 border-red-200',
};

const FILTER_GROUPS: { label: string; value: SourceLabel | 'ALL' }[] = [
  { label: 'All Documents', value: 'ALL' },
  { label: 'Court Records', value: 'COURT_RECORDS' },
  { label: 'FBI', value: 'FBI' },
  { label: 'DOJ', value: 'DOJ' },
  { label: 'DHS', value: 'DHS' },
  { label: 'Academic', value: 'ACADEMIC' },
  { label: 'Investigative', value: 'INVESTIGATIVE' },
  { label: 'Watchdog', value: 'WATCHDOG' },
  { label: 'Public Statements', value: 'PUBLIC_STATEMENT' },
  { label: 'Archive', value: 'ARCHIVE' },
  { label: 'Local Reporting', value: 'LOCAL_REPORTING' },
];

export function DocumentRoom() {
  const [activeFilter, setActiveFilter] = useState<SourceLabel | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() =>
    sources.filter(s => {
      const matchFilter = activeFilter === 'ALL' || s.label === activeFilter;
      const q = search.toLowerCase();
      const matchSearch = !q || s.title.toLowerCase().includes(q) || s.organization.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    }),
    [activeFilter, search]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { ALL: sources.length };
    sources.forEach(s => { c[s.label] = (c[s.label] ?? 0) + 1; });
    return c;
  }, []);

  return (
    <Layout>
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-green-50 border border-green-200 flex items-center justify-center">
              <FolderOpen className="w-4 h-4 text-green-700" />
            </div>
            <p className="section-label">Public Source Archive</p>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Document Room</h1>
          <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
            Public archive of court records, government reports, academic research, investigative journalism,
            and civil society monitoring sources cited in RSR INDEX entries.
          </p>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-slate-100">
            {[
              { label: 'Total Documents', count: sources.length },
              { label: 'Court Records', count: counts['COURT_RECORDS'] ?? 0 },
              { label: 'Government Sources', count: (counts['FBI'] ?? 0) + (counts['DOJ'] ?? 0) + (counts['DHS'] ?? 0) },
              { label: 'Academic', count: counts['ACADEMIC'] ?? 0 },
              { label: 'Investigative', count: counts['INVESTIGATIVE'] ?? 0 },
            ].map(s => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-slate-900">{s.count}</p>
                <p className="text-xs text-slate-400 font-mono">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Policy line */}
        <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
          <Shield className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
          <p className="text-sm text-slate-500 leading-relaxed">
            RSR INDEX documents public-source information for research, prevention, and accountability.
            It does not publish private addresses, doxxing material, tactical instructions, or propaganda for recruitment.
            All documents in this room are publicly available government, judicial, academic, or journalism records.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-sm mb-5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors bg-white"
            data-testid="input-document-search"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {FILTER_GROUPS.map(fg => (
            <button
              key={fg.value}
              onClick={() => setActiveFilter(fg.value)}
              className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${
                activeFilter === fg.value
                  ? fg.value === 'ALL'
                    ? 'bg-slate-800 text-white border-slate-800 font-semibold'
                    : `${LABEL_COLORS[fg.value as SourceLabel]} font-semibold`
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
              data-testid={`filter-doc-${fg.value.toLowerCase()}`}
            >
              {fg.label} ({counts[fg.value] ?? 0})
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-400 font-mono mb-5">{filtered.length} documents</p>

        {/* Document list */}
        <div className="space-y-3">
          {filtered.map((src, i) => (
            <motion.div
              key={src.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.25) }}
            >
              <Link href={`/sources/${src.id}`}>
                <div
                  className="bg-white border border-slate-200 rounded-xl p-5 hover:border-green-300 hover:shadow-sm transition-all cursor-pointer group"
                  data-testid={`doc-card-${src.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <span className={`text-[9px] font-bold font-mono border rounded-full px-2 py-0.5 ${LABEL_COLORS[src.label]}`}>
                        {src.label.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 group-hover:text-green-800 transition-colors leading-snug mb-1">
                        {src.title}
                      </h3>
                      <p className="text-sm text-slate-400 font-mono mb-2">{src.organization} &middot; {src.year}</p>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">{src.summary}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <VerificationBadge status={src.verificationStatus} />
                      <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-green-600 transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl">
            <FolderOpen className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No documents match current filters</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
