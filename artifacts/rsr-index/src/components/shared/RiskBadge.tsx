const config = {
  LOW: { label: 'Low Risk', className: 'text-green-700 border-green-200 bg-green-50' },
  MEDIUM: { label: 'Medium Risk', className: 'text-amber-700 border-amber-200 bg-amber-50' },
  HIGH: { label: 'High Risk', className: 'text-orange-700 border-orange-200 bg-orange-50' },
  CRITICAL: { label: 'Critical Risk', className: 'text-red-700 border-red-200 bg-red-50' },
};

interface Props {
  level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export function RiskBadge({ level }: Props) {
  const { label, className } = config[level];
  return (
    <span className={`inline-flex items-center font-mono text-[10px] font-semibold tracking-wide border rounded-full px-2 py-0.5 ${className}`}>
      {label}
    </span>
  );
}
