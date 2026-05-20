import { useState, useMemo, lazy, Suspense } from 'react';
import { Link } from 'wouter';
import { AlertTriangle, Eye, EyeOff, Filter, MapPin } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { incidents } from '@/data/incidents';

const MapView = lazy(() => import('@/components/shared/MapView').then(m => ({ default: m.MapView })));

const INCIDENT_TYPES = [
  'ALL', 'SCHOOL_SHOOTING', 'MASS_SHOOTING', 'HATE_ATTACK',
  'RELIGIOUS_SITE', 'POLITICAL_VIOLENCE', 'VEHICLE_ATTACK',
  'PREVENTED_PLOT', 'IDEOLOGICAL_VIOLENCE',
] as const;

const TYPE_LABELS: Record<string, string> = {
  ALL: 'All Types',
  SCHOOL_SHOOTING: 'School Shooting',
  MASS_SHOOTING: 'Mass Shooting',
  HATE_ATTACK: 'Hate-Motivated Attack',
  RELIGIOUS_SITE: 'Religious Site Attack',
  POLITICAL_VIOLENCE: 'Political Violence',
  VEHICLE_ATTACK: 'Vehicle Attack',
  PREVENTED_PLOT: 'Prevented Plot',
  IDEOLOGICAL_VIOLENCE: 'Ideological Violence',
};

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
        badge="Incidents"
      >
        <button
          onClick={() => setVictimMode(v => !v)}
          className={`flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
            victimMode
              ? 'bg-green-50 border-green-300 text-green-800'
              : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
          }`}
          data-testid="button-victim-mode"
        >
          {victimMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          Victim-Centered Mode
        </button>
      </PageHeader>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Intro copy */}
        <p className="text-sm text-slate-500 leading-relaxed max-w-3xl mb-5">
          Geographic and chronological documentation of mass-casualty incidents, ideologically motivated attacks, and prevented plots.
          All entries are victim-centered and cross-referenced against government, academic, and court records.
        </p>

        {victimMode && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl">
            <p className="text-xs text-green-800 leading-relaxed flex items-center gap-2">
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <strong>Victim-Centered Mode active</strong> — Attacker information is suppressed. Entries show victim impact and prevention lessons only.
            </p>
          </div>
        )}

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-4 mb-5">
          <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <div className="text-xl font-bold text-slate-900 tabular-nums">{filtered.length}</div>
            <div className="text-xs text-slate-500 mt-0.5">Incidents Shown</div>
          </div>
          <div className="bg-white border border-red-100 rounded-xl p-4 text-center">
            <div className="text-xl font-bold text-red-700 tabular-nums">{totalKilled.toLocaleString()}</div>
            <div className="text-xs text-slate-500 mt-0.5">Total Killed</div>
          </div>
          <div className="bg-white border border-amber-100 rounded-xl p-4 text-center">
            <div className="text-xl font-bold text-amber-700 tabular-nums">{totalInjured.toLocaleString()}</div>
            <div className="text-xs text-slate-500 mt-0.5">Total Injured</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 items-center mb-4">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="border border-slate-200 text-xs text-slate-700 rounded-lg px-3 py-1.5 outline-none bg-white focus:border-green-700 focus:ring-1 focus:ring-green-700/20 transition-colors"
            data-testid="select-incident-type"
          >
            {INCIDENT_TYPES.map(t => (
              <option key={t} value={t}>{TYPE_LABELS[t] ?? t.replace(/_/g, ' ')}</option>
            ))}
          </select>
          <select
            value={yearFilter}
            onChange={e => setYearFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
            className="border border-slate-200 text-xs text-slate-700 rounded-lg px-3 py-1.5 outline-none bg-white focus:border-green-700 focus:ring-1 focus:ring-green-700/20 transition-colors"
            data-testid="select-incident-year"
          >
            <option value="ALL">All Years</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        {/* Map */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-6 shadow-sm">
          <Suspense fallback={
            <div className="w-full flex items-center justify-center bg-slate-50" style={{ height: 420 }}>
              <div className="text-center">
                <MapPin className="w-7 h-7 text-slate-300 mx-auto mb-2 animate-pulse" />
                <p className="text-sm text-slate-400">Loading map...</p>
              </div>
            </div>
          }>
            <MapView incidents={filtered} height="420px" victimCentered={victimMode} />
          </Suspense>
        </div>

        {/* Source methodology note */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong>Source methodology:</strong> Incidents are sourced from FBI Active Shooter Reports, START Global Terrorism Database,
            The Violence Project, Gun Violence Archive, and cross-referenced court records and investigative journalism.
            Casualty figures reflect verified accounts. Some incident coordinates are approximate.
          </p>
        </div>

        {/* Incident list */}
        <h2 className="text-lg font-bold text-slate-900 mb-4">Incident Records</h2>
        <div className="space-y-3">
          {filtered.map(inc => (
            <Link key={inc.id} href={`/incidents/${inc.id}`}>
              <div
                className="bg-white border border-slate-200 rounded-xl p-4 hover:border-green-300 hover:shadow-sm transition-all cursor-pointer"
                data-testid={`incident-row-${inc.id}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <ClassificationBadge classification={inc.classification} />
                      <span className="text-xs text-slate-500 font-mono">{inc.type.replace(/_/g, ' ')}</span>
                      <span className="text-xs text-slate-400">{inc.date}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-1 group-hover:text-green-800">
                      {victimMode ? `[Incident] ${inc.location.city}, ${inc.location.country}` : inc.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {victimMode ? inc.victimCenteredNote : inc.summary}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-base font-bold text-red-700 tabular-nums">{inc.casualties.killed}</div>
                    <div className="text-[10px] text-slate-400 font-mono">killed</div>
                    <div className="text-base font-bold text-amber-700 tabular-nums mt-1">{inc.casualties.injured}</div>
                    <div className="text-[10px] text-slate-400 font-mono">injured</div>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-3">
                  <ConfidenceScore score={inc.confidenceScore} />
                  <span className="text-xs text-slate-400 font-mono">{inc.sourceCount} sources</span>
                </div>
                {!victimMode && inc.institutionalFailures.length > 0 && (
                  <div className="mt-2">
                    <p className="text-[10px] text-slate-400 font-mono mb-1">Documented institutional failures:</p>
                    <ul className="space-y-0.5">
                      {inc.institutionalFailures.slice(0, 2).map((f, i) => (
                        <li key={i} className="text-xs text-slate-500 flex items-start gap-1.5">
                          <span className="text-red-500 mt-0.5 shrink-0">—</span> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
