import { useState, useMemo } from 'react';
import { Archive, Search, ExternalLink } from 'lucide-react';
import { Link } from 'wouter';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { sources } from '@/data/sources';
import type { SourceLabel, VerificationStatus } from '@/data/types';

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

const ALL_LABELS: SourceLabel[] = ['DOJ', 'FBI', 'DHS', 'COURT_RECORDS', 'ACADEMIC', 'LOCAL_REPORTING', 'INVESTIGATIVE', 'PUBLIC_STATEMENT', 'ARCHIVE', 'WATCHDOG'];
const ALL_STATUSES: VerificationStatus[] = ['VERIFIED', 'PARTIALLY_VERIFIED', 'DISPUTED', 'ARCHIVAL', 'UNDER_REVIEW'];

export function SourceVault() {
  const [search, setSearch] = useState('');
  const [labelFilter, setLabelFilter] = useState<SourceLabel | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<VerificationStatus | 'ALL'>('ALL');

  const filtered = useMemo(() =>
    sources.filter(s => {
      const matchLabel = labelFilter === 'ALL' || s.label === labelFilter;
      const matchStatus = statusFilter === 'ALL' || s.verificationStatus === statusFilter;
      const q = search.toLowerCase();
      const matchSearch = !q || s.title.toLowerCase().includes(q) || s.organization.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q);
      return matchLabel && matchStatus && matchSearch;
    }),
    [search, labelFilter, statusFilter]
  );

  return (
    <Layout>
      <PageHeader
        icon={Archive}
        title="Source Vault"
        subtitle={`${sources.length} curated sources — government documents, academic research, investigative journalism`}
        badge="Sources"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search sources..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors bg-white"
              data-testid="input-source-search"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as VerificationStatus | 'ALL')}
            className="border border-slate-200 text-sm text-slate-700 rounded-lg px-3 py-2 outline-none bg-white focus:border-green-700 focus:ring-1 focus:ring-green-700/20 transition-colors"
            data-testid="select-source-status"
          >
            <option value="ALL">All statuses</option>
            {ALL_STATUSES.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          <button
            onClick={() => setLabelFilter('ALL')}
            className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${labelFilter === 'ALL' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
          >
            All
          </button>
          {ALL_LABELS.map(label => (
            <button
              key={label}
              onClick={() => setLabelFilter(label === labelFilter ? 'ALL' : label)}
              className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${
                labelFilter === label
                  ? `${LABEL_COLORS[label]} font-semibold`
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
              data-testid={`filter-label-${label.toLowerCase()}`}
            >
              {label.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-400 font-mono mb-4">{filtered.length} sources</p>

        <div className="space-y-3">
          {filtered.map(src => (
            <Link key={src.id} href={`/sources/${src.id}`}>
              <div
                className="group bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row gap-4 hover:border-green-300 hover:shadow-sm transition-all cursor-pointer"
                data-testid={`source-row-${src.id}`}
              >
                <div className="flex items-center gap-3 sm:w-36 sm:flex-col sm:items-start">
                  <span className={`font-mono text-[9px] font-bold border rounded-full px-2 py-0.5 ${LABEL_COLORS[src.label]}`}>
                    {src.label.replace(/_/g, ' ')}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{src.year}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 group-hover:text-green-800 transition-colors mb-0.5">{src.title}</h3>
                  <p className="text-xs text-slate-500 font-mono mb-2">{src.organization}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{src.summary}</p>
                </div>
                <div className="sm:w-28 shrink-0 flex flex-col items-end gap-2">
                  <VerificationBadge status={src.verificationStatus} />
                  <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-green-600 transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-slate-400">No sources match criteria.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
