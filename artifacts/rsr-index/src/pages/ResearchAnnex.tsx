import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import {
  ShieldAlert, BookOpen, Eye, FileSearch, AlertTriangle, Lock,
  TrendingUp, Database, MessageSquare, Layers, GitBranch, Archive,
  ChevronDown, ChevronRight
} from 'lucide-react';

type SensitivityLevel = 'HIGH' | 'MEDIUM' | 'LOW';
type MaterialType =
  | 'Analytical Summary'
  | 'Pattern Database'
  | 'Reference Database'
  | 'Cultural Analysis'
  | 'Case Analysis'
  | 'Archival Analysis';

interface AnnexPattern {
  label: string;
  description: string;
}

interface AnnexSection {
  id: string;
  title: string;
  type: MaterialType;
  sensitivityLevel: SensitivityLevel;
  redactionStatus: string;
  summary: string;
  preventionRelevance: string;
  patternsObserved: AnnexPattern[];
  keyIndicators: string[];
  relatedEntries: string[];
  sources: string[];
  lastReviewed: string;
}

const ANNEX_SECTIONS: AnnexSection[] = [
  {
    id: 'manifesto-analysis',
    title: 'Manifesto Analysis',
    type: 'Analytical Summary',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Heavily redacted — no full texts hosted',
    summary:
      'Structured analysis of the rhetorical patterns, grievance frameworks, and radicalization signals present in documented mass-casualty perpetrator writings. No full texts are hosted or distributed. Analysis is limited to prevention-relevant pattern identification.',
    preventionRelevance:
      'Warning sign identification, threat assessment indicators, radicalization stage mapping, leakage detection.',
    patternsObserved: [
      { label: 'Grievance Construction', description: 'Perpetrators systematically catalogue perceived personal failures and externalize blame onto target groups. Grievances escalate in specificity over documented writing periods.' },
      { label: 'Enemy Identification', description: 'Writings construct a clearly delineated enemy — racial, gender, religious, or political — against whom violence is framed as justified or necessary.' },
      { label: 'Martyrdom Language', description: 'Frequent use of sacrifice framing, legacy-building language, and comparisons to historical violent actors presented admiringly.' },
      { label: 'Replacement & Displacement Narratives', description: 'Great Replacement variants appear in white nationalist manifestos; analogous displacement anxieties appear across incel, eco-fascist, and religious extremist writings.' },
      { label: 'Accelerationist Framing', description: '"The system cannot be fixed" reasoning precedes explicit calls for violence to hasten societal collapse.' },
      { label: 'Fame-Seeking Signals', description: 'Explicit references to body count comparisons, media attention anticipation, and legacy consciousness.' },
      { label: 'Copycat Signaling', description: 'Direct citation of prior attackers, mimicry of format and tone, and explicit encouragement to successors.' },
    ],
    keyIndicators: [
      'Increasing specificity of target identification',
      'Explicit reference to prior mass-casualty actors',
      'Timeline language ("by [date]," "before I am stopped")',
      'Explicit body count comparisons',
      'Farewell framing directed at specific individuals',
    ],
    relatedEntries: ['Accelerationism', 'Incel Ideology', 'Great Replacement Theory'],
    sources: [
      'The Violence Project — Mass Shooter Database (Peterson & Densley, 2021)',
      'START — Mass Casualty Attack Preincident Indicators Study',
      'FBI Behavioral Analysis Unit — Making Prevention a Reality (2018)',
      'Capellan, J. — Lone Wolf? Challenges in Understanding and Preventing Extremist Violence (2015)',
    ],
    lastReviewed: 'January 2025',
  },
  {
    id: 'propaganda-patterns',
    title: 'Propaganda Pattern Analysis',
    type: 'Pattern Database',
    sensitivityLevel: 'HIGH',
    redactionStatus: 'Contextually presented — no original propaganda hosted',
    summary:
      'Systematic analysis of visual, rhetorical, and structural patterns in documented extremist propaganda. Covers white nationalist, accelerationist, jihadist, and incel propaganda ecosystems. No original propaganda is hosted, distributed, or displayed.',
    preventionRelevance:
      'Content moderation support, counter-messaging research, radicalization pathway identification, platform policy.',
    patternsObserved: [
      { label: 'Visual Repetition & Brand Consistency', description: 'Extremist movements maintain consistent visual identity (color palettes, iconography, typography) across uncoordinated producers — functioning as ambient brand reinforcement.' },
      { label: 'Identity Reinforcement', description: 'Propaganda rewards group membership, creating feedback loops of belonging and radicalization. "We" and "them" framing intensifies over successive exposure.' },
      { label: 'Dehumanization Language', description: 'Systematic replacement of human descriptors with animal, vermin, infestation, or disease metaphors — a documented precursor in genocide and mass-casualty research.' },
      { label: 'Apocalyptic Framing', description: 'Civilization-level threat narratives create urgency and justify otherwise-prohibited actions as necessary emergency measures.' },
      { label: 'Recruitment Hooks', description: 'Entry-level content uses humor, aesthetics, or shared grievances; ideology is gradually introduced through progressive exposure.' },
      { label: 'Irony as Cover', description: 'Plausible deniability ("just joking") allows extremist content to evade platform moderation and personal accountability while achieving ideological exposure.' },
      { label: 'Victimhood Inversion', description: 'The dominant group is framed as the true victim, inverting historical power relationships and justifying defensive violence.' },
    ],
    keyIndicators: [
      'Consistent visual branding across unrelated accounts',
      'Gradual ideological escalation in recommended content sequences',
      'Meme formats that carry ideological payload under humor framing',
      'Historical revisionism presented as suppressed truth',
      'In-group slang and coded references as literacy test',
    ],
    relatedEntries: ['Accelerationism', 'White Nationalist Movements', 'Propaganda Pattern Analysis'],
    sources: [
      'RAND Corporation — Truth Decay (2018)',
      'Institute for Strategic Dialogue — Digital Propaganda Research',
      'Global Network on Extremism and Technology (GNET)',
      'Moonshot CVE — Redirect Method Research',
    ],
    lastReviewed: 'February 2025',
  },
  {
    id: 'dogwhistle-database',
    title: 'Rhetoric & Dogwhistle Database',
    type: 'Reference Database',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Annotated — origin, detection guidance, no instructional context',
    summary:
      'Comprehensive reference of coded language, dogwhistles, slang, and in-group signifiers used across extremist ecosystems. Each entry includes origin, current use context, detection guidance, and platform-specific deployment patterns.',
    preventionRelevance:
      'Content moderation tooling, researcher identification, law enforcement reference, journalist backgrounding.',
    patternsObserved: [
      { label: 'Numeric Codes', description: 'Numbers substituted for letters (14 = fourteen words white nationalist slogan; 88 = Heil Hitler) allow platform evasion. Codes layer — 1488 combines both.' },
      { label: 'Euphemism Chains', description: 'Violent intentions expressed through escalating euphemism sequences ("self-defense," "population replacement," "removal") that test audience tolerance.' },
      { label: 'Historical Reference Reactivation', description: 'Obscure historical events or figures are reframed as suppressed truth — serving as in-group literacy tests and recruitment funnels.' },
      { label: 'Meme-Coded Signals', description: 'Visual symbols (Pepe variants, OK hand sign, sun wheel) carry ideological meaning legible to in-group members while appearing innocuous to outsiders.' },
      { label: 'Platform-Specific Slang', description: 'Each platform\'s ecosystem generates unique argot that migrates and evolves — chan boards → Telegram → mainstream platforms with modified terminology.' },
      { label: 'Victimhood Vocabulary', description: 'Terms like "replacement," "great reset," and "demographic change" encode specific ideological claims in apparently neutral descriptive language.' },
    ],
    keyIndicators: [
      'Combination of codes (numeric + visual + textual)',
      'Rapid adoption of new terminology after platform crackdowns',
      'Migration patterns across platforms correlated with code changes',
      'Context-dependent meaning (same term, different community, different meaning)',
    ],
    relatedEntries: ['Symbol Index', 'Meme Mutation Studies', 'Platform Watch'],
    sources: [
      'Anti-Defamation League — Hate Symbols Database',
      'Global Project Against Hate and Extremism (GPAHE)',
      'Moonshot CVE — Coded Language Research',
      'Data & Society — Media Manipulation Casebook',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'meme-mutation',
    title: 'Meme Mutation Studies',
    type: 'Cultural Analysis',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Analytically contextualized — no original extremist content displayed',
    summary:
      'Documentation of how extremist memes originate, mutate, migrate across platforms, and normalize rhetoric. Includes case studies of specific meme families and their radicalization pipeline functions. Covers the irony-to-ideology transition and aesthetic normalization.',
    preventionRelevance:
      'Platform policy, content moderation AI training, counter-narrative design, public education on radicalization aesthetics.',
    patternsObserved: [
      { label: 'Joke-to-Ideology Transition (Irony Poisoning)', description: 'Content enters through irony — presented as "just joking" — and gradually shifts toward sincere ideological expression. The ironic frame provides plausible deniability and lowers audience resistance.' },
      { label: 'Outsider-to-Insider Language Migration', description: 'Mainstream adoption of in-group terminology accelerates normalization. Terms move from fringe to mainstream faster than their ideological freight is recognized.' },
      { label: 'Meme-to-Manifesto Pipeline', description: 'Documented cases where individuals moved from meme consumption → ironic community participation → sincere radicalization → operational planning. Meme humor functioned as ideology onboarding.' },
      { label: 'Aesthetic Normalization', description: 'Extremist visual styles (retro aesthetics, specific color palettes, Nordic imagery) migrate into mainstream design, gradually desensitizing audiences to associated ideology.' },
      { label: 'Platform Cascade Dynamics', description: 'Content originates on low-moderation platforms, is packaged for mainstream distribution, achieves viral spread, and returns to originating platforms as proof of influence.' },
    ],
    keyIndicators: [
      'Humor framing on content with clear ideological payload',
      'Cross-platform mutation that strips context while retaining message',
      'Aesthetic mimicry of mainstream youth culture',
      'Velocity of meme adoption correlating with radicalization events',
    ],
    relatedEntries: ['Internet Culture', 'Chan Culture & Alt-Right Pipelines', 'Blackpill Ideology'],
    sources: [
      'Whitney Phillips — This Is Why We Can\'t Have Nice Things (2015)',
      'Ryan Milner — The World Made Meme (2016)',
      'Data & Society — Media Manipulation and Disinformation Online (2017)',
      'GNET — Meme Warfare Studies',
    ],
    lastReviewed: 'February 2025',
  },
  {
    id: 'radicalization-pathways',
    title: 'Radicalization Pathways',
    type: 'Case Analysis',
    sensitivityLevel: 'MEDIUM',
    redactionStatus: 'Victim-centered, composite case analysis — no perpetrator glorification',
    summary:
      'Composite case analysis of documented radicalization trajectories drawn from court records, academic research, and law enforcement reports. Covers online-to-offline pipelines, grievance escalation patterns, and documented intervention points. No individual perpetrators are glorified.',
    preventionRelevance:
      'Prevention program design, early intervention identification, school and community awareness, family and community bystander guidance.',
    patternsObserved: [
      { label: 'Grievance Activation', description: 'Radicalization typically begins with a genuine grievance (social isolation, employment failure, relationship breakdown, perceived discrimination) that is then ideologically interpreted.' },
      { label: 'Community Search', description: 'Individuals seek community around grievances; extremist communities provide belonging, validation, and explanatory frameworks unavailable in mainstream social environments.' },
      { label: 'Ideological Narrowing', description: 'Over time, information consumption narrows — mainstream sources are dismissed, community-approved sources monopolize information intake, and ideological framework becomes self-reinforcing.' },
      { label: 'Target Construction', description: 'Ideological framework identifies a target — racial, gender, religious, political — as responsible for personal and civilizational grievances.' },
      { label: 'Operational Fantasy Development', description: 'Violent scenarios are entertained, discussed, and planned in community contexts; operational thinking becomes normalized before any action.' },
      { label: 'Leakage', description: 'Pre-violence, individuals consistently exhibit warning signs: statements of intent, community farewell behaviors, acquisition of materials, surveillance of targets. These leakage signals are the primary intervention window.' },
    ],
    keyIndicators: [
      'Social withdrawal combined with increased online community engagement',
      'Adoption of in-group language and symbols',
      'Expressions of hopelessness combined with fatalism about the future',
      'Explicit discussion of violent scenarios (online or in person)',
      'Material acquisition patterns inconsistent with stated interests',
      'Farewell behaviors: giving away possessions, closing accounts',
    ],
    relatedEntries: ['Incel Ideology', 'Accelerationism', 'Propaganda Pattern Analysis'],
    sources: [
      'Horgan, J. — The Psychology of Terrorism (2005, 2014)',
      'McCauley & Moskalenko — Two Pyramids Model of Radicalization (2017)',
      'FBI — Making Prevention a Reality (2018)',
      'START — Profiles of Individual Radicalization in the United States (PIRUS)',
      'The Violence Project — Mass Shooter Database',
    ],
    lastReviewed: 'March 2025',
  },
  {
    id: 'historical-source',
    title: 'Historical Source Context',
    type: 'Archival Analysis',
    sensitivityLevel: 'LOW',
    redactionStatus: 'Historically framed — no operational content',
    summary:
      'Contextual analysis of historical extremist texts, movements, and rhetoric that form the intellectual lineage of contemporary violent ideologies. Covers fascism, eugenics movements, Cold War extremism, and their contemporary reactivations. Provides genealogical context for understanding modern ideology without reproducing source content.',
    preventionRelevance:
      'Educational context, ideological genealogy research, counter-narrative development, policy analysis.',
    patternsObserved: [
      { label: 'Ideological Continuity Across Eras', description: 'Contemporary extremist movements consistently reactivate historical frameworks — eugenics language, fascist aesthetics, Cold War anti-communist rhetoric — with surface-level modifications for contemporary contexts.' },
      { label: 'Historical Revisionism as Recruitment', description: '"Hidden history" narratives claiming suppression of true accounts function as recruitment tools, positioning new adherents as enlightened truth-seekers.' },
      { label: 'Laundering Through Academic Framing', description: 'Extremist ideologies present themselves as scholarly research — using academic citation formats, institutional-sounding organization names, and pseudo-empirical methodology.' },
      { label: 'Transnational Ideological Transfer', description: 'Extremist intellectual frameworks cross national boundaries — American white nationalism drew from European neo-fascism; European Identitarianism drew from American paleoconservatism.' },
    ],
    keyIndicators: [
      'Citation of discredited early-20th century race science',
      'Nostalgic framing of pre-Civil Rights or pre-WWII periods',
      'Appropriation of academic language without peer-reviewed support',
      'Transnational network connections to historical movements',
    ],
    relatedEntries: ['White Nationalist Movements', 'Neo-Fascism', 'Great Replacement Theory'],
    sources: [
      'Paxton, R. — The Anatomy of Fascism (2004)',
      'Umberto Eco — Ur-Fascism (1995)',
      'Kathleen Belew — Bring the War Home: The White Power Movement (2018)',
      'George Hawley — Making Sense of the Alt-Right (2017)',
    ],
    lastReviewed: 'January 2025',
  },
];

const ICONS: Record<string, React.ElementType> = {
  'manifesto-analysis': FileSearch,
  'propaganda-patterns': Layers,
  'dogwhistle-database': Database,
  'meme-mutation': TrendingUp,
  'radicalization-pathways': GitBranch,
  'historical-source': Archive,
};

const SENSITIVITY_STYLES: Record<SensitivityLevel, string> = {
  HIGH: 'bg-red-50 border-red-200 text-red-800',
  MEDIUM: 'bg-amber-50 border-amber-200 text-amber-800',
  LOW: 'bg-slate-100 border-slate-200 text-slate-700',
};

const TYPE_ICON_COLORS: Record<MaterialType, string> = {
  'Analytical Summary': 'bg-red-50 text-red-600',
  'Pattern Database': 'bg-amber-50 text-amber-600',
  'Reference Database': 'bg-blue-50 text-blue-600',
  'Cultural Analysis': 'bg-purple-50 text-purple-600',
  'Case Analysis': 'bg-green-50 text-green-700',
  'Archival Analysis': 'bg-slate-100 text-slate-600',
};

function AnnexCard({ section }: { section: AnnexSection }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICONS[section.id] ?? BookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#faf9f7] border border-[#d8d4cb] rounded-xl overflow-hidden"
      data-testid={`annex-section-${section.id}`}
    >
      {/* Card header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${TYPE_ICON_COLORS[section.type]}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 leading-snug">{section.title}</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{section.type}</p>
            </div>
          </div>
          <span className={`text-[10px] font-semibold font-mono px-2 py-1 rounded border whitespace-nowrap shrink-0 ${SENSITIVITY_STYLES[section.sensitivityLevel]}`}>
            {section.sensitivityLevel} SENSITIVITY
          </span>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-4">{section.summary}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-lg p-3 border border-slate-200">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-1">Redaction Status</p>
            <p className="text-sm text-slate-700">{section.redactionStatus}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3 border border-green-100">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-green-700 font-mono mb-1">Prevention Relevance</p>
            <p className="text-sm text-green-900 leading-relaxed">{section.preventionRelevance}</p>
          </div>
        </div>

        <button
          onClick={() => setExpanded(v => !v)}
          className="flex items-center gap-1.5 text-xs text-green-800 hover:text-green-900 font-semibold transition-colors"
          data-testid={`annex-expand-${section.id}`}
        >
          {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          {expanded ? 'Collapse analysis' : 'View full analysis'}
        </button>
      </div>

      {/* Expanded analysis */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="border-t border-[#d8d4cb]"
        >
          <div className="p-5 space-y-6">
            {/* Patterns observed */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-3">Documented Patterns</p>
              <div className="space-y-3">
                {section.patternsObserved.map(p => (
                  <div key={p.label} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0" />
                    <div>
                      <span className="text-sm font-semibold text-slate-800">{p.label}</span>
                      <p className="text-sm text-slate-600 leading-relaxed mt-0.5">{p.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key indicators */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-700 font-mono mb-2">Key Warning Indicators</p>
              <ul className="space-y-1.5">
                {section.keyIndicators.map(ind => (
                  <li key={ind} className="flex items-start gap-2 text-sm text-amber-900">
                    <span className="text-amber-600 mt-1 shrink-0">&#9656;</span>
                    {ind}
                  </li>
                ))}
              </ul>
            </div>

            {/* Related entries + Sources */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-2">Related Library Entries</p>
                <div className="flex flex-wrap gap-1.5">
                  {section.relatedEntries.map(e => (
                    <span key={e} className="text-[10px] font-mono bg-white border border-slate-200 text-slate-600 rounded px-2 py-1">
                      {e}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono mb-2">Sources</p>
                <ul className="space-y-1">
                  {section.sources.map(s => (
                    <li key={s} className="text-[11px] text-slate-500 leading-relaxed">{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 font-mono">Last reviewed: {section.lastReviewed}</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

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
                  prevention, education, and public-safety analysis. No full manifestos, operational instructions, or
                  recruitment material is hosted.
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
      {/* Annex header — controlled dark for archive feel */}
      <div className="bg-[#1a2233] text-white py-12 border-b border-[#2d3a52]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-4 h-4 text-slate-400" />
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">
              Research Annex — Restricted Analysis
            </p>
          </div>
          <h1 className="text-3xl font-bold mb-3 text-white">Research Annex</h1>
          <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
            Controlled analysis of extremist propaganda, manifestos, rhetoric, and radicalization material.
            All content is presented for research, prevention, and public-safety purposes only.
            No primary source material is hosted, distributed, or displayed.
          </p>

          {/* Stats strip */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-8 pt-8 border-t border-[#2d3a52]">
            {[
              { label: 'Analysis Sections', value: '6' },
              { label: 'Documented Patterns', value: '30+' },
              { label: 'Warning Indicators', value: '25+' },
              { label: 'Source Citations', value: '20+' },
              { label: 'No Full Manifestos', value: 'Policy' },
              { label: 'Last Updated', value: 'Mar 2025' },
            ].map(s => (
              <div key={s.label}>
                <p className="text-lg font-bold text-white">{s.value}</p>
                <p className="text-[10px] text-slate-400 font-mono leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Policy reminder */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <div className="text-sm text-amber-800 leading-relaxed">
            <strong>Research use only.</strong> No full manifestos. No operational instructions. No recruitment material.
            No perpetrator glorification. Each section includes redaction status, sources, and analytical framing.
            Material is drawn exclusively from peer-reviewed research, court records, government reports, and established
            civil society monitoring organizations.
          </div>
        </div>

        {/* Section grid */}
        <div className="space-y-4">
          {ANNEX_SECTIONS.map((section, i) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <AnnexCard section={section} />
            </motion.div>
          ))}
        </div>

        {/* Editorial policy */}
        <div className="mt-10 bg-slate-100 border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-slate-500" />
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Research Annex Editorial Policy</p>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            The Research Annex is maintained under strict editorial controls. All content is reviewed by the RSR INDEX editorial team
            before publication. Any material that could serve operational, recruitment, or glorification functions is excluded.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Researchers requiring access to primary source material should consult institutional repositories, court records,
            or academic databases directly. The Annex provides pattern analysis and prevention-relevant intelligence — not
            primary source hosting.
          </p>
        </div>

        {/* Return to research */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setAcknowledged(false)}
            className="text-xs text-slate-400 hover:text-slate-600 transition-colors underline underline-offset-4"
          >
            Return to caution gate
          </button>
        </div>
      </div>
    </Layout>
  );
}
