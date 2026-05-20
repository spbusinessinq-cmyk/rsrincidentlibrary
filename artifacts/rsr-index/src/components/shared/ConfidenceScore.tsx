interface Props {
  score: number;
  showBar?: boolean;
}

export function ConfidenceScore({ score, showBar = true }: Props) {
  const barColor =
    score >= 90 ? 'bg-green-600' : score >= 70 ? 'bg-amber-500' : 'bg-red-500';

  const textColor =
    score >= 90 ? 'text-green-700' : score >= 70 ? 'text-amber-700' : 'text-red-700';

  return (
    <div className="flex items-center gap-2">
      {showBar && (
        <div className="w-16 h-1 bg-slate-200 rounded-full overflow-hidden">
          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${score}%` }} />
        </div>
      )}
      <span className={`font-mono text-[10px] font-semibold ${textColor}`}>
        {score}% conf
      </span>
    </div>
  );
}
