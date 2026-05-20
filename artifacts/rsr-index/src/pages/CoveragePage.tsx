import { Layout } from '@/components/shared/Layout';
import { incidents } from '@/data/incidents';
import { sources } from '@/data/sources';
import { ideologies } from '@/data/ideologies';
import { groups } from '@/data/groups';
import { symbols } from '@/data/symbols';
import { caseFiles } from '@/data/caseFiles';

const IMPORT_SOURCES = [
  { name: 'Manual Curated', description: 'RSR editorial team — primary sourced, victim-centered records', status: 'ACTIVE' as const },
  { name: 'FBI Active Shooter Reports (2000–2022)', description: 'Federal Bureau of Investigation annual active shooter incident series', status: 'SAMPLE' as const },
  { name: 'START Global Terrorism Database', description: 'University of Maryland — academic license required for full dataset', status: 'SAMPLE' as const },
  { name: 'Gun Violence Archive', description: 'Real-time public-source tracking — mass shootings subset', status: 'SAMPLE' as const },
  { name: 'The Violence Project Database', description: 'Peterson & Densley — mass shooter database, academic license', status: 'SAMPLE' as const },
  { name: 'Everytown Research', description: 'School shootings and mass shootings tracking', status: 'PENDING' as const },
  { name: 'SPLC Hatewatch', description: 'Hate-motivated incident tracking', status: 'PENDING' as const },
  { name: 'Mother Jones Mass Shootings Database', description: 'Investigative journalism mass casualty database 1982–present', status: 'PENDING' as const },
];

const CATEGORIES_COVERED = [
  'School shootings',
  'Mass shootings — ideological',
  'Mass shootings — grievance-based',
  'Hate-motivated attacks',
  'Religious site attacks',
  'Anti-government / political violence',
  'Bombings / IED attacks',
  'Vehicle attacks',
  'Prevented and disrupted plots',
  'International comparison incidents',
  'Law enforcement targeting',
  'Workplace violence — ideological',
];

const CATEGORIES_MISSING = [
  'Domestic terrorism — eco-extremism (full coverage)',
  'Far-left political violence — comprehensive coverage',
  'Cyberterrorism incidents',
  'Bioterrorism threats and incidents',
  'Prison radicalization cases',
  'Deradicalization success cases',
  'International far-right terrorism (non-English-speaking countries)',
];

function StatCard({ value, label, color = 'text-[#006b3a]' }: { value: string | number; label: string; color?: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 text-center">
      <div className={`text-3xl font-bold ${color} mb-1`}>{value}</div>
      <div className="text-sm text-slate-500 font-medium">{label}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: 'ACTIVE' | 'SAMPLE' | 'PENDING' }) {
  const styles = {
    ACTIVE: 'bg-green-100 text-green-800 border-green-200',
    SAMPLE: 'bg-blue-50 text-blue-700 border-blue-200',
    PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  };
  const labels = { ACTIVE: 'Active', SAMPLE: 'Sample only', PENDING: 'Planned' };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export function CoveragePage() {
  const totalKilled = incidents.reduce((sum, i) => sum + i.casualties.killed, 0);
  const totalInjured = incidents.reduce((sum, i) => sum + i.casualties.injured, 0);
  const dateRange = incidents.length > 0
    ? `${Math.min(...incidents.map(i => parseInt(i.date.slice(0, 4))))} – ${Math.max(...incidents.map(i => parseInt(i.date.slice(0, 4))))}`
    : 'N/A';
  const verifiedCount = incidents.filter(i => i.verificationStatus === 'VERIFIED').length;
  const verifiedPct = incidents.length > 0 ? Math.round((verifiedCount / incidents.length) * 100) : 0;
  const totalEntries = incidents.length + ideologies.length + groups.length + symbols.length + caseFiles.length;

  return (
    <Layout>
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-md bg-[#eef7f2] border border-[#006b3a]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-5 h-5 text-[#006b3a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-mono font-semibold text-[#006b3a] tracking-widest uppercase mb-1">Coverage</p>
              <h1 className="text-2xl font-bold text-[#1a2233] mb-2">Archive Coverage Report</h1>
              <p className="text-slate-500 text-sm max-w-2xl">
                Transparency documentation of what RSR INDEX currently covers, what datasets are integrated,
                and where gaps remain. Updated with each editorial pass.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-[1200px] mx-auto px-6 py-4">
          <p className="text-sm text-amber-800">
            <span className="font-semibold">RSR INDEX is an expanding public-source archive.</span>{' '}
            It is not yet a complete national incident database. Missing incidents and corrections can be submitted for review.
            All entries are cross-referenced against government, academic, and court records before publication.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-10 space-y-12">

        <section>
          <h2 className="text-lg font-bold text-[#1a2233] mb-5">Archive Totals</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <StatCard value={incidents.length} label="Incidents" />
            <StatCard value={ideologies.length} label="Ideologies" />
            <StatCard value={groups.length} label="Group Dossiers" />
            <StatCard value={symbols.length} label="Symbols" />
            <StatCard value={caseFiles.length} label="Case Files" />
            <StatCard value={sources.length} label="Sources" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            <StatCard value={totalEntries.toLocaleString()} label="Total entries" color="text-[#1a2233]" />
            <StatCard value={totalKilled.toLocaleString()} label="Deaths documented" color="text-red-600" />
            <StatCard value={totalInjured.toLocaleString()} label="Injuries documented" color="text-amber-600" />
            <StatCard value={dateRange} label="Date range" color="text-slate-600" />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#1a2233] mb-2">Incident Verification</h2>
          <p className="text-sm text-slate-500 mb-5">
            Verification status reflects editorial cross-referencing against primary sources.
            All entries regardless of status are sourced to public records.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard
              value={incidents.filter(i => i.verificationStatus === 'VERIFIED').length}
              label="Verified"
              color="text-green-700"
            />
            <StatCard
              value={incidents.filter(i => i.verificationStatus === 'PARTIALLY_VERIFIED').length}
              label="Partially verified"
              color="text-blue-600"
            />
            <StatCard
              value={incidents.filter(i => i.verificationStatus === 'UNDER_REVIEW').length}
              label="Under review / developing"
              color="text-amber-600"
            />
            <StatCard
              value={`${verifiedPct}%`}
              label="Fully verified rate"
              color="text-[#006b3a]"
            />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#1a2233] mb-2">Categories Covered</h2>
          <p className="text-sm text-slate-500 mb-5">Incident types currently represented in the archive.</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {CATEGORIES_COVERED.map(cat => (
              <div key={cat} className="flex items-start gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3">
                <div className="w-2 h-2 rounded-full bg-[#006b3a] mt-1.5 flex-shrink-0" />
                <span className="text-sm text-slate-700">{cat}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#1a2233] mb-2">Coverage Gaps</h2>
          <p className="text-sm text-slate-500 mb-5">
            Categories not yet covered or insufficiently covered. Researchers and contributors can submit records for review.
          </p>
          <div className="grid sm:grid-cols-2 gap-2">
            {CATEGORIES_MISSING.map(cat => (
              <div key={cat} className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                <span className="text-sm text-amber-800">{cat}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#1a2233] mb-2">Data Sources & Import Pipeline</h2>
          <p className="text-sm text-slate-500 mb-5">
            RSR INDEX uses a structured import pipeline. All records are normalized to a common schema,
            deduplicated, validated, and editorially reviewed before publication. No live API ingestion occurs —
            all imports are static seed files with editorial review.
          </p>
          <div className="space-y-3">
            {IMPORT_SOURCES.map(src => (
              <div key={src.name} className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex items-start justify-between gap-4">
                <div>
                  <div className="font-semibold text-sm text-[#1a2233] mb-1">{src.name}</div>
                  <div className="text-xs text-slate-500">{src.description}</div>
                </div>
                <StatusBadge status={src.status} />
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[#f7f8f5] border border-gray-200 rounded-lg p-5">
            <h3 className="text-sm font-bold text-[#1a2233] mb-3">Pipeline Architecture</h3>
            <div className="grid sm:grid-cols-3 gap-4 text-xs font-mono text-slate-600">
              <div>
                <div className="font-semibold text-slate-800 mb-2">Schema</div>
                <div className="space-y-1">
                  <div>src/data/importSchema.ts</div>
                  <div className="text-slate-400">NormalizedIncident type</div>
                  <div className="text-slate-400">SourceDataset enum</div>
                </div>
              </div>
              <div>
                <div className="font-semibold text-slate-800 mb-2">Utilities</div>
                <div className="space-y-1">
                  <div>src/lib/incidentImport.ts</div>
                  <div>src/lib/incidentDedupe.ts</div>
                  <div>src/lib/incidentValidation.ts</div>
                </div>
              </div>
              <div>
                <div className="font-semibold text-slate-800 mb-2">Data Files</div>
                <div className="space-y-1">
                  <div>src/data/imports/manualIncidents.ts</div>
                  <div>src/data/imports/*.sample.json</div>
                  <div className="text-slate-400">GTD, GVA, VP, FBI formats</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#1a2233] mb-4">Editorial Standards</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: 'Victim-Centered', desc: 'Every incident entry includes a victim-centered note. Perpetrators are not named in index views.' },
              { label: 'Source-Linked', desc: 'All entries cite government documents, court records, academic research, or credible journalism.' },
              { label: 'Confidence Scored', desc: 'Each record carries a confidence score (0–100) reflecting source quality and corroboration.' },
              { label: 'No Glorification', desc: 'Automated validation checks for glorification language. Perpetrator naming is suppressed in card views.' },
              { label: 'No Tactical Detail', desc: 'No bomb-making instructions, tactical operational detail, or manifesto reproduction.' },
              { label: 'Correction Pathway', desc: 'Public correction submission at /corrections. All submissions reviewed by editorial team.' },
            ].map(item => (
              <div key={item.label} className="bg-white border border-gray-200 rounded-lg p-5">
                <div className="text-sm font-bold text-[#1a2233] mb-1.5">{item.label}</div>
                <div className="text-sm text-slate-500">{item.desc}</div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </Layout>
  );
}
