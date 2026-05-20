import { FileText } from 'lucide-react';

interface Props {
  count: number;
}

export function SourceCountBadge({ count }: Props) {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
      <FileText className="w-3 h-3" />
      {count} SRC
    </span>
  );
}
