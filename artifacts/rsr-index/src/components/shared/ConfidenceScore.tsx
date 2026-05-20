interface Props {
  score: number;
  showBar?: boolean;
}

export function ConfidenceScore({ score, showBar = true }: Props) {
  const color =
    score >= 90
      ? 'bg-emerald-500'
      : score >= 70
        ? 'bg-amber-500'
        : 'bg-red-500';

  const textColor =
    score >= 90 ? 'text-emerald-400' : score >= 70 ? 'text-amber-400' : 'text-red-400';

  return (
    <div className="flex items-center gap-2">
      {showBar && (
        <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${color}`}
            style={{ width: `${score}%` }}
          />
        </div>
      )}
      <span className={`font-mono text-[10px] font-semibold ${textColor}`}>
        {score}% CONF
      </span>
    </div>
  );
}
