import { Link } from 'wouter';
import { ChevronRight } from 'lucide-react';
import { ClassificationBadge } from './ClassificationBadge';
import { VerificationBadge } from './VerificationBadge';
import { ConfidenceScore } from './ConfidenceScore';
import { SourceCountBadge } from './SourceCountBadge';
import type { Classification, VerificationStatus } from '@/data/types';

interface Props {
  id: string;
  title: string;
  summary: string;
  classification: Classification;
  verificationStatus?: VerificationStatus;
  confidenceScore?: number;
  sourceCount?: number;
  tags?: string[];
  type: string;
  href?: string;
  extra?: React.ReactNode;
}

export function DossierCard({
  id,
  title,
  summary,
  classification,
  verificationStatus,
  confidenceScore,
  sourceCount,
  tags,
  type,
  href,
  extra,
}: Props) {
  const linkTarget = href || `/entry/${id}`;

  return (
    <Link href={linkTarget}>
      <div
        className="group relative bg-[#0f1117] border border-white/[0.06] hover:border-emerald-500/30 rounded-sm p-4 cursor-pointer transition-all duration-200 hover:bg-white/[0.02]"
        data-testid={`card-${type}-${id}`}
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <ClassificationBadge classification={classification} />
              <span className="font-mono text-[10px] text-slate-600 uppercase tracking-wider">{type}</span>
            </div>
            <h3 className="text-sm font-semibold text-slate-100 group-hover:text-emerald-400 transition-colors leading-tight">
              {title}
            </h3>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-500 shrink-0 transition-colors mt-0.5" />
        </div>

        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-3">{summary}</p>

        <div className="flex items-center gap-3 flex-wrap">
          {verificationStatus && <VerificationBadge status={verificationStatus} />}
          {confidenceScore !== undefined && <ConfidenceScore score={confidenceScore} />}
          {sourceCount !== undefined && <SourceCountBadge count={sourceCount} />}
        </div>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {tags.slice(0, 4).map(tag => (
              <span
                key={tag}
                className="font-mono text-[9px] text-slate-600 bg-white/[0.03] border border-white/[0.05] px-1.5 py-0.5 rounded-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {extra}
      </div>
    </Link>
  );
}
