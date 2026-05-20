import { useState, useMemo } from 'react';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { timelineEvents } from '@/data/timeline';

const CATEGORIES = ['ALL', 'INCIDENT', 'IDEOLOGICAL_MILESTONE', 'PLATFORM_MIGRATION', 'INTERNET_CULTURE', 'INSTITUTIONAL'] as const;

const CAT_COLORS: Record<string, string> = {
  INCIDENT: 'text-red-400 border-red-800',
  IDEOLOGICAL_MILESTONE: 'text-orange-400 border-orange-800',
  PLATFORM_MIGRATION: 'text-blue-400 border-blue-800',
  INTERNET_CULTURE: 'text-purple-400 border-purple-800',
  INSTITUTIONAL: 'text-emerald-400 border-emerald-800',
};

const DOT_COLORS: Record<string, string> = {
  INCIDENT: 'bg-red-500',
  IDEOLOGICAL_MILESTONE: 'bg-orange-500',
  PLATFORM_MIGRATION: 'bg-blue-500',
  INTERNET_CULTURE: 'bg-purple-500',
  INSTITUTIONAL: 'bg-emerald-500',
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
        badge="RSR INDEX / TIMELINE"
      />

      <div className="px-6 py-4 border-b border-white/[0.06] flex flex-wrap gap-2">
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => setCatFilter(c)}
            className={`font-mono text-[9px] px-2 py-1 rounded-sm border tracking-wider transition-colors ${
              catFilter === c
                ? c === 'ALL'
                  ? 'bg-white/10 border-white/20 text-slate-200'
                  : `bg-white/5 border-white/10 ${CAT_COLORS[c]?.split(' ')[0] || 'text-slate-300'}`
                : 'border-white/[0.04] text-slate-600 hover:text-slate-400'
            }`}
            data-testid={`filter-timeline-${c.toLowerCase()}`}
          >
            {c.replace(/_/g, ' ')}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <span className="font-mono text-[9px] text-slate-600">FROM</span>
          <select
            value={yearRange[0]}
            onChange={e => setYearRange([Number(e.target.value), yearRange[1]])}
            className="bg-[#0f1117] border border-white/[0.08] text-[10px] font-mono text-slate-400 rounded-sm px-1.5 py-1 outline-none"
          >
            {[1990, 1995, 2000, 2005, 2010, 2015, 2018, 2020].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
          <span className="font-mono text-[9px] text-slate-600">TO</span>
          <select
            value={yearRange[1]}
            onChange={e => setYearRange([yearRange[0], Number(e.target.value)])}
            className="bg-[#0f1117] border border-white/[0.08] text-[10px] font-mono text-slate-400 rounded-sm px-1.5 py-1 outline-none"
          >
            {[2010, 2015, 2018, 2020, 2021, 2022, 2023, 2024].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      <div className="px-6 py-6">
        <p className="font-mono text-[10px] text-slate-600 mb-6">{sorted.length} EVENTS</p>

        <div className="relative">
          <div className="absolute left-[7px] top-0 bottom-0 w-px bg-white/[0.06]" />

          {groupedByYear.map(({ year, events }) => (
            <div key={year} className="mb-6">
              <div className="flex items-center gap-3 mb-3 sticky top-12 bg-[#0a0b0d]/95 backdrop-blur-sm py-1 z-10">
                <div className="w-3.5 h-3.5 rounded-full bg-[#0f1117] border border-emerald-600 shrink-0" />
                <span className="font-['Orbitron'] text-sm font-bold text-emerald-500">{year}</span>
              </div>

              <div className="ml-7 space-y-3">
                {events.map((event, i) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="relative bg-[#0f1117] border border-white/[0.06] rounded-sm p-4"
                    data-testid={`timeline-event-${event.id}`}
                  >
                    <div className="absolute -left-[26px] top-5 w-2.5 h-2.5 rounded-full border border-[#0a0b0d] shrink-0" style={{ background: DOT_COLORS[event.category] || '#64748b' }} />

                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <ClassificationBadge classification={event.classification} />
                      <span className={`font-mono text-[9px] border rounded px-1.5 py-0.5 ${CAT_COLORS[event.category] || 'text-slate-400 border-slate-700'}`}>
                        {event.category.replace(/_/g, ' ')}
                      </span>
                      <span className="font-mono text-[9px] text-slate-600">{event.date}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-200 mb-1">{event.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{event.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {sorted.length === 0 && (
          <div className="text-center py-16">
            <p className="font-mono text-xs text-slate-600">NO EVENTS MATCH CURRENT FILTERS</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
