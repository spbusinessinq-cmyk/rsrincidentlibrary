import type { VerificationStatus } from '@/data/types';

const config: Record<VerificationStatus, { label: string; className: string; dot: string }> = {
  VERIFIED: {
    label: 'Sourced',
    className: 'text-green-700',
    dot: 'bg-green-500',
  },
  PARTIALLY_VERIFIED: {
    label: 'Partial',
    className: 'text-amber-700',
    dot: 'bg-amber-400',
  },
  DISPUTED: {
    label: 'Disputed',
    className: 'text-red-700',
    dot: 'bg-red-500',
  },
  ARCHIVAL: {
    label: 'Archival',
    className: 'text-slate-500',
    dot: 'bg-slate-400',
  },
  UNDER_REVIEW: {
    label: 'Under Review',
    className: 'text-yellow-700',
    dot: 'bg-yellow-400',
  },
};

interface Props {
  status: VerificationStatus;
}

export function VerificationBadge({ status }: Props) {
  const { label, className, dot } = config[status];
  return (
    <span className={`inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-wide ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
