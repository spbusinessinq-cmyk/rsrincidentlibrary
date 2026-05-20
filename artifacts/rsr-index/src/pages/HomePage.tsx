import { useState } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import {
  BookOpen, AlertTriangle, Brain, Users, Hash, Clock,
  ArrowRight, Globe, Monitor, FolderOpen,
} from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { StatCard } from '@/components/shared/StatCard';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { DossierCard } from '@/components/shared/DossierCard';
import { ideologies } from '@/data/ideologies';
import { incidents } from '@/data/incidents';
import { groups } from '@/data/groups';
import { caseFiles } from '@/data/caseFiles';
import { getTotalCounts } from '@/data/index';
import type { Classification } from '@/data/types';

const counts = getTotalCounts();

const CLASSIFICATION_GUIDE = [
  { tier: 'PHILOSOPHICAL' as Classification, desc: 'Non-violent philosophical positions. Academic study. No operational risk.' },
  { tier: 'CULTURAL_FRINGE' as Classification, desc: 'Fringe internet cultures and subcultures. Low direct violence risk.' },
  { tier: 'WATCH' as Classification, desc: 'Monitor for pipeline dynamics. May feed into more extreme spaces.' },
  { tier: 'EXTREMIST' as Classification, desc: 'Active extremist organizing. Significant violence risk.' },
  { tier: 'VIOLENT' as Classification, desc: 'Documented violence. Direct security relevance. Law enforcement flagged.' },
];

const STATUS_CHIPS = [
  'SOURCE VERIFIED',
  'PUBLIC RESEARCH SYSTEM',
  'VICTIM-CENTERED',
  'NO GLORIFICATION',
  'SIGNAL ANALYSIS ACTIVE',
];

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.35 },
  }),
};

export function HomePage() {
  const [activeGuideIndex, setActiveGuideIndex] = useState<number | null>(null);

  const featuredIncidents = incidents.filter(i => i.casualties.killed >= 10).slice(0, 3);
  const featuredIdeologies = ideologies.filter(i => i.classification === 'VIOLENT' || i.classification === 'EXTREMIST').slice(0, 3);
  const featuredGroups = groups.slice(0, 3);
  const featuredCases = caseFiles.slice(0, 3);

  return (
    <Layout>
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-white/[0.06]">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 3px)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="relative px-6 py-16 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="font-mono text-[10px] text-emerald-600 tracking-widest uppercase mb-4">
              PUBLIC INTELLIGENCE RESEARCH PLATFORM
            </p>
            <h1 className="font-['Orbitron'] text-4xl sm:text-5xl font-black text-slate-100 tracking-wider mb-3">
              RSR <span className="text-emerald-400">INDEX</span>
            </h1>
            <p className="font-mono text-sm text-slate-400 mb-6 tracking-wide">
              Fringe Ideology &nbsp;&bull;&nbsp; Incident Intelligence &nbsp;&bull;&nbsp; Digital Ecosystems
            </p>
            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed mb-8">
              A professional intelligence encyclopedia documenting extremist ideologies, digital radicalization pathways,
              mass-casualty incident patterns, internet subcultures, and institutional failures. Built for researchers,
              policy analysts, threat assessment professionals, and counter-extremism practitioners.
            </p>

            {/* Status chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              {STATUS_CHIPS.map(chip => (
                <span key={chip} className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-500 bg-emerald-500/5 border border-emerald-500/20 rounded-sm px-2.5 py-1 tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {chip}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              {[
                { href: '/index-library', label: 'Enter INDEX', icon: BookOpen },
                { href: '/incident-intelligence', label: 'Incident Map', icon: AlertTriangle },
                { href: '/ideology-archive', label: 'Ideology Archive', icon: Brain },
                { href: '/case-files', label: 'Case Files', icon: FolderOpen },
              ].map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href}>
                  <button
                    className="flex items-center gap-2 bg-white/[0.04] hover:bg-emerald-500/10 border border-white/[0.08] hover:border-emerald-500/30 rounded-sm px-4 py-2 text-xs font-mono text-slate-300 hover:text-emerald-400 transition-all"
                    data-testid={`button-cta-${label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </button>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-6 border-b border-white/[0.06]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <StatCard label="Total Entries" value={counts.total} icon={Globe} />
          <StatCard label="Incidents" value={counts.incidents} icon={AlertTriangle} />
          <StatCard label="Ideologies" value={counts.ideologies} icon={Brain} />
          <StatCard label="Groups" value={counts.groups} icon={Users} />
          <StatCard label="Symbols" value={counts.symbols} icon={Hash} />
          <StatCard label="Case Files" value={counts.caseFiles} icon={FolderOpen} />
        </div>
      </div>

      <div className="px-6 py-8 space-y-10">
        {/* Featured Incidents */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-['Orbitron'] text-sm font-bold text-slate-200 tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              HIGH-IMPACT INCIDENTS
            </h2>
            <Link href="/incident-intelligence">
              <span className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1 cursor-pointer">
                VIEW ALL <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {featuredIncidents.map((inc, i) => (
              <motion.div key={inc.id} custom={i} initial="hidden" animate="visible" variants={cardVariants}>
                <DossierCard
                  id={inc.id}
                  title={inc.title}
                  summary={inc.summary}
                  classification={inc.classification}
                  verificationStatus={inc.verificationStatus}
                  confidenceScore={inc.confidenceScore}
                  sourceCount={inc.sourceCount}
                  type="incident"
                  href="/incident-intelligence"
                  extra={
                    <div className="mt-2 flex gap-3">
                      <span className="font-mono text-[10px] text-red-400">{inc.casualties.killed} killed</span>
                      <span className="font-mono text-[10px] text-amber-400">{inc.casualties.injured} injured</span>
                      <span className="font-mono text-[10px] text-slate-600">{inc.date}</span>
                    </div>
                  }
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Ideologies */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-['Orbitron'] text-sm font-bold text-slate-200 tracking-wider flex items-center gap-2">
              <Brain className="w-4 h-4 text-orange-500" />
              EXTREMIST IDEOLOGIES
            </h2>
            <Link href="/ideology-archive">
              <span className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1 cursor-pointer">
                VIEW ALL <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {featuredIdeologies.map((ide, i) => (
              <motion.div key={ide.id} custom={i} initial="hidden" animate="visible" variants={cardVariants}>
                <DossierCard
                  id={ide.id}
                  title={ide.title}
                  summary={ide.summary}
                  classification={ide.classification}
                  verificationStatus={ide.verificationStatus}
                  confidenceScore={ide.confidenceScore}
                  sourceCount={ide.sourceCount}
                  tags={ide.tags}
                  type="ideology"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Groups */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-['Orbitron'] text-sm font-bold text-slate-200 tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-500" />
              GROUP DOSSIERS
            </h2>
            <Link href="/group-dossiers">
              <span className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1 cursor-pointer">
                VIEW ALL <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {featuredGroups.map((grp, i) => (
              <motion.div key={grp.id} custom={i} initial="hidden" animate="visible" variants={cardVariants}>
                <DossierCard
                  id={grp.id}
                  title={grp.title}
                  summary={grp.summary}
                  classification={grp.classification}
                  verificationStatus={grp.verificationStatus}
                  confidenceScore={grp.confidenceScore}
                  sourceCount={grp.sourceCount}
                  tags={grp.tags}
                  type="group"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Case Files */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-['Orbitron'] text-sm font-bold text-slate-200 tracking-wider flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-blue-400" />
              INVESTIGATIVE CASE FILES
            </h2>
            <Link href="/case-files">
              <span className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1 cursor-pointer">
                VIEW ALL <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {featuredCases.map((cf, i) => (
              <motion.div key={cf.id} custom={i} initial="hidden" animate="visible" variants={cardVariants}>
                <DossierCard
                  id={cf.id}
                  title={cf.title}
                  summary={cf.summary}
                  classification={cf.classification}
                  confidenceScore={cf.confidenceScore}
                  sourceCount={cf.sourceCount}
                  tags={cf.tags}
                  type="case-file"
                  href={`/case-files/${cf.id}`}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Mini Timeline */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-['Orbitron'] text-sm font-bold text-slate-200 tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              TIMELINE SNAPSHOT
            </h2>
            <Link href="/timeline">
              <span className="font-mono text-[10px] text-emerald-600 hover:text-emerald-400 flex items-center gap-1 cursor-pointer">
                FULL TIMELINE <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
          <div className="bg-[#0f1117] border border-white/[0.06] rounded-sm px-4 py-3 overflow-x-auto">
            <div className="flex gap-6 min-w-max">
              {[1995, 2003, 2011, 2014, 2017, 2019, 2021, 2023].map(year => (
                <div key={year} className="flex flex-col items-center gap-1">
                  <span className="font-mono text-[10px] text-slate-600">{year}</span>
                  <div className="w-px h-8 bg-white/[0.06]" />
                  <div className="w-2 h-2 rounded-full bg-emerald-600" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Classification Guide */}
        <section>
          <h2 className="font-['Orbitron'] text-sm font-bold text-slate-200 tracking-wider mb-4 flex items-center gap-2">
            <Monitor className="w-4 h-4 text-slate-500" />
            RISK CLASSIFICATION SYSTEM
          </h2>
          <div className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-4">
            <p className="text-xs text-slate-500 mb-4 font-mono">
              RSR INDEX uses a five-tier risk classification system. All entries are classified at intake and reviewed on update.
            </p>
            <div className="space-y-2">
              {CLASSIFICATION_GUIDE.map((item, i) => (
                <button
                  key={item.tier}
                  className="w-full flex items-start gap-3 p-2 rounded-sm hover:bg-white/[0.02] text-left transition-colors"
                  onClick={() => setActiveGuideIndex(activeGuideIndex === i ? null : i)}
                  data-testid={`classification-guide-${item.tier.toLowerCase()}`}
                >
                  <ClassificationBadge classification={item.tier} size="md" />
                  <span className={`text-xs font-mono text-slate-400 transition-opacity ${activeGuideIndex === i ? 'opacity-100' : 'opacity-70'}`}>
                    {item.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Footer disclaimer */}
        <div className="border-t border-white/[0.04] pt-6 pb-4">
          <p className="font-mono text-[10px] text-slate-700 leading-relaxed max-w-3xl">
            RSR INDEX is a public research and education platform. All content is analytical, source-referenced, and victim-centered.
            No attacker names are glorified. No manifesto content is hosted. No tactical attack details are published.
            This platform is intended for researchers, policy analysts, educators, threat assessment professionals, and journalists.
          </p>
        </div>
      </div>
    </Layout>
  );
}
