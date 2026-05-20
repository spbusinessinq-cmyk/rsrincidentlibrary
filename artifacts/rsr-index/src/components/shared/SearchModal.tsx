import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Search, X } from 'lucide-react';
import { searchAll } from '@/data/index';
import { ClassificationBadge } from './ClassificationBadge';
import type { Classification } from '@/data/types';

const TYPE_LABELS: Record<string, string> = {
  ideology: 'Ideology',
  incident: 'Incident',
  group: 'Group',
  symbol: 'Symbol',
  'internet-culture': 'Internet Culture',
  'case-file': 'Case File',
};

interface Props {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ReturnType<typeof searchAll>>([]);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (query.length >= 2) {
      setResults(searchAll(query));
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!open) return null;

  const getHref = (type: string, id: string) => {
    if (type === 'case-file') return `/case-files/${id}`;
    if (type === 'incident') return `/incident-intelligence`;
    return `/entry/${id}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
      style={{ background: 'rgba(0,0,0,0.85)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      data-testid="search-modal"
    >
      <div className="w-full max-w-2xl bg-[#0f1117] border border-white/10 rounded-sm shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06]">
          <Search className="w-4 h-4 text-emerald-500 shrink-0" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search ideologies, incidents, groups, symbols..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-600 outline-none font-mono"
            data-testid="search-input"
          />
          <button onClick={onClose} className="text-slate-600 hover:text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        {results.length > 0 && (
          <div className="max-h-96 overflow-y-auto divide-y divide-white/[0.04]">
            {results.map(r => (
              <button
                key={`${r.type}-${r.id}`}
                className="w-full text-left px-4 py-3 hover:bg-white/[0.03] transition-colors"
                data-testid={`search-result-${r.id}`}
                onClick={() => {
                  setLocation(getHref(r.type, r.id));
                  onClose();
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <ClassificationBadge classification={r.classification as Classification} />
                  <span className="font-mono text-[10px] text-slate-600 uppercase">{TYPE_LABELS[r.type]}</span>
                </div>
                <div className="text-sm font-semibold text-slate-200">{r.title}</div>
                <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{r.summary}</div>
              </button>
            ))}
          </div>
        )}

        {query.length >= 2 && results.length === 0 && (
          <div className="px-4 py-8 text-center">
            <p className="font-mono text-xs text-slate-600">NO RESULTS FOR "{query.toUpperCase()}"</p>
          </div>
        )}

        {query.length < 2 && (
          <div className="px-4 py-6 text-center">
            <p className="font-mono text-xs text-slate-600">TYPE AT LEAST 2 CHARACTERS TO SEARCH</p>
          </div>
        )}
      </div>
    </div>
  );
}
