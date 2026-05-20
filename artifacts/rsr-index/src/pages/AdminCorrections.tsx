import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { Lock, ShieldAlert, Check, Archive, Trash2, Download, RefreshCw, Filter, AlertTriangle } from 'lucide-react';

const PASSCODE = '4451';
const SESSION_KEY = 'rsr_backroom_unlocked';
const STORAGE_KEY = 'rsr_corrections';

type CorrectionStatus = 'new' | 'reviewed' | 'archived';

interface Correction {
  id: string;
  name: string;
  email: string;
  entryTitle: string;
  correctionType: string;
  explanation: string;
  sourceLink: string;
  urgency?: string;
  submittedAt: string;
  status?: CorrectionStatus;
}

const TYPE_LABELS: Record<string, string> = {
  'factual-error': 'Factual Error',
  'outdated-info': 'Outdated Information',
  'source-issue': 'Source Issue',
  'classification-dispute': 'Classification Dispute',
  'missing-context': 'Missing Context',
  'other': 'Other',
};

const STATUS_STYLES: Record<CorrectionStatus, string> = {
  new: 'bg-blue-50 text-blue-800 border-blue-200',
  reviewed: 'bg-green-50 text-green-800 border-green-200',
  archived: 'bg-slate-100 text-slate-600 border-slate-200',
};

function PasscodeGate({ onUnlock }: { onUnlock: () => void }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const devUnlock = () => {
    sessionStorage.setItem(SESSION_KEY, 'true');
    onUnlock();
  };

  const attempt = () => {
    const normalized = code.trim();
    if (normalized === PASSCODE) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      onUnlock();
    } else {
      sessionStorage.removeItem(SESSION_KEY);
      setError(true);
      setCode('');
    }
  };

  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-slate-50">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200 rounded-2xl shadow-md max-w-sm w-full p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
              <Lock className="w-5 h-5 text-slate-500" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono">Prototype Access</p>
              <h1 className="text-lg font-bold text-slate-900">Research Backroom</h1>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-5">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
              <p className="text-xs text-amber-800 leading-relaxed">
                This is a prototype-only access gate. No real security is provided. For demonstration purposes only.
              </p>
            </div>
          </div>

          <label className="block text-sm font-medium text-slate-700 mb-1.5">Access Code</label>
          <input
            type="password"
            value={code}
            onChange={e => { setCode(e.target.value); setError(false); }}
            onKeyDown={e => e.key === 'Enter' && attempt()}
            placeholder="Enter access code"
            className={`w-full border rounded-lg px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-green-700/20 transition-colors mb-1 ${error ? 'border-red-300 focus:border-red-400' : 'border-slate-200 focus:border-green-700'}`}
            data-testid="admin-passcode-input"
            autoFocus
          />
          {error && <p className="text-xs text-red-600 mb-3">Incorrect access code.</p>}

          <button
            onClick={attempt}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition-colors mt-3"
            data-testid="admin-passcode-submit"
          >
            Enter Backroom
          </button>

          <button
            onClick={devUnlock}
            className="w-full border border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-700 font-medium rounded-lg px-5 py-2 text-xs transition-colors mt-2"
          >
            Dev Unlock
          </button>

          <p className="text-[10px] text-green-700 text-center mt-3 font-mono font-semibold">
            Expected access code: 4451
          </p>
        </motion.div>
      </div>
    </Layout>
  );
}

function AdminPanel() {
  const [corrections, setCorrections] = useState<Correction[]>([]);
  const [filterStatus, setFilterStatus] = useState<CorrectionStatus | 'all'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const load = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: Correction[] = raw ? JSON.parse(raw) : [];
    setCorrections(parsed.map(c => ({ ...c, status: c.status ?? 'new' })));
  };

  useEffect(() => { load(); }, []);

  const save = (updated: Correction[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setCorrections(updated);
  };

  const updateStatus = (id: string, status: CorrectionStatus) => {
    save(corrections.map(c => c.id === id ? { ...c, status } : c));
  };

  const remove = (id: string) => {
    save(corrections.filter(c => c.id !== id));
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(corrections, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rsr-corrections-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCorrections([]);
    setConfirmClear(false);
  };

  const filtered = filterStatus === 'all'
    ? corrections
    : corrections.filter(c => (c.status ?? 'new') === filterStatus);

  const counts = {
    all: corrections.length,
    new: corrections.filter(c => (c.status ?? 'new') === 'new').length,
    reviewed: corrections.filter(c => c.status === 'reviewed').length,
    archived: corrections.filter(c => c.status === 'archived').length,
  };

  return (
    <Layout>
      {/* Header */}
      <div className="bg-slate-800 text-white py-10 border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-4 h-4 text-slate-400" />
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Admin — Prototype Only</p>
          </div>
          <h1 className="text-3xl font-bold mb-2">Research Backroom</h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Correction submissions management. All data stored in browser localStorage only.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          {/* Status filter tabs */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            {(['all', 'new', 'reviewed', 'archived'] as const).map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors capitalize ${filterStatus === s ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                data-testid={`filter-status-${s}`}
              >
                {s === 'all' ? `All (${counts.all})` : `${s.charAt(0).toUpperCase() + s.slice(1)} (${counts[s]})`}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={load}
              className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Refresh
            </button>
            <button
              onClick={exportJson}
              disabled={corrections.length === 0}
              className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              data-testid="button-export-json"
            >
              <Download className="w-3 h-3" />
              Export JSON
            </button>
            {!confirmClear ? (
              <button
                onClick={() => setConfirmClear(true)}
                disabled={corrections.length === 0}
                className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-800 border border-red-200 hover:border-red-300 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                data-testid="button-clear-all"
              >
                <Trash2 className="w-3 h-3" />
                Clear All
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-red-700 font-medium">Confirm clear?</span>
                <button onClick={clearAll} className="text-xs bg-red-600 hover:bg-red-700 text-white rounded px-2.5 py-1 transition-colors" data-testid="button-confirm-clear">
                  Yes, clear
                </button>
                <button onClick={() => setConfirmClear(false)} className="text-xs text-slate-500 hover:text-slate-700">
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl">
            <Filter className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <p className="text-sm text-slate-500 font-medium">No correction submissions yet</p>
            <p className="text-xs text-slate-400 mt-1">
              {corrections.length === 0
                ? 'Submissions will appear here after users fill out the corrections form.'
                : 'No submissions match the current filter.'}
            </p>
          </div>
        )}

        {/* Correction cards */}
        <div className="space-y-3">
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              data-testid={`correction-card-${c.id}`}
            >
              <div className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-semibold font-mono px-2 py-0.5 rounded border ${STATUS_STYLES[c.status ?? 'new']}`}>
                        {(c.status ?? 'new').toUpperCase()}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                        {TYPE_LABELS[c.correctionType] ?? c.correctionType}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900">{c.entryTitle}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-mono">
                      {new Date(c.submittedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                    {c.name && <p className="text-xs text-slate-500 mt-0.5">From: {c.name}</p>}
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-3 bg-slate-50 rounded-lg p-3 border border-slate-100">
                  {c.explanation}
                </p>

                {c.sourceLink && (
                  <div className="mb-3">
                    <p className="text-[10px] text-slate-400 font-mono mb-1 uppercase tracking-wide">Supporting Source</p>
                    <a
                      href={c.sourceLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-green-800 hover:text-green-900 underline underline-offset-2 break-all"
                    >
                      {c.sourceLink}
                    </a>
                  </div>
                )}

                {c.email && (
                  <p className="text-xs text-slate-400 mb-3">
                    Contact: <span className="text-slate-600">{c.email}</span>
                  </p>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                  {(c.status ?? 'new') !== 'reviewed' && (
                    <button
                      onClick={() => updateStatus(c.id, 'reviewed')}
                      className="flex items-center gap-1.5 text-xs text-green-800 hover:text-green-900 border border-green-200 hover:border-green-300 rounded-lg px-3 py-1.5 bg-green-50 hover:bg-green-100 transition-colors"
                      data-testid={`button-mark-reviewed-${c.id}`}
                    >
                      <Check className="w-3 h-3" />
                      Mark Reviewed
                    </button>
                  )}
                  {(c.status ?? 'new') !== 'archived' && (
                    <button
                      onClick={() => updateStatus(c.id, 'archived')}
                      className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-800 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 transition-colors"
                      data-testid={`button-archive-${c.id}`}
                    >
                      <Archive className="w-3 h-3" />
                      Archive
                    </button>
                  )}
                  {(c.status === 'reviewed' || c.status === 'archived') && (
                    <button
                      onClick={() => updateStatus(c.id, 'new')}
                      className="text-xs text-slate-500 hover:text-slate-700 px-2 py-1.5 transition-colors"
                    >
                      Move to New
                    </button>
                  )}
                  <div className="flex-1" />
                  <button
                    onClick={() => remove(c.id)}
                    className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-800 border border-red-200 hover:border-red-300 rounded-lg px-3 py-1.5 transition-colors"
                    data-testid={`button-delete-${c.id}`}
                  >
                    <Trash2 className="w-3 h-3" />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong className="text-slate-700">Prototype note:</strong> All correction submissions are stored in browser localStorage only.
            There is no server-side persistence. Clearing browser storage will remove all submissions.
            This admin gate uses sessionStorage and provides no real authentication security.
          </p>
        </div>
      </div>
    </Layout>
  );
}

export function AdminCorrections() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(SESSION_KEY) === 'true');

  if (!unlocked) {
    return <PasscodeGate onUnlock={() => setUnlocked(true)} />;
  }

  return <AdminPanel />;
}
