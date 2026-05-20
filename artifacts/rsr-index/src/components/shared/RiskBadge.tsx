const config = {
  LOW: { label: 'LOW RISK', className: 'text-emerald-400 border-emerald-800 bg-emerald-900/20' },
  MEDIUM: { label: 'MEDIUM RISK', className: 'text-amber-400 border-amber-800 bg-amber-900/20' },
  HIGH: { label: 'HIGH RISK', className: 'text-orange-400 border-orange-800 bg-orange-900/20' },
  CRITICAL: { label: 'CRITICAL RISK', className: 'text-red-400 border-red-800 bg-red-900/20' },
};

interface Props {
  level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export function RiskBadge({ level }: Props) {
  const { label, className } = config[level];
  return (
    <span className={`inline-flex items-center font-mono text-[10px] font-semibold tracking-wider border rounded px-1.5 py-0.5 ${className}`}>
      {label}
    </span>
  );
}
