import { useState, useMemo } from 'react';
import { Link } from 'wouter';
import { FolderOpen, ArrowRight } from 'lucide-react';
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
        badge="RSR INDEX / CASE FILES"
      />

      <div className="p-6">
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search case files..."
          className="w-full bg-[#0f1117] border border-white/[0.08] rounded-sm px-3 py-2 text-sm font-mono text-slate-200 placeholder:text-slate-600 outline-none focus:border-emerald-500/40 mb-6"
          data-testid="input-casefile-search"
        />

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
                  className="group bg-[#0f1117] border border-white/[0.06] hover:border-emerald-500/30 rounded-sm p-5 cursor-pointer transition-all hover:bg-white/[0.02]"
                  data-testid={`casefile-card-${cf.id}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <ClassificationBadge classification={cf.classification} />
                        <span className="font-mono text-[9px] text-slate-600">{cf.publishedDate}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-100 group-hover:text-emerald-400 transition-colors mb-1">
                        {cf.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono">{cf.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-500 shrink-0 mt-1 transition-colors" />
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{cf.summary}</p>

                  <div className="border-t border-white/[0.04] pt-3">
                    <p className="font-mono text-[9px] text-slate-600 mb-2">KEY FINDINGS</p>
                    <ul className="space-y-1">
                      {cf.keyFindings.slice(0, 2).map((f, fi) => (
                        <li key={fi} className="font-mono text-[9px] text-slate-500 flex items-start gap-1">
                          <span className="text-emerald-700 shrink-0 mt-0.5">{fi + 1}.</span> {f}
                        </li>
                      ))}
                      {cf.keyFindings.length > 2 && (
                        <li className="font-mono text-[9px] text-slate-700">+{cf.keyFindings.length - 2} more findings</li>
                      )}
                    </ul>
                  </div>

                  <div className="flex items-center gap-3 mt-3">
                    <ConfidenceScore score={cf.confidenceScore} />
                    <SourceCountBadge count={cf.sourceCount} />
                  </div>

                  <div className="flex flex-wrap gap-1 mt-2">
                    {cf.tags.slice(0, 4).map(tag => (
                      <span key={tag} className="font-mono text-[8px] text-slate-600 bg-white/[0.02] border border-white/[0.04] px-1.5 py-0.5 rounded-sm">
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
            <p className="font-mono text-xs text-slate-600">NO CASE FILES MATCH SEARCH</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
