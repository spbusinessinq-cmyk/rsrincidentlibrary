import { useState, useMemo, lazy, Suspense } from 'react';
import { AlertTriangle, Eye, EyeOff, Filter } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { incidents } from '@/data/incidents';

const MapView = lazy(() => import('@/components/shared/MapView').then(m => ({ default: m.MapView })));

const INCIDENT_TYPES = [
  'ALL',
  'SCHOOL_SHOOTING',
  'MASS_SHOOTING',
  'HATE_ATTACK',
  'RELIGIOUS_SITE',
  'POLITICAL_VIOLENCE',
  'VEHICLE_ATTACK',
  'PREVENTED_PLOT',
  'IDEOLOGICAL_VIOLENCE',
] as const;

export function IncidentIntelligence() {
  const [victimMode, setVictimMode] = useState(false);
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [yearFilter, setYearFilter] = useState<number | 'ALL'>('ALL');

  const years = useMemo(() => {
    const ys = Array.from(new Set(incidents.map(i => new Date(i.date).getFullYear()))).sort((a, b) => b - a);
    return ys;
  }, []);

  const filtered = useMemo(() => {
    return incidents.filter(inc => {
      const typeOk = typeFilter === 'ALL' || inc.type === typeFilter;
      const yearOk = yearFilter === 'ALL' || new Date(inc.date).getFullYear() === yearFilter;
      return typeOk && yearOk;
    });
  }, [typeFilter, yearFilter]);

  const totalKilled = filtered.reduce((a, b) => a + b.casualties.killed, 0);
  const totalInjured = filtered.reduce((a, b) => a + b.casualties.injured, 0);

  return (
    <Layout>
      <PageHeader
        icon={AlertTriangle}
        title="Incident Intelligence"
        subtitle="Interactive map and database of documented mass-casualty incidents"
        badge="RSR INDEX / INCIDENTS"
      >
        <button
          onClick={() => setVictimMode(v => !v)}
          className={`flex items-center gap-2 font-mono text-[10px] px-3 py-1.5 rounded-sm border transition-all ${
            victimMode
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
              : 'bg-white/[0.04] border-white/[0.08] text-slate-500'
          }`}
          data-testid="button-victim-mode"
        >
          {victimMode ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
          VICTIM-CENTERED MODE
        </button>
      </PageHeader>

      {victimMode && (
        <div className="mx-6 mt-4 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-sm">
          <p className="font-mono text-[10px] text-emerald-400 leading-relaxed">
            VICTIM-CENTERED MODE ACTIVE — Attacker information is suppressed. Map popups show victim impact and prevention lessons only.
          </p>
        </div>
      )}

      {/* Stats row */}
      <div className="px-6 py-4 flex flex-wrap gap-6 border-b border-white/[0.06]">
        <div>
          <p className="font-mono text-[9px] text-slate-600 mb-1">INCIDENTS SHOWN</p>
          <p className="font-mono text-xl font-bold text-slate-200">{filtered.length}</p>
        </div>
        <div>
          <p className="font-mono text-[9px] text-slate-600 mb-1">TOTAL KILLED</p>
          <p className="font-mono text-xl font-bold text-red-400">{totalKilled.toLocaleString()}</p>
        </div>
        <div>
          <p className="font-mono text-[9px] text-slate-600 mb-1">TOTAL INJURED</p>
          <p className="font-mono text-xl font-bold text-amber-400">{totalInjured.toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-3 border-b border-white/[0.06] flex flex-wrap gap-2 items-center">
        <Filter className="w-3.5 h-3.5 text-slate-600" />
        <select
          value={typeFilter}
          onChange={e => setTypeFilter(e.target.value)}
          className="bg-[#0f1117] border border-white/[0.08] text-xs font-mono text-slate-400 rounded-sm px-2 py-1 outline-none"
          data-testid="select-incident-type"
        >
          {INCIDENT_TYPES.map(t => (
            <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>
          ))}
        </select>
        <select
          value={yearFilter}
          onChange={e => setYearFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
          className="bg-[#0f1117] border border-white/[0.08] text-xs font-mono text-slate-400 rounded-sm px-2 py-1 outline-none"
          data-testid="select-incident-year"
        >
          <option value="ALL">ALL YEARS</option>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      {/* Map */}
      <div className="relative" style={{ height: 480 }}>
        <Suspense fallback={
          <div className="w-full h-full bg-[#0f1117] flex items-center justify-center">
            <p className="font-mono text-xs text-slate-600">LOADING MAP...</p>
          </div>
        }>
          <MapView incidents={filtered} victimMode={victimMode} />
        </Suspense>
      </div>

      {/* Incident list */}
      <div className="px-6 py-6">
        <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-4">INCIDENT LOG</h2>
        <div className="space-y-2">
          {filtered.map(inc => (
            <div
              key={inc.id}
              className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-4"
              data-testid={`incident-row-${inc.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <ClassificationBadge classification={inc.classification} />
                    <span className="font-mono text-[10px] text-slate-600">{inc.type.replace(/_/g, ' ')}</span>
                    <span className="font-mono text-[10px] text-slate-600">{inc.date}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200 mb-1">
                    {victimMode ? `[Incident] ${inc.location.city}, ${inc.location.country}` : inc.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {victimMode ? inc.victimCenteredNote : inc.summary}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-mono text-sm font-bold text-red-400">{inc.casualties.killed}</div>
                  <div className="font-mono text-[9px] text-slate-600">KILLED</div>
                  <div className="font-mono text-sm font-bold text-amber-400 mt-1">{inc.casualties.injured}</div>
                  <div className="font-mono text-[9px] text-slate-600">INJURED</div>
                </div>
              </div>
              <div className="mt-3">
                <ConfidenceScore score={inc.confidenceScore} />
              </div>
              {!victimMode && inc.institutionalFailures.length > 0 && (
                <div className="mt-3">
                  <p className="font-mono text-[9px] text-slate-600 mb-1">INSTITUTIONAL FAILURES DOCUMENTED:</p>
                  <ul className="space-y-0.5">
                    {inc.institutionalFailures.slice(0, 2).map((f, i) => (
                      <li key={i} className="font-mono text-[10px] text-slate-500 flex items-start gap-1">
                        <span className="text-red-600 mt-0.5">—</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
