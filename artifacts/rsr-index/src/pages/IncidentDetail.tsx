import { useRoute, Link } from 'wouter';
import { AlertTriangle, ArrowLeft, ChevronRight, FileText, MapPin, CheckCircle, Shield } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { SourceCountBadge } from '@/components/shared/SourceCountBadge';
import { incidents } from '@/data/incidents';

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
  SCHOOL_SHOOTING: 'text-red-800 bg-red-50 border-red-200',
  MASS_SHOOTING: 'text-orange-800 bg-orange-50 border-orange-200',
  HATE_ATTACK: 'text-purple-800 bg-purple-50 border-purple-200',
  RELIGIOUS_SITE: 'text-amber-800 bg-amber-50 border-amber-200',
  POLITICAL_VIOLENCE: 'text-slate-700 bg-slate-50 border-slate-200',
  VEHICLE_ATTACK: 'text-blue-800 bg-blue-50 border-blue-200',
  PREVENTED_PLOT: 'text-green-800 bg-green-50 border-green-200',
  IDEOLOGICAL_VIOLENCE: 'text-red-800 bg-red-50 border-red-200',
};

export function IncidentDetail() {
  const [, params] = useRoute('/incidents/:id');
  const incident = incidents.find(i => i.id === params?.id);

  if (!incident) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[50vh] p-6">
          <AlertTriangle className="w-10 h-10 text-slate-300 mb-3" />
          <p className="text-slate-500 mb-4">Incident record not found</p>
          <Link href="/incidents">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1.5 font-medium">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Incident Intelligence
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center gap-2 text-xs">
        <Link href="/incidents">
          <span className="text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">Incident Intelligence</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-green-800 font-medium truncate max-w-[280px]">{incident.title}</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Victim-centered methodology notice */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-start gap-2.5">
          <Shield className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
          <p className="text-sm text-green-800 leading-relaxed">
            <strong>Victim-centered entry.</strong> This record documents impact, prevention lessons, and institutional context.
            Perpetrator identification is minimized per editorial policy. No glorification language is used.
          </p>
        </div>

        {/* Classification + type */}
        <div className="flex items-center gap-2.5 mb-4 flex-wrap">
          <ClassificationBadge classification={incident.classification} size="md" />
          <span className={`text-xs font-mono px-2.5 py-1 rounded-full border font-semibold ${TYPE_COLORS[incident.type] ?? 'text-slate-700 bg-slate-50 border-slate-200'}`}>
            {TYPE_LABELS[incident.type] ?? incident.type.replace(/_/g, ' ')}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-3 leading-tight">{incident.title}</h1>

        {/* Location + date strip */}
        <div className="flex items-center gap-4 mb-6 text-slate-500">
          <span className="flex items-center gap-1.5 text-sm">
            <MapPin className="w-4 h-4" />
            {incident.location.city}{incident.location.state ? `, ${incident.location.state}` : ''}, {incident.location.country}
          </span>
          <span className="text-sm font-mono">{incident.date}</span>
        </div>

        {/* Casualty panel */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center">
            <div className="text-4xl font-bold text-red-700 tabular-nums mb-1">{incident.casualties.killed}</div>
            <div className="text-xs text-red-600 font-mono uppercase tracking-widest">People Killed</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-center">
            <div className="text-4xl font-bold text-amber-700 tabular-nums mb-1">{incident.casualties.injured}</div>
            <div className="text-xs text-amber-600 font-mono uppercase tracking-widest">People Injured</div>
          </div>
        </div>

        {/* Victim-centered note */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-6">
          <h2 className="text-xs font-semibold text-green-700 font-mono uppercase tracking-widest mb-3">Victim-Centered Impact Statement</h2>
          <p className="text-slate-700 leading-relaxed">{incident.victimCenteredNote}</p>
        </div>

        {/* Summary + ideology context */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
          <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-3">Incident Summary</h2>
          <p className="text-slate-700 leading-relaxed mb-4">{incident.summary}</p>
          {incident.motive && (
            <div className="pt-4 border-t border-slate-100">
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">Documented Motive</p>
              <p className="text-slate-700">{incident.motive}</p>
            </div>
          )}
          {incident.ideology && (
            <div className="pt-3">
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">Ideology Classification</p>
              <Link href={`/entry/${incident.ideology}`}>
                <span className="text-sm text-green-800 hover:text-green-900 underline underline-offset-2 cursor-pointer">
                  {incident.ideology.replace(/-/g, ' ')}
                </span>
              </Link>
            </div>
          )}
        </div>

        {/* Warning signs observed */}
        {incident.warningSignsObserved.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <h2 className="text-xs font-semibold text-amber-800 font-mono uppercase tracking-widest">Warning Signs Observed (Pre-Incident)</h2>
            </div>
            <ul className="space-y-2">
              {incident.warningSignsObserved.map((sign, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-amber-900">
                  <span className="text-amber-500 mt-1 shrink-0 font-bold">&rsaquo;</span>
                  {sign}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Institutional failures */}
        {incident.institutionalFailures.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-5 mb-6">
            <h2 className="text-xs font-semibold text-red-700 font-mono uppercase tracking-widest mb-3">Documented Institutional Failures</h2>
            <ul className="space-y-2">
              {incident.institutionalFailures.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-red-900">
                  <span className="text-red-400 mt-1 shrink-0 font-bold">&rsaquo;</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Prevention lessons */}
        {incident.preventionLessons.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
            <h2 className="text-xs font-semibold text-blue-700 font-mono uppercase tracking-widest mb-3">Prevention Lessons</h2>
            <ul className="space-y-2">
              {incident.preventionLessons.map((lesson, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-blue-900">
                  <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                  {lesson}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Metadata */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Verification</p>
            <VerificationBadge status={incident.verificationStatus} />
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Confidence</p>
            <ConfidenceScore score={incident.confidenceScore} />
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Sources</p>
            <SourceCountBadge count={incident.sourceCount} />
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
          <Link href="/incidents">
            <button className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Incident Intelligence
            </button>
          </Link>
          <Link href="/corrections">
            <button className="flex items-center gap-1.5 text-xs text-green-800 hover:text-green-900 border border-green-300 rounded-lg px-3 py-1.5 transition-colors hover:bg-green-50">
              <FileText className="w-3 h-3" /> Submit Correction
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
