import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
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
        className="group bg-white border border-slate-200 hover:border-green-300 hover:shadow-sm rounded-xl p-4 cursor-pointer transition-all duration-200 h-full flex flex-col"
        data-testid={`card-${type}-${id}`}
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <ClassificationBadge classification={classification} />
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">{type}</span>
            </div>
            <h3 className="text-sm font-semibold text-slate-900 group-hover:text-green-800 transition-colors leading-snug">
              {title}
            </h3>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-green-700 shrink-0 transition-colors mt-0.5" />
        </div>

        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-3 flex-1">{summary}</p>

        <div className="flex items-center gap-2 flex-wrap border-t border-slate-100 pt-2.5 mt-auto">
          {verificationStatus && <VerificationBadge status={verificationStatus} />}
          {confidenceScore !== undefined && <ConfidenceScore score={confidenceScore} />}
          {sourceCount !== undefined && <SourceCountBadge count={sourceCount} />}
        </div>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {tags.slice(0, 4).map(tag => (
              <span
                key={tag}
                className="font-mono text-[9px] text-slate-500 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded"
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
