import { Layout } from '@/components/shared/Layout';
import { sourceRegistry, RELIABILITY_LABELS } from '@/data/sourceRegistry';
import type { SourceType, ReliabilityTier } from '@/data/sourceRegistry';
import { ExternalLink, Database } from 'lucide-react';
import { useState } from 'react';

const SOURCE_TYPE_GROUPS: { label: string; types: SourceType[] }[] = [
  { label: 'Government', types: ['FBI', 'DOJ', 'DHS'] },
  { label: 'Research Databases', types: ['START GTD', 'Gun Violence Archive', 'The Violence Project'] },
  { label: 'Watchdog Organizations', types: ['ADL', 'SPLC'] },
  { label: 'Legal Records', types: ['Court Record'] },
  { label: 'Academic & Press', types: ['Academic Research', 'Local Reporting', 'Investigative Journalism', 'Public Statement', 'Archive'] },
];

const TIER_COLORS: Record<ReliabilityTier, string> = {
  TIER_1: 'bg-green-50 border-green-200 text-green-800',
  TIER_2: 'bg-amber-50 border-amber-200 text-amber-800',
  TIER_3: 'bg-slate-50 border-slate-200 text-slate-700',
};

const TIER_LABELS: Record<ReliabilityTier, string> = {
  TIER_1: 'Tier 1 — Highest',
  TIER_2: 'Tier 2 — Established',
  TIER_3: 'Tier 3 — Supporting',
};

export function DataSources() {
  const [filterType, setFilterType] = useState<SourceType | 'ALL'>('ALL');

  const filtered = filterType === 'ALL'
    ? sourceRegistry
    : sourceRegistry.filter(s => s.sourceType === filterType);

  return (
    <Layout>
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-2">Research Infrastructure</p>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Data Sources</h1>
          <p className="text-slate-500 text-base leading-relaxed max-w-2xl">
            RSR INDEX draws on government records, academic databases, investigative journalism, and established
            watchdog organization data. Every source type carries documented reliability notes and methodological limitations.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Reliability tiers */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Reliability Tiers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(['TIER_1', 'TIER_2', 'TIER_3'] as ReliabilityTier[]).map(tier => (
              <div key={tier} className={`border rounded-xl p-4 ${TIER_COLORS[tier]}`}>
                <p className="font-semibold text-sm mb-1">{TIER_LABELS[tier]}</p>
                <p className="text-xs leading-relaxed opacity-80">{RELIABILITY_LABELS[tier]}</p>
                <p className="text-xs font-mono mt-2 opacity-60">
                  {sourceRegistry.filter(s => s.reliability === tier).length} sources
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-8">
          <div className="flex items-start gap-3">
            <Database className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>RSR INDEX does not treat any single database as complete.</strong> Entries are cross-referenced
              across multiple source types where possible. Confidence scores reflect source depth and corroboration.
              Government records are treated as Tier 1 for factual claims but may undercount incidents due to definitional variations.
            </p>
          </div>
        </div>

        {/* Source type filter */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${filterType === 'ALL' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
            onClick={() => setFilterType('ALL')}
          >
            All Sources ({sourceRegistry.length})
          </button>
          {SOURCE_TYPE_GROUPS.map(group => (
            group.types.map(type => {
              const count = sourceRegistry.filter(s => s.sourceType === type).length;
              if (count === 0) return null;
              return (
                <button
                  key={type}
                  className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${filterType === type ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
                  onClick={() => setFilterType(type === filterType ? 'ALL' : type)}
                >
                  {type} ({count})
                </button>
              );
            })
          ))}
        </div>

        {/* Source cards */}
        <div className="space-y-4">
          {filtered.map(source => (
            <div key={source.id} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className={`text-[10px] font-semibold font-mono px-2 py-0.5 rounded border ${TIER_COLORS[source.reliability]}`}>
                      {TIER_LABELS[source.reliability]}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                      {source.sourceType}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm leading-snug">{source.title}</h3>
                  <p className="text-xs text-slate-500">{source.publisher}</p>
                </div>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 flex items-center gap-1 text-xs text-green-800 hover:text-green-900 border border-green-200 rounded-lg px-2.5 py-1.5 bg-green-50 hover:bg-green-100 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Visit
                </a>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">{source.notes}</p>

              <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
                <span>Published: {source.datePublished}</span>
                <span>Accessed: {source.dateAccessed}</span>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                <span className="text-[10px] text-slate-400 font-mono mr-1">Used for:</span>
                {source.usedFor.map(use => (
                  <span key={use} className="text-[10px] font-mono bg-slate-100 text-slate-500 border border-slate-200 px-1.5 py-0.5 rounded">
                    {use}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Source group descriptions */}
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 mb-5">Source Type Descriptions</h2>
          <div className="space-y-4">
            {SOURCE_TYPE_GROUPS.map(group => (
              <div key={group.label} className="bg-white border border-slate-200 rounded-xl p-5">
                <h3 className="font-semibold text-slate-900 mb-2">{group.label}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.types.map(type => (
                    <span key={type} className="text-xs font-mono bg-slate-100 text-slate-600 border border-slate-200 px-2 py-1 rounded">
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
