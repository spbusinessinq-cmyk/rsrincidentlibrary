import { useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: number;
  icon: LucideIcon;
  suffix?: string;
}

export function StatCard({ label, value, icon: Icon, suffix = '' }: Props) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="bg-[#0f1117] border border-white/[0.06] rounded-sm p-4 flex flex-col gap-1"
      data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center gap-2 text-slate-500 mb-1">
        <Icon className="w-3.5 h-3.5 text-emerald-600" />
        <span className="font-mono text-[10px] tracking-widest uppercase">{label}</span>
      </div>
      <div className="font-mono text-2xl font-bold text-emerald-400">
        {display.toLocaleString()}
        {suffix}
      </div>
    </div>
  );
}
