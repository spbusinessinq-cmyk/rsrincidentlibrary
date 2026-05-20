import { useState } from 'react';
import { Network } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ideologies } from '@/data/ideologies';
import type { Classification } from '@/data/types';

const NODE_COLORS: Record<Classification, string> = {
  PHILOSOPHICAL: '#64748b',
  CULTURAL_FRINGE: '#3b82f6',
  WATCH: '#d97706',
  EXTREMIST: '#ea580c',
  VIOLENT: '#dc2626',
};

const PIPELINES = [
  {
    id: 'far-right',
    label: 'Far-Right Radicalization Pipeline',
    stages: [
      { label: 'Mainstream Conservative Content', color: '#64748b' },
      { label: 'Politically Incorrect Humor', color: '#3b82f6' },
      { label: 'Manosphere / Dissident Right', color: '#d97706' },
      { label: 'White Nationalist Ideology', color: '#ea580c' },
      { label: 'Accelerationist / Race-War Doctrine', color: '#dc2626' },
    ],
  },
  {
    id: 'incel',
    label: 'Incel Radicalization Pipeline',
    stages: [
      { label: 'Male Self-Improvement Content', color: '#64748b' },
      { label: "Men's Rights / MGTOW", color: '#3b82f6' },
      { label: 'Blackpill Philosophy', color: '#d97706' },
      { label: 'Incel Community Forums', color: '#ea580c' },
      { label: 'Violent Incel Ideology / Attacker Glorification', color: '#dc2626' },
    ],
  },
  {
    id: 'conspiracy',
    label: 'Conspiracy Radicalization Pipeline',
    stages: [
      { label: 'Mainstream Skepticism / Populism', color: '#64748b' },
      { label: 'Alternative Media Consumption', color: '#3b82f6' },
      { label: 'Specific Conspiracy Adoption (QAnon etc)', color: '#d97706' },
      { label: 'Institutional Rejection / Anti-Government', color: '#ea580c' },
      { label: 'Militia / Domestic Terrorism Planning', color: '#dc2626' },
    ],
  },
];

const ECOSYSTEM_NODES = [
  { id: 'accelerationism', label: 'Accelerationism', cls: 'VIOLENT' as Classification, x: 50, y: 20 },
  { id: 'neo-fascism', label: 'Neo-Fascism', cls: 'EXTREMIST' as Classification, x: 20, y: 40 },
  { id: 'race-war', label: 'Race-War Doctrine', cls: 'VIOLENT' as Classification, x: 80, y: 40 },
  { id: 'great-replacement', label: 'Great Replacement', cls: 'VIOLENT' as Classification, x: 35, y: 65 },
  { id: 'chan-culture', label: 'Chan Culture', cls: 'WATCH' as Classification, x: 65, y: 65 },
  { id: 'incel', label: 'Incel Ideology', cls: 'VIOLENT' as Classification, x: 15, y: 82 },
  { id: 'blackpill', label: 'Blackpill', cls: 'WATCH' as Classification, x: 45, y: 85 },
  { id: 'conspiracy', label: 'Conspiracy Ecosystems', cls: 'WATCH' as Classification, x: 75, y: 82 },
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
        badge="Networks & Ecosystems"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Ecosystem Map */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">Ideological Ecosystem Map</h2>
          <div className="bg-white border border-slate-200 rounded-2xl p-6" style={{ minHeight: 340 }}>
            <svg width="100%" height="300" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="overflow-visible">
              {/* Edges */}
              {ECOSYSTEM_EDGES.map(([from, to], i) => {
                const a = ECOSYSTEM_NODES.find(n => n.id === from)!;
                const b = ECOSYSTEM_NODES.find(n => n.id === to)!;
                return (
                  <line
                    key={i}
                    x1={`${a.x}%`} y1={`${a.y}%`}
                    x2={`${b.x}%`} y2={`${b.y}%`}
                    stroke="#cbd5e1"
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
                    fillOpacity="0.9"
                  />
                  <text
                    x={`${node.x}%`}
                    y={`${node.y + 5}%`}
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="2.5"
                    fontFamily="system-ui, sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
            <div className="flex flex-wrap gap-3 mt-2 pt-4 border-t border-slate-100">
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
          <h2 className="text-lg font-bold text-slate-900 mb-4">Radicalization Pipeline Analysis</h2>
          <div className="flex gap-2 mb-4 flex-wrap">
            {PIPELINES.map(p => (
              <button
                key={p.id}
                onClick={() => setActivePipeline(p.id)}
                className={`text-xs px-4 py-2 rounded-full border transition-colors font-medium ${
                  activePipeline === p.id
                    ? 'bg-green-800 text-white border-green-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
                data-testid={`pipeline-${p.id}`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-slate-700 mb-6">{pipeline.label}</h3>
            <div className="flex flex-col sm:flex-row items-stretch gap-2">
              {pipeline.stages.map((stage, i) => (
                <div key={i} className="flex flex-col sm:flex-row items-center gap-2 flex-1">
                  <div
                    className="w-full flex-1 p-3 rounded-xl border text-center"
                    style={{ borderColor: `${stage.color}44`, background: `${stage.color}0f` }}
                    data-testid={`pipeline-stage-${i}`}
                  >
                    <p className="text-xs font-medium leading-snug" style={{ color: stage.color }}>
                      {stage.label}
                    </p>
                  </div>
                  {i < pipeline.stages.length - 1 && (
                    <span className="text-slate-400 rotate-90 sm:rotate-0 text-lg font-mono">→</span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-4 italic">
              Pipeline stages are schematic representations based on documented radicalization research. Individual pathways vary.
            </p>
          </div>
        </section>

        {/* Platform Migration */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">Platform Migration Flow</h2>
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {[
                { label: 'Mainstream Platforms', platforms: ['Twitter', 'Facebook', 'YouTube', 'Reddit'], color: '#3b82f6' },
                { label: 'Moderation-Light Alternatives', platforms: ['Gab', 'Parler', 'Rumble', 'Odysee'], color: '#d97706' },
                { label: 'Fringe Infrastructure', platforms: ['Telegram', '4chan', 'Discord (private)'], color: '#ea580c' },
                { label: 'Dark Web / Encrypted', platforms: ['.onion sites', 'Matrix', 'Briar', 'Signal groups'], color: '#dc2626' },
              ].map((tier, i) => (
                <div key={i} className="relative">
                  <div
                    className="p-4 rounded-xl border h-full"
                    style={{ borderColor: `${tier.color}33`, background: `${tier.color}08` }}
                  >
                    <p className="text-xs font-bold mb-2" style={{ color: tier.color }}>{tier.label}</p>
                    <ul className="space-y-1">
                      {tier.platforms.map(p => (
                        <li key={p} className="text-xs text-slate-600">{p}</li>
                      ))}
                    </ul>
                  </div>
                  {i < 3 && (
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-400 text-sm hidden sm:block font-mono">→</div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-4 italic">
              Communities migrate as moderation increases. Each migration reduces mainstream reach but concentrates committed core members.
            </p>
          </div>
        </section>

        {/* Cross-pollination */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">Ideological Cross-Pollination</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ideologies.filter(ide => ide.relatedIds.length > 2).slice(0, 6).map(ide => (
              <div key={ide.id} className="bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <ClassificationBadge classification={ide.classification} />
                  <span className="text-sm font-semibold text-slate-900">{ide.title}</span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono mb-2 uppercase tracking-wide">Connected ideologies</p>
                <div className="flex flex-wrap gap-1">
                  {ide.relatedIds.map(rid => {
                    const related = ideologies.find(i => i.id === rid);
                    if (!related) return null;
                    return (
                      <span key={rid} className="font-mono text-[9px] text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">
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
