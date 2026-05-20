import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { ShieldAlert, BookOpen, Eye, FileSearch, AlertTriangle, Lock } from 'lucide-react';

const ANNEX_SECTIONS = [
  {
    id: 'manifesto-analysis',
    title: 'Manifesto Analysis',
    type: 'Analytical Summary',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Heavily redacted',
    summary: 'Structured analysis of the rhetorical patterns, grievance frameworks, and radicalization signals present in documented mass-casualty perpetrator writings. No full texts hosted. No author glorification. Analysis focuses on prevention signals.',
    preventionRelevance: 'Warning sign identification, threat assessment indicators, radicalization stage mapping.',
  },
  {
    id: 'propaganda-patterns',
    title: 'Propaganda Pattern Analysis',
    type: 'Pattern Database',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Contextually presented',
    summary: 'Systematic analysis of visual, rhetorical, and structural patterns in extremist propaganda. Covers white nationalist, accelerationist, jihadist, and incel propaganda ecosystems. No original propaganda hosted or distributed.',
    preventionRelevance: 'Content moderation support, counter-messaging research, radicalization pathway identification.',
  },
  {
    id: 'dogwhistle-database',
    title: 'Rhetoric & Dogwhistle Database',
    type: 'Reference Database',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Annotated — no instructional context',
    summary: 'Comprehensive reference of coded language, dogwhistles, slang, and in-group signifiers used across extremist ecosystems. Each entry includes origin, current use context, and detection guidance.',
    preventionRelevance: 'Content moderation, researcher identification, law enforcement reference.',
  },
  {
    id: 'meme-mutation',
    title: 'Meme Mutation Studies',
    type: 'Cultural Analysis',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Analytically contextualized',
    summary: 'Documentation of how extremist memes originate, mutate, migrate across platforms, and normalize rhetoric. Includes case studies of specific meme families and their radicalization pipeline functions.',
    preventionRelevance: 'Platform policy, content moderation AI training, public education.',
  },
  {
    id: 'radicalization-pathways',
    title: 'Radicalization Pathways',
    type: 'Case Analysis',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Victim-centered, no perpetrator glorification',
    summary: 'Composite case analysis of documented radicalization trajectories drawn from court records, academic research, and law enforcement reports. Covers online-to-offline pipelines, grievance escalation patterns, and intervention points.',
    preventionRelevance: 'Prevention program design, early intervention, school and community awareness.',
  },
  {
    id: 'historical-source',
    title: 'Historical Source Context',
    type: 'Archival Analysis',
    sensitivityLevel: 'LOW',
    redactionStatus: 'Historically framed',
    summary: 'Contextual analysis of historical extremist texts, movements, and rhetoric that form the intellectual lineage of contemporary violent ideologies. Includes fascism, eugenics movements, and Cold War extremism.',
    preventionRelevance: 'Educational context, ideological genealogy research, counter-narrative development.',
  },
];

const SENSITIVITY_COLORS: Record<string, string> = {
  HIGH: 'bg-red-50 border-red-200 text-red-800',
  MEDIUM: 'bg-amber-50 border-amber-200 text-amber-800',
  LOW: 'bg-slate-50 border-slate-200 text-slate-700',
};

export function ResearchAnnex() {
  const [acknowledged, setAcknowledged] = useState(false);
  const [checked, setChecked] = useState(false);

  if (!acknowledged) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-slate-50">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-slate-200 rounded-2xl shadow-md max-w-xl w-full p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
                <Lock className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Restricted Section</p>
                <h1 className="text-xl font-bold text-slate-900">Research Annex</h1>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                <p className="text-sm text-amber-800 leading-relaxed">
                  <strong>You are entering the Research Annex.</strong> This section contains analysis of extremist rhetoric,
                  violent propaganda, and sensitive ideological source material. Content is presented only for research,
                  prevention, education, and public-safety analysis.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-600 leading-relaxed mb-6 border-l-2 border-slate-200 pl-4">
              <p>RSR INDEX does <strong>not</strong> host full manifestos, operational attack instructions, or recruitment material.</p>
              <p>All sensitive material is presented with analytical framing, contextual notes, and redaction where appropriate.</p>
              <p>This section is intended for researchers, threat assessment professionals, educators, and journalists.</p>
            </div>

            <label className="flex items-start gap-3 cursor-pointer mb-6">
              <input
                type="checkbox"
                checked={checked}
                onChange={e => setChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-green-800 cursor-pointer"
                data-testid="annex-acknowledgement-checkbox"
              />
              <span className="text-sm text-slate-700 leading-relaxed">
                I understand this material is provided for research and prevention purposes only and not for personal
                glorification, recruitment, or operational use.
              </span>
            </label>

            <button
              disabled={!checked}
              onClick={() => setAcknowledged(true)}
              className="w-full bg-slate-800 hover:bg-slate-900 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold rounded-lg px-5 py-3 text-sm transition-colors"
              data-testid="annex-enter-button"
            >
              Enter Research Annex
            </button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-slate-800 text-white py-10 border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-4 h-4 text-slate-400" />
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Research Annex — Restricted Analysis</p>
          </div>
          <h1 className="text-3xl font-bold mb-3">Research Annex</h1>
          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
            Controlled analysis of extremist propaganda, manifestos, rhetoric, and radicalization material.
            All content is presented for research, prevention, and public-safety purposes only.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Policy reminder */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <div className="text-sm text-amber-800">
            <strong>Research use only.</strong> No full manifestos. No operational instructions. No recruitment material.
            All entries include redaction status and analytical framing.
          </div>
        </div>

        {/* Content cards */}
        <div className="space-y-4">
          {ANNEX_SECTIONS.map((section, i) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                      {section.id === 'manifesto-analysis' ? <FileSearch className="w-4 h-4 text-slate-500" /> :
                       section.id === 'radicalization-pathways' ? <Eye className="w-4 h-4 text-slate-500" /> :
                       <BookOpen className="w-4 h-4 text-slate-500" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{section.title}</h3>
                      <p className="text-xs text-slate-400 font-mono">{section.type}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-semibold font-mono px-2 py-1 rounded border whitespace-nowrap ${SENSITIVITY_COLORS[section.sensitivityLevel]}`}>
                    {section.sensitivityLevel} SENSITIVITY
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">{section.summary}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-1">Redaction Status</p>
                    <p className="text-sm text-slate-700">{section.redactionStatus}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-green-700 font-mono mb-1">Prevention Relevance</p>
                    <p className="text-sm text-green-900">{section.preventionRelevance}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 bg-slate-100 border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono mb-2">Research Annex Policy</p>
          <p className="text-sm text-slate-600 leading-relaxed">
            The Research Annex is maintained under strict editorial controls. Content is reviewed by the RSR INDEX editorial team
            before publication. Any material that could serve operational, recruitment, or glorification functions is excluded.
            Researchers requiring access to primary source material should consult institutional repositories, court records,
            or academic databases directly.
          </p>
        </div>
      </div>
    </Layout>
  );
}
