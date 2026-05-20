import { useState, useMemo } from 'react';
import { Link } from 'wouter';
import { FolderOpen, ArrowRight, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { PageHeader } from '@/components/shared/PageHeader';
import { ClassificationBadge } from '@/components/shared/ClassificationBadge';
import { ConfidenceScore } from '@/components/shared/ConfidenceScore';
import { SourceCountBadge } from '@/components/shared/SourceCountBadge';
import { caseFiles } from '@/data/caseFiles';

export function CaseFiles() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() =>
    caseFiles.filter(cf =>
      !search ||
      cf.title.toLowerCase().includes(search.toLowerCase()) ||
      cf.summary.toLowerCase().includes(search.toLowerCase()) ||
      cf.tags.some(t => t.includes(search.toLowerCase()))
    ),
    [search]
  );

  return (
    <Layout>
      <PageHeader
        icon={FolderOpen}
        title="Case Files"
        subtitle={`${caseFiles.length} investigative research documents — in-depth analytical reports`}
        badge="Case Files"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search case files..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors bg-white"
            data-testid="input-casefile-search"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((cf, i) => (
            <motion.div
              key={cf.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/case-files/${cf.id}`}>
                <div
                  className="group bg-white border border-slate-200 hover:border-green-300 hover:shadow-sm rounded-xl p-5 cursor-pointer transition-all h-full flex flex-col"
                  data-testid={`casefile-card-${cf.id}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <ClassificationBadge classification={cf.classification} />
                        <span className="text-[10px] text-slate-400 font-mono">{cf.publishedDate}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-green-800 transition-colors mb-1 leading-snug">
                        {cf.title}
                      </h3>
                      <p className="text-xs text-slate-500 italic">{cf.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-green-700 shrink-0 mt-1 transition-colors" />
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed mb-4 flex-1">{cf.summary}</p>

                  <div className="border-t border-slate-100 pt-3">
                    <p className="text-[10px] text-slate-400 font-mono mb-2 uppercase tracking-wide">Key Findings</p>
                    <ul className="space-y-1">
                      {cf.keyFindings.slice(0, 2).map((f, fi) => (
                        <li key={fi} className="text-xs text-slate-600 flex items-start gap-1.5">
                          <span className="text-green-700 shrink-0 font-semibold mt-0.5">{fi + 1}.</span> {f}
                        </li>
                      ))}
                      {cf.keyFindings.length > 2 && (
                        <li className="text-xs text-slate-400 font-mono">+{cf.keyFindings.length - 2} more</li>
                      )}
                    </ul>
                  </div>

                  <div className="flex items-center gap-3 mt-3">
                    <ConfidenceScore score={cf.confidenceScore} />
                    <SourceCountBadge count={cf.sourceCount} />
                  </div>

                  <div className="flex flex-wrap gap-1 mt-2">
                    {cf.tags.slice(0, 4).map(tag => (
                      <span key={tag} className="font-mono text-[9px] text-slate-500 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-slate-400">No case files match your search.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
