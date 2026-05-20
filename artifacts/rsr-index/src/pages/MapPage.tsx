import { Suspense, lazy } from 'react';
import { Link } from 'wouter';
import { Layout } from '@/components/shared/Layout';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { incidents } from '@/data/incidents';
import { MapPin, AlertTriangle, Filter } from 'lucide-react';
import { useState } from 'react';

const MapView = lazy(() => import('@/components/shared/MapView').then(m => ({ default: m.MapView })));

type IncidentType = typeof incidents[0]['type'] | 'ALL';

const TYPE_LABELS: Record<string, string> = {
  SCHOOL_SHOOTING: 'School Shooting',
  MASS_SHOOTING: 'Mass Shooting',
  HATE_ATTACK: 'Hate-Motivated Attack',
  RELIGIOUS_SITE: 'Religious Site Attack',
  POLITICAL_VIOLENCE: 'Political Violence',
  VEHICLE_ATTACK: 'Vehicle Attack',
  PREVENTED_PLOT: 'Prevented Plot',
  IDEOLOGICAL_VIOLENCE: 'Ideological Violence',
};

const TYPE_COLORS: Record<string, string> = {
  SCHOOL_SHOOTING: 'bg-red-50 text-red-800 border-red-200',
  MASS_SHOOTING: 'bg-orange-50 text-orange-800 border-orange-200',
  HATE_ATTACK: 'bg-purple-50 text-purple-800 border-purple-200',
  RELIGIOUS_SITE: 'bg-amber-50 text-amber-800 border-amber-200',
  POLITICAL_VIOLENCE: 'bg-slate-50 text-slate-700 border-slate-200',
  VEHICLE_ATTACK: 'bg-blue-50 text-blue-800 border-blue-200',
  PREVENTED_PLOT: 'bg-green-50 text-green-800 border-green-200',
  IDEOLOGICAL_VIOLENCE: 'bg-red-50 text-red-800 border-red-200',
};

export function MapPage() {
  const [filterType, setFilterType] = useState<IncidentType>('ALL');

  const filtered = filterType === 'ALL'
    ? incidents
    : incidents.filter(i => i.type === filterType);

  const incidentTypes = [...new Set(incidents.map(i => i.type))];

  return (
    <Layout>
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-2">Incident Intelligence</p>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Incident Map</h1>
          <p className="text-slate-500 text-base leading-relaxed max-w-2xl">
            Geographic visualization of documented mass-casualty events, hate-motivated attacks, and ideological violence.
            All locations are victim-centered. Perpetrator identification is minimized per editorial policy.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Intro article copy */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-800 leading-relaxed">
            <strong>Victim-centered methodology.</strong> Each pin represents a documented incident location.
            Casualty figures represent verified accounts from government and academic sources.
            Map is for research and prevention analysis only.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-5">
          <button
            onClick={() => setFilterType('ALL')}
            className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${filterType === 'ALL' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
          >
            All ({incidents.length})
          </button>
          {incidentTypes.map(type => {
            const count = incidents.filter(i => i.type === type).length;
            return (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${filterType === type ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
              >
                {TYPE_LABELS[type] ?? type} ({count})
              </button>
            );
          })}
        </div>

        {/* Map */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-8 shadow-sm">
          <Suspense fallback={
            <div className="h-96 flex items-center justify-center bg-slate-50">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-slate-300 mx-auto mb-2 animate-pulse" />
                <p className="text-sm text-slate-400">Loading map...</p>
              </div>
            </div>
          }>
            <MapView incidents={filtered} height="520px" victimCentered />
          </Suspense>
        </div>

        {/* Source note */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-8">
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong>Source methodology note:</strong> Incident locations are sourced from FBI Active Shooter Reports,
            START Global Terrorism Database, The Violence Project, and cross-referenced local reporting.
            Coordinates represent incident location (not perpetrator origin). Some incidents include approximate coordinates
            where precise location data is not publicly documented.
          </p>
        </div>

        {/* Incident list */}
        <h2 className="text-xl font-bold text-slate-900 mb-5">
          Incident Records
          <span className="text-sm font-normal text-slate-400 ml-2">({filtered.length} entries)</span>
        </h2>
        <div className="space-y-3">
          {filtered.map(inc => (
            <Link key={inc.id} href={`/incidents/${inc.id}`}>
              <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-green-300 hover:shadow-sm transition-all cursor-pointer">
                <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <ClassificationBadge classification={inc.classification} size="sm" />
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${TYPE_COLORS[inc.type] ?? 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                        {TYPE_LABELS[inc.type] ?? inc.type}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 text-sm mb-1">{inc.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{inc.summary}</p>
                  </div>
                  <div className="sm:text-right shrink-0 space-y-1.5">
                    <div className="flex sm:flex-col gap-2 sm:gap-1 text-xs font-mono">
                      <span className="text-red-700 font-semibold">{inc.casualties.killed} killed</span>
                      <span className="text-amber-600">{inc.casualties.injured} injured</span>
                    </div>
                    <p className="text-xs text-slate-400">{inc.date}</p>
                    <p className="text-xs text-slate-400">{inc.location.city}{inc.location.state ? `, ${inc.location.state}` : ''}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
