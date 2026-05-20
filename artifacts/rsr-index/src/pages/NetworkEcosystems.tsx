import { useState } from 'react';
import { Network } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ideologies } from '@/data/ideologies';
import { groups } from '@/data/groups';
import type { Classification } from '@/data/types';

const NODE_COLORS: Record<Classification, string> = {
  PHILOSOPHICAL: '#64748b',
  CULTURAL_FRINGE: '#3b82f6',
  WATCH: '#f59e0b',
  EXTREMIST: '#f97316',
  VIOLENT: '#ef4444',
};

const PIPELINES = [
  {
    id: 'far-right',
    label: 'Far-Right Radicalization Pipeline',
    stages: [
      { label: 'Mainstream Conservative Content', color: '#64748b' },
      { label: 'Politically Incorrect Humor', color: '#3b82f6' },
      { label: 'Manosphere / Dissident Right', color: '#f59e0b' },
      { label: 'White Nationalist Ideology', color: '#f97316' },
      { label: 'Accelerationist / Race-War Doctrine', color: '#ef4444' },
    ],
  },
  {
    id: 'incel',
    label: 'Incel Radicalization Pipeline',
    stages: [
      { label: 'Male Self-Improvement Content', color: '#64748b' },
      { label: 'Men\'s Rights / MGTOW', color: '#3b82f6' },
      { label: 'Blackpill Philosophy', color: '#f59e0b' },
      { label: 'Incel Community Forums', color: '#f97316' },
      { label: 'Violent Incel Ideology / Attacker Glorification', color: '#ef4444' },
    ],
  },
  {
    id: 'conspiracy',
    label: 'Conspiracy Radicalization Pipeline',
    stages: [
      { label: 'Mainstream Skepticism / Populism', color: '#64748b' },
      { label: 'Alternative Media Consumption', color: '#3b82f6' },
      { label: 'Specific Conspiracy Adoption (QAnon etc)', color: '#f59e0b' },
      { label: 'Institutional Rejection / Anti-Government', color: '#f97316' },
      { label: 'Militia / Domestic Terrorism Planning', color: '#ef4444' },
    ],
  },
];

const ECOSYSTEM_NODES = [
  { id: 'accelerationism', label: 'Accelerationism', type: 'ideology', cls: 'VIOLENT' as Classification, x: 50, y: 20 },
  { id: 'neo-fascism', label: 'Neo-Fascism', type: 'ideology', cls: 'EXTREMIST' as Classification, x: 20, y: 40 },
  { id: 'race-war', label: 'Race-War Doctrine', type: 'ideology', cls: 'VIOLENT' as Classification, x: 80, y: 40 },
  { id: 'great-replacement', label: 'Great Replacement', type: 'ideology', cls: 'VIOLENT' as Classification, x: 35, y: 65 },
  { id: 'chan-culture', label: 'Chan Culture', type: 'culture', cls: 'WATCH' as Classification, x: 65, y: 65 },
  { id: 'incel', label: 'Incel Ideology', type: 'ideology', cls: 'VIOLENT' as Classification, x: 15, y: 80 },
  { id: 'blackpill', label: 'Blackpill', type: 'ideology', cls: 'WATCH' as Classification, x: 45, y: 85 },
  { id: 'conspiracy', label: 'Conspiracy Ecosystems', type: 'culture', cls: 'WATCH' as Classification, x: 75, y: 80 },
];

const ECOSYSTEM_EDGES = [
  ['accelerationism', 'neo-fascism'],
  ['accelerationism', 'race-war'],
  ['neo-fascism', 'great-replacement'],
  ['race-war', 'great-replacement'],
  ['chan-culture', 'accelerationism'],
  ['chan-culture', 'incel'],
  ['incel', 'blackpill'],
  ['conspiracy', 'chan-culture'],
  ['conspiracy', 'accelerationism'],
];

export function NetworkEcosystems() {
  const [activePipeline, setActivePipeline] = useState('far-right');
  const pipeline = PIPELINES.find(p => p.id === activePipeline)!;

  return (
    <Layout>
      <PageHeader
        icon={Network}
        title="Network Ecosystems"
        subtitle="Ideological relationship maps, radicalization pipelines, and ecosystem overlaps"
        badge="RSR INDEX / NETWORKS"
      />

      <div className="p-6 space-y-8">
        {/* Ecosystem Map */}
        <section>
          <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-4">IDEOLOGICAL ECOSYSTEM MAP</h2>
          <div className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-4" style={{ minHeight: 320 }}>
            <svg width="100%" height="320" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="overflow-visible">
              {/* Edges */}
              {ECOSYSTEM_EDGES.map(([from, to], i) => {
                const a = ECOSYSTEM_NODES.find(n => n.id === from)!;
                const b = ECOSYSTEM_NODES.find(n => n.id === to)!;
                return (
                  <line
                    key={i}
                    x1={`${a.x}%`} y1={`${a.y}%`}
                    x2={`${b.x}%`} y2={`${b.y}%`}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="0.5"
                  />
                );
              })}
              {/* Nodes */}
              {ECOSYSTEM_NODES.map(node => (
                <g key={node.id}>
                  <circle
                    cx={`${node.x}%`}
                    cy={`${node.y}%`}
                    r="3"
                    fill={NODE_COLORS[node.cls]}
                    fillOpacity="0.8"
                  />
                  <text
                    x={`${node.x}%`}
                    y={`${node.y + 5}%`}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="2.5"
                    fontFamily="'IBM Plex Mono', monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
            <div className="flex flex-wrap gap-3 mt-2">
              {(['PHILOSOPHICAL', 'CULTURAL_FRINGE', 'WATCH', 'EXTREMIST', 'VIOLENT'] as Classification[]).map(cls => (
                <div key={cls} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: NODE_COLORS[cls] }} />
                  <ClassificationBadge classification={cls} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pipeline Visualizations */}
        <section>
          <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-4">RADICALIZATION PIPELINE ANALYSIS</h2>
          <div className="flex gap-2 mb-4 flex-wrap">
            {PIPELINES.map(p => (
              <button
                key={p.id}
                onClick={() => setActivePipeline(p.id)}
                className={`font-mono text-[10px] px-3 py-1.5 rounded-sm border tracking-wider transition-colors ${activePipeline === p.id ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400' : 'border-white/[0.06] text-slate-600 hover:text-slate-400'}`}
                data-testid={`pipeline-${p.id}`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-6">
            <h3 className="font-mono text-xs text-slate-400 mb-6">{pipeline.label}</h3>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              {pipeline.stages.map((stage, i) => (
                <div key={i} className="flex flex-col sm:flex-row items-center gap-2 flex-1">
                  <div
                    className="w-full sm:w-auto flex-1 p-3 rounded-sm border text-center"
                    style={{ borderColor: `${stage.color}33`, background: `${stage.color}11` }}
                    data-testid={`pipeline-stage-${i}`}
                  >
                    <p className="font-mono text-[10px] leading-tight" style={{ color: stage.color }}>
                      {stage.label}
                    </p>
                  </div>
                  {i < pipeline.stages.length - 1 && (
                    <div className="text-slate-700 rotate-90 sm:rotate-0 text-lg font-mono">→</div>
                  )}
                </div>
              ))}
            </div>
            <p className="font-mono text-[9px] text-slate-700 mt-4">
              * Pipeline stages are schematic representations based on documented radicalization research. Individual pathways vary.
            </p>
          </div>
        </section>

        {/* Platform Migration */}
        <section>
          <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-4">PLATFORM MIGRATION FLOW</h2>
          <div className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-6">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {[
                { label: 'Mainstream Platforms', platforms: ['Twitter', 'Facebook', 'YouTube', 'Reddit'], color: '#3b82f6' },
                { label: 'Moderation-Light Alternatives', platforms: ['Gab', 'Parler', 'Rumble', 'Odysee'], color: '#f59e0b' },
                { label: 'Fringe Infrastructure', platforms: ['Telegram', '4chan', 'Discord (private)'], color: '#f97316' },
                { label: 'Dark Web / Encrypted', platforms: ['.onion sites', 'Matrix', 'Briar', 'Signal groups'], color: '#ef4444' },
              ].map((tier, i) => (
                <div key={i} className="relative">
                  <div
                    className="p-3 rounded-sm border h-full"
                    style={{ borderColor: `${tier.color}33`, background: `${tier.color}08` }}
                  >
                    <p className="font-mono text-[9px] font-bold mb-2" style={{ color: tier.color }}>{tier.label}</p>
                    <ul className="space-y-1">
                      {tier.platforms.map(p => (
                        <li key={p} className="font-mono text-[9px] text-slate-500">{p}</li>
                      ))}
                    </ul>
                  </div>
                  {i < 3 && (
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-600 text-sm hidden sm:block">→</div>
                  )}
                </div>
              ))}
            </div>
            <p className="font-mono text-[9px] text-slate-700 mt-4">
              Communities migrate right as moderation increases. Each migration reduces mainstream reach but concentrates committed core.
            </p>
          </div>
        </section>

        {/* Cross-pollination */}
        <section>
          <h2 className="font-['Orbitron'] text-xs font-bold text-slate-400 tracking-wider mb-4">IDEOLOGICAL CROSS-POLLINATION</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ideologies.filter(ide => ide.relatedIds.length > 2).slice(0, 6).map(ide => (
              <div key={ide.id} className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ClassificationBadge classification={ide.classification} />
                  <span className="text-xs font-semibold text-slate-300">{ide.title}</span>
                </div>
                <p className="font-mono text-[9px] text-slate-600 mb-2">CONNECTED IDEOLOGIES</p>
                <div className="flex flex-wrap gap-1">
                  {ide.relatedIds.map(rid => {
                    const related = ideologies.find(i => i.id === rid);
                    if (!related) return null;
                    return (
                      <span key={rid} className="font-mono text-[9px] text-slate-500 bg-white/[0.03] border border-white/[0.05] px-1.5 py-0.5 rounded-sm">
                        {related.title}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
