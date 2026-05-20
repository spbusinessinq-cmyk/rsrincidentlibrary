import type { Classification } from '@/data/types';

const config: Record<Classification, { label: string; className: string }> = {
  PHILOSOPHICAL: {
    label: 'Philosophical',
    className: 'bg-slate-100 text-slate-700 border border-slate-300',
  },
  CULTURAL_FRINGE: {
    label: 'Cultural Fringe',
    className: 'bg-blue-50 text-blue-800 border border-blue-200',
  },
  WATCH: {
    label: 'Watch',
    className: 'bg-amber-50 text-amber-800 border border-amber-300',
  },
  EXTREMIST: {
    label: 'Extremist',
    className: 'bg-orange-50 text-orange-800 border border-orange-300',
  },
  VIOLENT: {
    label: 'Violent',
    className: 'bg-red-50 text-red-800 border border-red-300',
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
      className={`inline-flex items-center font-mono font-semibold tracking-wide rounded-full ${className} ${
        size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
      }`}
    >
      {label}
    </span>
  );
}
