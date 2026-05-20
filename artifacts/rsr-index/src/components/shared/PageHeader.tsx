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
    <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-50 border border-green-200 rounded-lg mt-0.5">
              <Icon className="w-5 h-5 text-green-800" />
            </div>
            <div>
              {badge && (
                <p className="text-xs font-semibold uppercase tracking-widest text-green-800 font-mono mb-1">{badge}</p>
              )}
              <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
              {subtitle && (
                <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
              )}
            </div>
          </div>
          {children && (
            <div className="flex items-center gap-2 shrink-0">
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
