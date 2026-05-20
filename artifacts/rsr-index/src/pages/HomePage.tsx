import { Link } from 'wouter';
import { motion } from 'framer-motion';
import {
  BookOpen, AlertTriangle, Brain, Users, Hash, Globe, Monitor,
  FolderOpen, ArrowRight, MapPin, Clock, Database, FileText,
  ShieldCheck, Scale,
} from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ideologies } from '@/data/ideologies';
import { incidents } from '@/data/incidents';
import { groups } from '@/data/groups';
import { caseFiles } from '@/data/caseFiles';
import { getTotalCounts } from '@/data/index';

const counts = getTotalCounts();

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.4 } }),
};

const WHAT_WE_TRACK = [
  { icon: Brain, label: 'Fringe Ideologies', desc: 'Philosophical to violent — documented belief systems and their real-world trajectories.', href: '/ideologies' },
  { icon: Users, label: 'Extremist Ecosystems', desc: 'Networks, organizations, and decentralized movements with documented patterns.', href: '/dossiers' },
  { icon: Monitor, label: 'Internet Subcultures', desc: 'Digital radicalization pipelines, platform migrations, and meme ecosystems.', href: '/internet-culture' },
  { icon: AlertTriangle, label: 'Incident Patterns', desc: 'Mass-casualty events, warning signs, institutional responses, and prevention lessons.', href: '/incidents' },
  { icon: Hash, label: 'Symbols & Language', desc: 'Coded dogwhistles, hate symbols, and the evolving lexicon of extremist communication.', href: '/symbols' },
  { icon: FolderOpen, label: 'Institutional Failures', desc: 'Case studies in prevention gaps, systemic failures, and missed intervention points.', href: '/case-files' },
];

const LIBRARY_CATS = [
  { label: 'Ideologies', count: counts.ideologies, href: '/ideologies', color: 'bg-orange-50 border-orange-200 text-orange-800' },
  { label: 'Groups & Networks', count: counts.groups, href: '/dossiers', color: 'bg-amber-50 border-amber-200 text-amber-800' },
  { label: 'Incidents', count: counts.incidents, href: '/incidents', color: 'bg-red-50 border-red-200 text-red-800' },
  { label: 'Symbols', count: counts.symbols, href: '/symbols', color: 'bg-purple-50 border-purple-200 text-purple-800' },
  { label: 'Internet Culture', count: counts.internetCulture, href: '/internet-culture', color: 'bg-blue-50 border-blue-200 text-blue-800' },
  { label: 'Case Files', count: counts.caseFiles, href: '/case-files', color: 'bg-slate-50 border-slate-200 text-slate-800' },
  { label: 'Platforms', count: 12, href: '/platform-watch', color: 'bg-cyan-50 border-cyan-200 text-cyan-800' },
  { label: 'Source Records', count: 30, href: '/source-vault', color: 'bg-green-50 border-green-200 text-green-800' },
];

const CLASSIFICATION_TIERS = [
  { tier: 'PHILOSOPHICAL' as const, label: 'Philosophical', desc: 'Non-violent positions. Academic study. No operational risk.' },
  { tier: 'CULTURAL_FRINGE' as const, label: 'Cultural Fringe', desc: 'Fringe internet cultures. Low direct violence risk.' },
  { tier: 'WATCH' as const, label: 'Watch', desc: 'Monitor for pipeline dynamics. May feed into extremist spaces.' },
  { tier: 'EXTREMIST' as const, label: 'Extremist', desc: 'Active extremist organizing. Significant violence risk.' },
  { tier: 'VIOLENT' as const, label: 'Violent', desc: 'Documented violence. Direct security relevance.' },
];

export function HomePage() {
  const featuredIncidents = incidents.filter(i => i.casualties.killed >= 10).slice(0, 3);
  const featuredIdeologies = ideologies
    .filter(i => i.classification === 'VIOLENT' || i.classification === 'EXTREMIST')
    .slice(0, 4);
  const featuredGroups = groups.slice(0, 3);

  return (
    <Layout>
      {/* ── HERO ── */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <p className="section-label mb-4">Public Research Library</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4 leading-tight">
              RSR <span className="text-green-800">INDEX</span>
            </h1>
            <p className="text-xl text-slate-500 font-light mb-6 max-w-2xl leading-relaxed">
              Fringe Ideology &nbsp;·&nbsp; Incident Intelligence &nbsp;·&nbsp; Digital Ecosystems
            </p>
            <p className="text-base text-slate-600 max-w-3xl leading-relaxed mb-10">
              RSR INDEX is a public research library documenting fringe ideologies, extremist ecosystems, internet
              subcultures, mass-casualty incidents, and institutional warning signs using sourced, victim-centered,
              non-glorifying methodology.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/library">
                <button className="flex items-center gap-2 bg-green-800 hover:bg-green-900 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition-colors shadow-sm" data-testid="button-browse-library">
                  <BookOpen className="w-4 h-4" />
                  Browse the Library
                </button>
              </Link>
              <Link href="/incidents">
                <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg px-5 py-2.5 text-sm border border-slate-300 transition-colors" data-testid="button-incident-intelligence">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  Explore Incident Intelligence
                </button>
              </Link>
              <Link href="/methodology">
                <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg px-5 py-2.5 text-sm border border-slate-300 transition-colors">
                  <FileText className="w-4 h-4 text-slate-500" />
                  Read the Methodology
                </button>
              </Link>
            </div>
            <p className="mt-5">
              <Link href="/research-annex">
                <span className="text-sm text-slate-400 hover:text-green-800 underline underline-offset-4 transition-colors cursor-pointer">
                  Enter Research Annex &rarr;
                </span>
              </Link>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-3 sm:grid-cols-6 divide-x divide-slate-200">
            {[
              { label: 'Total Entries', value: counts.total },
              { label: 'Incidents', value: counts.incidents },
              { label: 'Ideologies', value: counts.ideologies },
              { label: 'Groups', value: counts.groups },
              { label: 'Symbols', value: counts.symbols },
              { label: 'Case Files', value: counts.caseFiles },
            ].map(({ label, value }) => (
              <div key={label} className="px-4 py-4 text-center">
                <div className="text-2xl font-bold text-slate-900 tabular-nums">{value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE TRACK ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-8">
          <p className="section-label mb-2">What We Track</p>
          <h2 className="text-2xl font-bold text-slate-900">Six domains of documented research</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHAT_WE_TRACK.map(({ icon: Icon, label, desc, href }, i) => (
            <motion.div key={label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <Link href={href}>
                <div className="group bg-white border border-slate-200 rounded-xl p-5 hover:border-green-300 hover:shadow-sm transition-all cursor-pointer h-full">
                  <div className="w-9 h-9 rounded-lg bg-green-50 border border-green-200 flex items-center justify-center mb-3 group-hover:bg-green-100 transition-colors">
                    <Icon className="w-4.5 h-4.5 text-green-800" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1.5 group-hover:text-green-800 transition-colors">{label}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURED RESEARCH: Incidents ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="section-label mb-2">Incident Intelligence</p>
              <h2 className="text-2xl font-bold text-slate-900">High-impact documented incidents</h2>
            </div>
            <Link href="/incidents">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-900 transition-colors cursor-pointer">
                View all <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredIncidents.map((inc, i) => (
              <motion.div key={inc.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link href="/incidents">
                  <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer h-full flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <ClassificationBadge classification={inc.classification} size="sm" />
                      <span className="text-xs font-mono text-slate-400">{inc.date}</span>
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2 leading-snug">{inc.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1 line-clamp-3">{inc.summary}</p>
                    <div className="flex items-center gap-4 pt-3 border-t border-slate-100">
                      <span className="text-sm font-semibold text-red-700">{inc.casualties.killed} killed</span>
                      <span className="text-sm text-amber-600">{inc.casualties.injured} injured</span>
                      <span className="text-xs text-slate-400 font-mono ml-auto">{inc.sourceCount} sources</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3">
            <Link href="/map">
              <button className="flex items-center gap-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-medium rounded-lg px-4 py-2 text-sm transition-colors">
                <MapPin className="w-4 h-4 text-red-500" />
                Open Incident Map
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED RESEARCH: Ideologies ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="section-label mb-2">Ideology Archive</p>
            <h2 className="text-2xl font-bold text-slate-900">Documented extremist ideologies</h2>
          </div>
          <Link href="/ideologies">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-900 transition-colors cursor-pointer">
              View all <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredIdeologies.map((ide, i) => (
            <motion.div key={ide.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-300 hover:shadow-sm transition-all h-full flex flex-col">
                <div className="mb-3">
                  <ClassificationBadge classification={ide.classification} size="sm" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 text-sm leading-snug">{ide.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed flex-1 line-clamp-4">{ide.summary}</p>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                  {ide.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[10px] font-mono bg-slate-100 text-slate-500 rounded px-1.5 py-0.5">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── LIBRARY CATEGORIES ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="section-label mb-2">Library</p>
            <h2 className="text-2xl font-bold text-slate-900">Browse all research categories</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {LIBRARY_CATS.map(({ label, count, href, color }) => (
              <Link key={href} href={href}>
                <div className={`border rounded-xl p-4 cursor-pointer hover:shadow-sm transition-all ${color}`}>
                  <div className="text-2xl font-bold tabular-nums mb-1">{count}</div>
                  <div className="text-sm font-medium">{label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── METHODOLOGY BANNER ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-green-900 text-white rounded-2xl p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
          <div className="relative max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-green-300" />
              <p className="text-xs font-semibold uppercase tracking-widest text-green-300 font-mono">Editorial Policy</p>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">
              Every entry is classified, sourced, confidence-scored, and reviewed under a no-glorification editorial policy.
            </h2>
            <p className="text-green-200 text-sm leading-relaxed mb-6">
              RSR INDEX cross-references government records, academic research, court documents, and investigative journalism.
              All entries carry classification tiers, verification status, and confidence scores. Nothing is published unreviewed.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/methodology">
                <button className="flex items-center gap-2 bg-white text-green-900 font-semibold rounded-lg px-4 py-2 text-sm hover:bg-green-50 transition-colors">
                  <FileText className="w-4 h-4" />
                  Read the Methodology
                </button>
              </Link>
              <Link href="/ethics">
                <button className="flex items-center gap-2 bg-green-800 border border-green-600 text-white font-semibold rounded-lg px-4 py-2 text-sm hover:bg-green-700 transition-colors">
                  <Scale className="w-4 h-4" />
                  Ethics & Safety Policy
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLASSIFICATION GUIDE ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="section-label mb-2">Classification System</p>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Five-tier risk classification</h2>
            <p className="text-slate-500 text-sm max-w-2xl">
              Classification describes the documented risk profile of an ecosystem, rhetoric pattern, group, or incident — not every individual adherent.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {CLASSIFICATION_TIERS.map(({ tier, label, desc }) => (
              <div key={tier} className="bg-white border border-slate-200 rounded-xl p-4">
                <div className="mb-3">
                  <ClassificationBadge classification={tier} size="md" />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GROUP DOSSIERS PREVIEW ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="section-label mb-2">Group Dossiers</p>
            <h2 className="text-2xl font-bold text-slate-900">Documented networks and organizations</h2>
          </div>
          <Link href="/dossiers">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-900 transition-colors cursor-pointer">
              View all <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredGroups.map((grp, i) => (
            <motion.div key={grp.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-sm transition-all h-full flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <ClassificationBadge classification={grp.classification} size="sm" />
                  <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                    grp.status === 'ACTIVE' ? 'bg-red-50 text-red-700 border border-red-200' :
                    grp.status === 'MONITORED' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                    'bg-slate-50 text-slate-500 border border-slate-200'
                  }`}>{grp.status}</span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 leading-snug">{grp.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed flex-1 line-clamp-3">{grp.summary}</p>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-xs text-slate-400">{grp.category}</span>
                  <span className="text-xs font-mono text-slate-400 ml-auto">{grp.sourceCount} src</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── RESEARCH ANNEX PREVIEW ── */}
      <section className="bg-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-4 h-4 text-slate-400" />
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Research Annex</p>
              </div>
              <h2 className="text-xl font-bold mb-2">Controlled analysis of sensitive source material</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Sensitive source material is handled through a controlled research annex with contextual analysis,
                redaction rules, and no manifesto distribution. Access requires acknowledging the research purpose.
              </p>
            </div>
            <Link href="/research-annex">
              <button className="flex items-center gap-2 bg-slate-700 border border-slate-600 hover:bg-slate-600 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition-colors whitespace-nowrap">
                Enter Research Annex
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CASE FILES ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="section-label mb-2">Case Files</p>
            <h2 className="text-2xl font-bold text-slate-900">Investigative research files</h2>
          </div>
          <Link href="/case-files">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-900 transition-colors cursor-pointer">
              View all <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {caseFiles.slice(0, 4).map((cf, i) => (
            <motion.div key={cf.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <Link href={`/case-files/${cf.id}`}>
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-green-300 hover:shadow-sm transition-all cursor-pointer flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <ClassificationBadge classification={cf.classification} size="sm" />
                    <span className="text-xs font-mono text-slate-400">{cf.publishedDate}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 leading-snug mb-1">{cf.title}</h3>
                    <p className="text-xs text-slate-500 italic">{cf.subtitle}</p>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{cf.summary}</p>
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                    {cf.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-[10px] font-mono bg-slate-100 text-slate-500 rounded px-1.5 py-0.5">{tag}</span>
                    ))}
                    <span className="text-xs font-mono text-slate-400 ml-auto">{cf.sourceCount} sources</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE STRIP ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="section-label mb-2">Timeline</p>
              <h2 className="text-xl font-bold text-slate-900">Chronological research archive</h2>
            </div>
            <Link href="/timeline">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-900 transition-colors cursor-pointer">
                Full Timeline <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
          <div className="relative overflow-x-auto">
            <div className="flex items-center gap-0 min-w-max">
              {[1995, 1999, 2003, 2007, 2011, 2014, 2017, 2019, 2021, 2023, 2024].map((year, i, arr) => (
                <div key={year} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-700 border-2 border-green-200" />
                    <span className="font-mono text-xs text-slate-400 mt-1.5 whitespace-nowrap">{year}</span>
                  </div>
                  {i < arr.length - 1 && <div className="w-12 h-px bg-slate-300 mx-1" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
