import { useState, useMemo } from 'react';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { timelineEvents } from '@/data/timeline';

const CATEGORIES = ['ALL', 'INCIDENT', 'IDEOLOGICAL_MILESTONE', 'PLATFORM_MIGRATION', 'INTERNET_CULTURE', 'INSTITUTIONAL'] as const;

const CAT_COLORS: Record<string, string> = {
  INCIDENT: 'text-red-700 bg-red-50 border-red-200',
  IDEOLOGICAL_MILESTONE: 'text-orange-700 bg-orange-50 border-orange-200',
  PLATFORM_MIGRATION: 'text-blue-700 bg-blue-50 border-blue-200',
  INTERNET_CULTURE: 'text-purple-700 bg-purple-50 border-purple-200',
  INSTITUTIONAL: 'text-green-700 bg-green-50 border-green-200',
};

const DOT_COLORS: Record<string, string> = {
  INCIDENT: '#ef4444',
  IDEOLOGICAL_MILESTONE: '#f97316',
  PLATFORM_MIGRATION: '#3b82f6',
  INTERNET_CULTURE: '#a855f7',
  INSTITUTIONAL: '#22c55e',
};

export function Timeline() {
  const [catFilter, setCatFilter] = useState<string>('ALL');
  const [yearRange, setYearRange] = useState<[number, number]>([1990, 2024]);

  const sorted = useMemo(() => {
    return [...timelineEvents]
      .filter(e => {
        const matchCat = catFilter === 'ALL' || e.category === catFilter;
        const matchYear = e.year >= yearRange[0] && e.year <= yearRange[1];
        return matchCat && matchYear;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [catFilter, yearRange]);

  const groupedByYear = useMemo(() => {
    const groups: Record<number, typeof sorted> = {};
    sorted.forEach(e => {
      if (!groups[e.year]) groups[e.year] = [];
      groups[e.year].push(e);
    });
    return Object.entries(groups)
      .map(([year, events]) => ({ year: Number(year), events }))
      .sort((a, b) => b.year - a.year);
  }, [sorted]);

  return (
    <Layout>
      <PageHeader
        icon={Clock}
        title="Intelligence Timeline"
        subtitle={`${timelineEvents.length} documented milestones — incidents, ideological developments, platform events`}
        badge="Timeline"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 items-center mb-6">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${
                catFilter === c
                  ? c === 'ALL'
                    ? 'bg-slate-800 text-white border-slate-800'
                    : `${CAT_COLORS[c] ?? ''} font-semibold`
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
              data-testid={`filter-timeline-${c.toLowerCase()}`}
            >
              {c.replace(/_/g, ' ')}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-slate-500">From</span>
            <select
              value={yearRange[0]}
              onChange={e => setYearRange([Number(e.target.value), yearRange[1]])}
              className="border border-slate-200 text-xs text-slate-700 rounded-lg px-2 py-1.5 outline-none bg-white focus:border-green-700"
            >
              {[1990, 1995, 2000, 2005, 2010, 2015, 2018, 2020].map(y => <option key={y} value={y}>{y}</option>)}
            </select>
            <span className="text-xs text-slate-500">to</span>
            <select
              value={yearRange[1]}
              onChange={e => setYearRange([yearRange[0], Number(e.target.value)])}
              className="border border-slate-200 text-xs text-slate-700 rounded-lg px-2 py-1.5 outline-none bg-white focus:border-green-700"
            >
              {[2010, 2015, 2018, 2020, 2021, 2022, 2023, 2024].map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>

        <p className="text-xs text-slate-400 font-mono mb-6">{sorted.length} events</p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[9px] top-0 bottom-0 w-px bg-slate-200" />

          {groupedByYear.map(({ year, events }) => (
            <div key={year} className="mb-8">
              <div className="flex items-center gap-3 mb-4 sticky top-14 bg-[hsl(40,25%,97%)]/95 backdrop-blur-sm py-1 z-10">
                <div className="w-4 h-4 rounded-full bg-white border-2 border-green-700 shrink-0" />
                <span className="text-base font-bold text-green-800">{year}</span>
              </div>

              <div className="ml-8 space-y-3">
                {events.map((event, i) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="relative bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors"
                    data-testid={`timeline-event-${event.id}`}
                  >
                    <div
                      className="absolute -left-[21px] top-5 w-2.5 h-2.5 rounded-full border-2 border-white shrink-0"
                      style={{ background: DOT_COLORS[event.category] ?? '#64748b' }}
                    />

                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <ClassificationBadge classification={event.classification} />
                      <span className={`font-mono text-[9px] border rounded-full px-2 py-0.5 ${CAT_COLORS[event.category] ?? 'text-slate-500 bg-slate-50 border-slate-200'}`}>
                        {event.category.replace(/_/g, ' ')}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{event.date}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-1">{event.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{event.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {sorted.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-slate-400">No events match current filters.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
