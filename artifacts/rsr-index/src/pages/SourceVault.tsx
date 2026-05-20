import { useState, useMemo } from 'react';
import { Archive } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { sources } from '@/data/sources';
import type { SourceLabel, VerificationStatus } from '@/data/types';

const LABEL_COLORS: Record<SourceLabel, string> = {
  DOJ: 'text-blue-400 bg-blue-900/20 border-blue-800',
  FBI: 'text-blue-300 bg-blue-900/30 border-blue-700',
  DHS: 'text-emerald-400 bg-emerald-900/20 border-emerald-800',
  COURT_RECORDS: 'text-purple-400 bg-purple-900/20 border-purple-800',
  ACADEMIC: 'text-amber-400 bg-amber-900/20 border-amber-800',
  LOCAL_REPORTING: 'text-slate-300 bg-slate-800/30 border-slate-700',
  INVESTIGATIVE: 'text-orange-400 bg-orange-900/20 border-orange-800',
  PUBLIC_STATEMENT: 'text-sky-400 bg-sky-900/20 border-sky-800',
  ARCHIVE: 'text-slate-400 bg-slate-800/20 border-slate-700',
  WATCHDOG: 'text-red-400 bg-red-900/20 border-red-800',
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
        badge="RSR INDEX / SOURCES"
      />

      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search sources..."
            className="flex-1 bg-[#0f1117] border border-white/[0.08] rounded-sm px-3 py-2 text-sm font-mono text-slate-200 placeholder:text-slate-600 outline-none focus:border-emerald-500/40"
            data-testid="input-source-search"
          />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as VerificationStatus | 'ALL')}
            className="bg-[#0f1117] border border-white/[0.08] text-xs font-mono text-slate-400 rounded-sm px-2 py-2 outline-none"
            data-testid="select-source-status"
          >
            <option value="ALL">ALL STATUSES</option>
            {ALL_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          <button
            onClick={() => setLabelFilter('ALL')}
            className={`font-mono text-[9px] px-2 py-1 rounded-sm border tracking-wider ${labelFilter === 'ALL' ? 'bg-white/10 border-white/20 text-slate-200' : 'border-white/[0.04] text-slate-600 hover:text-slate-400'}`}
          >
            ALL
          </button>
          {ALL_LABELS.map(label => (
            <button
              key={label}
              onClick={() => setLabelFilter(label === labelFilter ? 'ALL' : label)}
              className={`font-mono text-[9px] px-2 py-1 rounded-sm border tracking-wider ${labelFilter === label ? LABEL_COLORS[label] : 'border-white/[0.04] text-slate-600 hover:text-slate-400'}`}
              data-testid={`filter-label-${label.toLowerCase()}`}
            >
              {label.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <p className="font-mono text-[10px] text-slate-600 mb-4">{filtered.length} SOURCES</p>

        <div className="space-y-2">
          {filtered.map(src => (
            <div
              key={src.id}
              className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-4 flex flex-col sm:flex-row gap-4"
              data-testid={`source-row-${src.id}`}
            >
              <div className="flex items-center gap-3 sm:w-32 sm:flex-col sm:items-start">
                <span className={`font-mono text-[9px] font-bold border rounded px-1.5 py-0.5 ${LABEL_COLORS[src.label]}`}>
                  {src.label.replace(/_/g, ' ')}
                </span>
                <span className="font-mono text-[9px] text-slate-600">{src.year}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-slate-200 mb-0.5">{src.title}</h3>
                <p className="font-mono text-[10px] text-slate-500 mb-2">{src.organization}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{src.summary}</p>
              </div>
              <div className="sm:w-28 shrink-0">
                <VerificationBadge status={src.verificationStatus} />
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-mono text-xs text-slate-600">NO SOURCES MATCH CRITERIA</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
