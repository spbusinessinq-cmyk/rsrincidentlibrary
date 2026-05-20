import type { VerificationStatus } from '@/data/types';

const config: Record<VerificationStatus, { label: string; className: string; dot: string }> = {
  VERIFIED: {
    label: 'VERIFIED',
    className: 'text-emerald-400',
    dot: 'bg-emerald-400',
  },
  PARTIALLY_VERIFIED: {
    label: 'PARTIAL',
    className: 'text-amber-400',
    dot: 'bg-amber-400',
  },
  DISPUTED: {
    label: 'DISPUTED',
    className: 'text-red-400',
    dot: 'bg-red-400',
  },
  ARCHIVAL: {
    label: 'ARCHIVAL',
    className: 'text-slate-400',
    dot: 'bg-slate-400',
  },
  UNDER_REVIEW: {
    label: 'UNDER REVIEW',
    className: 'text-yellow-400',
    dot: 'bg-yellow-400',
  },
};

interface Props {
  status: VerificationStatus;
}

export function VerificationBadge({ status }: Props) {
  const { label, className, dot } = config[status];
  return (
    <span className={`inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-wider ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
