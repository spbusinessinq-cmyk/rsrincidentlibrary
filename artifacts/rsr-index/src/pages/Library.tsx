import { useState } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ideologies } from '@/data/ideologies';
import { incidents } from '@/data/incidents';
import { groups } from '@/data/groups';
import { symbols } from '@/data/symbols';
import { internetCulture } from '@/data/internetCulture';
import { caseFiles } from '@/data/caseFiles';
import { getTotalCounts } from '@/data/index';
import { Search, Filter, BookOpen } from 'lucide-react';

const counts = getTotalCounts();

type Section = 'all' | 'ideologies' | 'incidents' | 'groups' | 'symbols' | 'internet-culture' | 'case-files';

const SECTIONS: { id: Section; label: string; count: number; href: string; color: string }[] = [
  { id: 'all', label: 'All Entries', count: counts.total, href: '#', color: 'bg-slate-100 text-slate-700' },
  { id: 'ideologies', label: 'Ideologies', count: counts.ideologies, href: '/ideologies', color: 'bg-orange-50 text-orange-800 border-orange-200' },
  { id: 'incidents', label: 'Incidents', count: counts.incidents, href: '/incidents', color: 'bg-red-50 text-red-800 border-red-200' },
  { id: 'groups', label: 'Groups & Networks', count: counts.groups, href: '/dossiers', color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { id: 'symbols', label: 'Symbols', count: counts.symbols, href: '/symbols', color: 'bg-purple-50 text-purple-800 border-purple-200' },
  { id: 'internet-culture', label: 'Internet Culture', count: counts.internetCulture, href: '/internet-culture', color: 'bg-blue-50 text-blue-800 border-blue-200' },
  { id: 'case-files', label: 'Case Files', count: counts.caseFiles, href: '/case-files', color: 'bg-slate-50 text-slate-800 border-slate-200' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.3 } }),
};

export function Library() {
  const [search, setSearch] = useState('');
  const [activeSection, setActiveSection] = useState<Section>('all');

  const allEntries = [
    ...ideologies.map(e => ({ ...e, _type: 'ideology' as const, href: '/ideologies' })),
    ...groups.map(e => ({ ...e, _type: 'group' as const, href: '/dossiers' })),
    ...symbols.map(e => ({ ...e, _type: 'symbol' as const, href: '/symbols' })),
    ...internetCulture.map(e => ({ ...e, _type: 'internet-culture' as const, href: '/internet-culture' })),
    ...caseFiles.map(e => ({ ...e, _type: 'case-file' as const, href: `/case-files/${e.id}` })),
  ];

  const incidentEntries = incidents.map(e => ({ ...e, _type: 'incident' as const, href: '/incidents' }));

  type AnyEntry = typeof allEntries[0] | typeof incidentEntries[0];

  const allCombined: AnyEntry[] = [...allEntries, ...incidentEntries];

  const sectionFiltered = (() => {
    if (activeSection === 'all') return allCombined;
    if (activeSection === 'ideologies') return allCombined.filter(e => e._type === 'ideology');
    if (activeSection === 'incidents') return allCombined.filter(e => e._type === 'incident');
    if (activeSection === 'groups') return allCombined.filter(e => e._type === 'group');
    if (activeSection === 'symbols') return allCombined.filter(e => e._type === 'symbol');
    if (activeSection === 'internet-culture') return allCombined.filter(e => e._type === 'internet-culture');
    if (activeSection === 'case-files') return allCombined.filter(e => e._type === 'case-file');
    return allCombined;
  })();

  const searchFiltered = search.trim().length < 2
    ? sectionFiltered
    : sectionFiltered.filter(e => {
        const q = search.toLowerCase();
        const title = 'title' in e ? e.title : ('name' in e ? (e as unknown as { name: string }).name : '');
        const summary = 'summary' in e ? (e as unknown as { summary: string }).summary : '';
        return title.toLowerCase().includes(q) || summary.toLowerCase().includes(q);
      });

  const getTitle = (entry: AnyEntry): string => {
    if ('title' in entry) return entry.title as string;
    return '';
  };

  const getSummary = (entry: AnyEntry): string => {
    if ('summary' in entry) return (entry as unknown as { summary: string }).summary;
    return '';
  };

  const typeLabel: Record<string, string> = {
    ideology: 'Ideology',
    incident: 'Incident',
    group: 'Group',
    symbol: 'Symbol',
    'internet-culture': 'Internet Culture',
    'case-file': 'Case File',
  };

  return (
    <Layout>
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="section-label mb-2">Research Library</p>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Browse the Library</h1>
              <p className="text-slate-500 text-base max-w-xl leading-relaxed">
                {counts.total.toLocaleString()} documented entries across ideologies, incidents, groups, symbols, internet culture, and case files.
              </p>
            </div>
            <BookOpen className="w-10 h-10 text-slate-200 hidden sm:block" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Search */}
        <div className="relative mb-6 max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search all entries..."
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors bg-white"
            data-testid="library-search-input"
          />
        </div>

        {/* Section tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SECTIONS.map(({ id, label, count }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${
                activeSection === id
                  ? 'bg-slate-800 text-white border-slate-800'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
              data-testid={`library-section-${id}`}
            >
              {label} ({count})
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-900">{searchFiltered.length}</span> entries
            {search.trim().length >= 2 && <span> matching &ldquo;{search}&rdquo;</span>}
          </p>
          {search && (
            <button onClick={() => setSearch('')} className="text-xs text-green-800 hover:underline font-mono">
              Clear search
            </button>
          )}
        </div>

        {/* Entry grid */}
        {searchFiltered.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <Filter className="w-8 h-8 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No entries match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchFiltered.slice(0, 60).map((entry, i) => (
              <motion.div key={`${entry._type}-${i}`} custom={i % 12} initial="hidden" animate="visible" variants={fadeUp}>
                <Link href={entry.href}>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-green-300 hover:shadow-sm transition-all cursor-pointer h-full flex flex-col">
                    <div className="flex items-center justify-between mb-2.5">
                      <ClassificationBadge classification={entry.classification} size="sm" />
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                        {typeLabel[entry._type]}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 text-sm mb-1.5 leading-snug line-clamp-2">{getTitle(entry)}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 flex-1">{getSummary(entry)}</p>
                    {'sourceCount' in entry && (
                      <p className="text-[10px] font-mono text-slate-400 mt-2 pt-2 border-t border-slate-100">
                        {(entry as unknown as { sourceCount: number }).sourceCount} sources
                      </p>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {searchFiltered.length > 60 && (
          <p className="text-center text-sm text-slate-400 mt-6 font-mono">
            Showing first 60 of {searchFiltered.length} results. Use search to narrow results.
          </p>
        )}
      </div>
    </Layout>
  );
}
