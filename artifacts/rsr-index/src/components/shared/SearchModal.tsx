import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Search, X, ArrowRight } from 'lucide-react';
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

const TYPE_COLORS: Record<string, string> = {
  ideology: 'bg-orange-50 text-orange-700',
  incident: 'bg-red-50 text-red-700',
  group: 'bg-amber-50 text-amber-700',
  symbol: 'bg-purple-50 text-purple-700',
  'internet-culture': 'bg-blue-50 text-blue-700',
  'case-file': 'bg-slate-50 text-slate-600',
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
    if (type === 'incident') return `/incidents/${id}`;
    if (type === 'ideology') return `/entry/${id}`;
    if (type === 'group') return `/dossiers/${id}`;
    if (type === 'symbol') return `/symbols/${id}`;
    if (type === 'internet-culture') return `/entry/${id}`;
    return `/entry/${id}`;
  };

  const grouped = results.reduce((acc, r) => {
    if (!acc[r.type]) acc[r.type] = [];
    acc[r.type].push(r);
    return acc;
  }, {} as Record<string, typeof results>);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      style={{ background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      data-testid="search-modal"
    >
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100">
          <Search className="w-4.5 h-4.5 text-green-800 shrink-0" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search ideologies, incidents, groups, symbols..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
            data-testid="search-input"
          />
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="max-h-[60vh] overflow-y-auto">
            {Object.entries(grouped).map(([type, items]) => (
              <div key={type}>
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-100">
                  <span className={`text-[10px] font-semibold font-mono px-2 py-0.5 rounded ${TYPE_COLORS[type] ?? 'bg-slate-50 text-slate-500'}`}>
                    {TYPE_LABELS[type] ?? type} — {items.length}
                  </span>
                </div>
                {items.map(r => (
                  <button
                    key={`${r.type}-${r.id}`}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 group"
                    data-testid={`search-result-${r.id}`}
                    onClick={() => {
                      setLocation(getHref(r.type, r.id));
                      onClose();
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <ClassificationBadge classification={r.classification as Classification} size="sm" />
                        </div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-green-800 transition-colors leading-snug">{r.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{r.summary}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-green-700 transition-colors shrink-0 mt-1" />
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}

        {query.length >= 2 && results.length === 0 && (
          <div className="px-4 py-10 text-center">
            <p className="text-sm text-slate-400">No results for &ldquo;{query}&rdquo;</p>
            <p className="text-xs text-slate-300 mt-1">Try a different search term</p>
          </div>
        )}

        {query.length < 2 && (
          <div className="px-4 py-8 text-center">
            <p className="text-xs text-slate-400">Type at least 2 characters to search across all {' '}
              <span className="font-semibold text-slate-600">ideologies, incidents, groups, symbols, and case files</span>
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50 flex items-center gap-4">
          <span className="text-[10px] text-slate-400 font-mono">ESC to close</span>
          <span className="text-[10px] text-slate-400 font-mono">↵ to navigate</span>
        </div>
      </div>
    </div>
  );
}
