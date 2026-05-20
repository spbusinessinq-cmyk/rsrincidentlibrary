import { Layout } from '@/components/shared/Layout';
import { ImageOff, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

const ALLOWED_IMAGES = [
  'Location photography (exterior of buildings, memorial sites)',
  'Official court exhibits and documentary photographs',
  'Public domain historical photographs with clear provenance',
  'Government-issued press photography',
  'Memorial imagery (memorials, vigils, community responses)',
  'Neutral contextual imagery (maps, diagrams, neutral location photos)',
  'Licensed news photography with proper credit',
];

const PROHIBITED_IMAGES = [
  'Perpetrator glamour photography or studio-style portraits',
  'Manifesto cover art or extremist propaganda as hero imagery',
  'Graphic violence, death, or injury photography',
  'Images intended to invoke sympathy for perpetrators',
  'Extremist iconography presented without analytical context',
  'Stolen or unlicensed imagery of any kind',
  'Images of minor victims without explicit guardian/legal authorization',
];

const SENSITIVITY_LEVELS = [
  {
    level: 'NEUTRAL',
    label: 'Neutral',
    desc: 'Standard contextual imagery. No restrictions beyond normal licensing.',
    color: 'bg-green-50 border-green-200 text-green-800',
  },
  {
    level: 'CONTEXTUAL',
    label: 'Contextual Use Only',
    desc: 'Image may be disturbing or involve sensitive subjects. Used only where directly relevant with analytical framing.',
    color: 'bg-amber-50 border-amber-200 text-amber-800',
  },
  {
    level: 'SENSITIVE',
    label: 'Sensitive',
    desc: 'Subject to enhanced editorial review. May include court exhibits or official documentation of violence.',
    color: 'bg-red-50 border-red-200 text-red-800',
  },
];

const LICENSE_TYPES = [
  { name: 'Public Domain (CC0)', usable: true, notes: 'Freely usable. Attribution preferred.' },
  { name: 'Creative Commons (CC BY, CC BY-SA)', usable: true, notes: 'Usable with credit and license link.' },
  { name: 'CC BY-NC', usable: true, notes: 'Usable for non-commercial research publication.' },
  { name: 'Government Works (US)', usable: true, notes: 'Federal government works are public domain.' },
  { name: 'Fair Use', usable: 'conditional', notes: 'Only with documented analytical purpose and minimal use. Reviewed case-by-case.' },
  { name: 'All Rights Reserved', usable: false, notes: 'Not used without explicit written permission.' },
  { name: 'Unverified / Unknown License', usable: false, notes: 'Never displayed. Placeholder shown instead.' },
];

export function ImageEthics() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-2">Editorial Policy</p>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Image Ethics & Licensing Policy</h1>
          <p className="text-slate-500 text-base leading-relaxed max-w-2xl">
            RSR INDEX maintains strict controls on image selection, licensing, and contextual use.
            All images are reviewed for ethical appropriateness, verified for licensing, and credited accurately.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">

        {/* Core principle */}
        <section className="bg-green-50 border border-green-200 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <ImageOff className="w-5 h-5 text-green-700 mt-0.5 shrink-0" />
            <div>
              <h2 className="font-semibold text-green-900 mb-2">Core Principle</h2>
              <p className="text-sm text-green-800 leading-relaxed">
                No image on RSR INDEX should glorify, sensationalize, or amplify the status of perpetrators of violence.
                Images are selected to provide factual context, victim-centered documentation, and analytical clarity —
                never for shock value or to humanize attackers in a favorable light.
              </p>
            </div>
          </div>
        </section>

        {/* Allowed / Prohibited */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-5">Image Selection Standards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold text-slate-900">Permitted Image Types</h3>
              </div>
              <ul className="space-y-2">
                {ALLOWED_IMAGES.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-5 h-5 text-red-500" />
                <h3 className="font-semibold text-slate-900">Prohibited Image Types</h3>
              </div>
              <ul className="space-y-2">
                {PROHIBITED_IMAGES.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Sensitivity levels */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Sensitivity Classification</h2>
          <p className="text-sm text-slate-500 mb-5 leading-relaxed">
            Every image in the RSR INDEX system carries a sensitivity level that controls how and where it appears.
          </p>
          <div className="space-y-3">
            {SENSITIVITY_LEVELS.map(({ level, label, desc, color }) => (
              <div key={level} className={`border rounded-xl p-4 ${color}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold font-mono">{level}</span>
                  <span className="font-medium text-sm">{label}</span>
                </div>
                <p className="text-sm opacity-80">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Licensing */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Licensing Standards</h2>
          <p className="text-sm text-slate-500 mb-5">
            If an image lacks a verified license, it is <strong>never displayed</strong>. An elegantly framed
            placeholder is shown instead, noting that licensing could not be confirmed.
          </p>
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">License Type</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Usable?</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {LICENSE_TYPES.map(({ name, usable, notes }) => (
                  <tr key={name} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-900">{name}</td>
                    <td className="px-4 py-3">
                      {usable === true
                        ? <span className="text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded font-mono">YES</span>
                        : usable === 'conditional'
                        ? <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded font-mono">CONDITIONAL</span>
                        : <span className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded font-mono">NO</span>
                      }
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Placeholder policy */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Placeholder Policy</h2>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-start gap-4">
            <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-slate-700 leading-relaxed mb-2">
                When an image cannot be displayed — due to missing license, unavailable file, or editorial exclusion —
                RSR INDEX shows a neutral labeled placeholder. Placeholders do not indicate the absence of relevant
                imagery; they indicate that no appropriately licensed image meeting our standards is available.
              </p>
              <p className="text-sm text-slate-500">
                Corrections or image submissions with licensing documentation can be submitted via the
                <a href="/corrections" className="text-green-800 hover:underline ml-1">Corrections page</a>.
              </p>
            </div>
          </div>
        </section>

        {/* External symbol databases */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">External Symbol Databases</h2>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <p className="text-sm text-slate-700 leading-relaxed">
              RSR INDEX cites external symbol databases — including the{' '}
              <a href="https://globalextremism.org/global-extremist-symbols-database/" target="_blank" rel="noopener noreferrer" className="text-green-800 hover:underline">
                Global Project Against Hate and Extremism (GPAHE) Symbols Database
              </a>
              {' '}— as research references for symbol identification and contextual analysis.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
              <p className="text-sm text-amber-900 leading-relaxed">
                <strong>Image policy:</strong> Images from external databases are not reproduced on RSR INDEX unless free-use licensing, public-domain status, or explicit written permission from the rights holder has been confirmed. Where licensing cannot be verified, RSR INDEX displays its own original educational SVG diagrams created for research purposes.
              </p>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              License verification requests for GPAHE and other watchdog sources are tracked in the admin image review queue. Pending items can be submitted via the{' '}
              <a href="/corrections" className="text-green-800 hover:underline">Corrections page</a>.
            </p>
          </div>
        </section>

        {/* Attribution */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Attribution Standard</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every displayed image includes: the photographer or creator credit, the licensing type, the original
            source URL, and (for contextual or sensitive images) a usage note. Attribution follows the specific
            requirements of each license type.
          </p>
        </section>
      </div>
    </Layout>
  );
}
