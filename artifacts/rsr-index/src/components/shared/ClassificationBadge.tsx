import type { Classification } from '@/data/types';

const config: Record<Classification, { label: string; className: string }> = {
  PHILOSOPHICAL: {
    label: 'PHILOSOPHICAL',
    className: 'bg-slate-800 text-slate-300 border border-slate-600',
  },
  CULTURAL_FRINGE: {
    label: 'CULTURAL FRINGE',
    className: 'bg-blue-900/50 text-blue-300 border border-blue-700',
  },
  WATCH: {
    label: 'WATCH',
    className: 'bg-amber-900/50 text-amber-300 border border-amber-700',
  },
  EXTREMIST: {
    label: 'EXTREMIST',
    className: 'bg-orange-900/50 text-orange-300 border border-orange-700',
  },
  VIOLENT: {
    label: 'VIOLENT / SECURITY',
    className: 'bg-red-900/50 text-red-300 border border-red-700',
  },
};

interface Props {
  classification: Classification;
  size?: 'sm' | 'md';
}

export function ClassificationBadge({ classification, size = 'sm' }: Props) {
  const { label, className } = config[classification];
  return (
    <span
      className={`inline-flex items-center font-mono font-semibold tracking-wider rounded ${className} ${
        size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-1'
      }`}
    >
      {label}
    </span>
  );
}
