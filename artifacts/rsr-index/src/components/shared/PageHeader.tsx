import type { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  badge?: string;
  children?: React.ReactNode;
}

export function PageHeader({ icon: Icon, title, subtitle, badge, children }: Props) {
  return (
    <div className="border-b border-white/[0.06] px-6 py-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-sm mt-0.5">
            <Icon className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            {badge && (
              <p className="font-mono text-[9px] text-emerald-600 tracking-widest uppercase mb-1">{badge}</p>
            )}
            <h1 className="font-['Orbitron'] text-lg font-bold text-slate-100 tracking-wide">{title}</h1>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-1 font-mono">{subtitle}</p>
            )}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
