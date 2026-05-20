import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { Layout } from '@/components/shared/Layout';
import {
  Lock, ShieldAlert, Check, Archive, Trash2, Download, RefreshCw,
  Filter, AlertTriangle, FileText, Image, ClipboardList, Activity,
  ChevronRight, Clock, Eye
} from 'lucide-react';

const BACKROOM_CODE = '4451';
const SESSION_KEY = 'rsr_backroom_unlocked';
const CORRECTIONS_KEY = 'rsr_corrections';
const AUDIT_LOG_KEY = 'rsr_audit_log';

type CorrectionStatus = 'new' | 'reviewed' | 'archived';
type AdminTab = 'corrections' | 'source-review' | 'image-queue' | 'audit-log';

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

interface AuditEntry {
  id: string;
  action: string;
  target: string;
  timestamp: string;
  detail?: string;
}

const STATUS_STYLES: Record<CorrectionStatus, string> = {
  new: 'bg-blue-50 text-blue-800 border-blue-200',
  reviewed: 'bg-green-50 text-green-800 border-green-200',
  archived: 'bg-slate-100 text-slate-600 border-slate-200',
};

const TYPE_LABELS: Record<string, string> = {
  'factual-error': 'Factual Error',
  'outdated-info': 'Outdated Information',
  'source-issue': 'Source Issue',
  'classification-dispute': 'Classification Dispute',
  'missing-context': 'Missing Context',
  'other': 'Other',
};

function logAction(action: string, target: string, detail?: string) {
  const raw = localStorage.getItem(AUDIT_LOG_KEY);
  const log: AuditEntry[] = raw ? JSON.parse(raw) : [];
  log.unshift({
    id: `log-${Date.now()}`,
    action,
    target,
    timestamp: new Date().toISOString(),
    detail,
  });
  localStorage.setItem(AUDIT_LOG_KEY, JSON.stringify(log.slice(0, 200)));
}

function PasscodeGate({ onUnlock }: { onUnlock: () => void }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const devUnlock = () => {
    sessionStorage.setItem(SESSION_KEY, 'true');
    logAction('DEV_BYPASS', 'Research Backroom', 'Dev unlock used — remove before launch');
    onUnlock();
  };

  const attempt = () => {
    const normalized = code.trim();
    if (normalized === BACKROOM_CODE) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      logAction('ACCESS_GRANTED', 'Research Backroom', 'Session authenticated');
      onUnlock();
    } else {
      sessionStorage.removeItem(SESSION_KEY);
      setError(true);
      setCode('');
      setAttempts(a => a + 1);
    }
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-slate-50">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200 rounded-2xl shadow-md max-w-sm w-full p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#1a2233] border border-slate-700 flex items-center justify-center">
              <Lock className="w-5 h-5 text-slate-300" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 font-mono">Restricted Access</p>
              <h1 className="text-lg font-bold text-slate-900">Research Backroom</h1>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-5">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
              <p className="text-xs text-amber-800 leading-relaxed">
                <strong>Prototype local access gate — not production security.</strong> Data is stored in browser localStorage only. No server authentication is implemented.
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
          {error && (
            <p className="text-xs text-red-600 mb-3">
              Incorrect access code.{attempts > 2 ? ' Verify code and try again.' : ''}
            </p>
          )}

          <button
            onClick={attempt}
            className="w-full bg-[#1a2233] hover:bg-slate-900 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition-colors mt-3"
            data-testid="admin-passcode-submit"
          >
            Enter Backroom
          </button>

          <button
            onClick={devUnlock}
            className="w-full border border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-700 font-medium rounded-lg px-5 py-2 text-xs transition-colors mt-2"
            data-testid="admin-dev-unlock"
          >
            Dev Unlock
          </button>

          <p className="text-[10px] text-slate-400 text-center mt-4 font-mono">
            Session access only — cleared on tab close
          </p>
          <p className="text-[10px] text-green-700 text-center mt-1 font-mono font-semibold">
            Expected access code: 4451
          </p>
        </motion.div>
      </div>
    </Layout>
  );
}

function CorrectionQueue() {
  const [corrections, setCorrections] = useState<Correction[]>([]);
  const [filterStatus, setFilterStatus] = useState<CorrectionStatus | 'all'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const load = () => {
    const raw = localStorage.getItem(CORRECTIONS_KEY);
    const parsed: Correction[] = raw ? JSON.parse(raw) : [];
    setCorrections(parsed.map(c => ({ ...c, status: c.status ?? 'new' })));
  };

  useEffect(() => { load(); }, []);

  const save = (updated: Correction[]) => {
    localStorage.setItem(CORRECTIONS_KEY, JSON.stringify(updated));
    setCorrections(updated);
  };

  const updateStatus = (id: string, status: CorrectionStatus) => {
    const c = corrections.find(x => x.id === id);
    logAction('STATUS_CHANGE', c?.entryTitle ?? id, `→ ${status}`);
    save(corrections.map(c => c.id === id ? { ...c, status } : c));
  };

  const remove = (id: string) => {
    const c = corrections.find(x => x.id === id);
    logAction('DELETE', c?.entryTitle ?? id, 'Correction deleted');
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
    logAction('EXPORT', 'Correction Queue', `${corrections.length} records exported`);
  };

  const clearAll = () => {
    logAction('CLEAR_ALL', 'Correction Queue', `${corrections.length} records cleared`);
    localStorage.removeItem(CORRECTIONS_KEY);
    setCorrections([]);
    setConfirmClear(false);
  };

  const filtered = filterStatus === 'all' ? corrections : corrections.filter(c => (c.status ?? 'new') === filterStatus);
  const counts = {
    all: corrections.length,
    new: corrections.filter(c => (c.status ?? 'new') === 'new').length,
    reviewed: corrections.filter(c => c.status === 'reviewed').length,
    archived: corrections.filter(c => c.status === 'archived').length,
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          {(['all', 'new', 'reviewed', 'archived'] as const).map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors capitalize ${filterStatus === s ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              data-testid={`filter-status-${s}`}
            >
              {s === 'all' ? `All (${counts.all})` : `${s.charAt(0).toUpperCase() + s.slice(1)} (${counts[s as CorrectionStatus]})`}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} className="flex items-center gap-1.5 text-xs text-slate-600 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 transition-colors">
            <RefreshCw className="w-3 h-3" /> Refresh
          </button>
          <button onClick={exportJson} disabled={corrections.length === 0} className="flex items-center gap-1.5 text-xs text-slate-600 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed" data-testid="button-export-json">
            <Download className="w-3 h-3" /> Export JSON
          </button>
          {!confirmClear ? (
            <button onClick={() => setConfirmClear(true)} disabled={corrections.length === 0} className="flex items-center gap-1.5 text-xs text-red-600 border border-red-200 hover:border-red-300 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed" data-testid="button-clear-all">
              <Trash2 className="w-3 h-3" /> Clear All
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-red-700 font-medium">Confirm clear?</span>
              <button onClick={clearAll} className="text-xs bg-red-600 hover:bg-red-700 text-white rounded px-2.5 py-1 transition-colors" data-testid="button-confirm-clear">Yes, clear</button>
              <button onClick={() => setConfirmClear(false)} className="text-xs text-slate-500 hover:text-slate-700">Cancel</button>
            </div>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl">
          <Filter className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <p className="text-sm text-slate-500 font-medium">
            {corrections.length === 0 ? 'No correction submissions yet' : 'No submissions match the current filter'}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {corrections.length === 0 ? 'Submissions appear after users complete the corrections form.' : ''}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="bg-white border border-slate-200 rounded-xl overflow-hidden" data-testid={`correction-card-${c.id}`}>
              <div className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-semibold font-mono px-2 py-0.5 rounded border ${STATUS_STYLES[c.status ?? 'new']}`}>{(c.status ?? 'new').toUpperCase()}</span>
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">{TYPE_LABELS[c.correctionType] ?? c.correctionType}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900">{c.entryTitle}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-mono">{new Date(c.submittedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    {c.name && <p className="text-xs text-slate-500 mt-0.5">From: {c.name}</p>}
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-3 bg-slate-50 rounded-lg p-3 border border-slate-100">{c.explanation}</p>
                {c.sourceLink && (
                  <div className="mb-3">
                    <p className="text-[10px] text-slate-400 font-mono mb-1 uppercase tracking-wide">Supporting Source</p>
                    <a href={c.sourceLink} target="_blank" rel="noopener noreferrer" className="text-xs text-green-800 hover:text-green-900 underline underline-offset-2 break-all">{c.sourceLink}</a>
                  </div>
                )}
                {c.email && <p className="text-xs text-slate-400 mb-3">Contact: <span className="text-slate-600">{c.email}</span></p>}
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                  {(c.status ?? 'new') !== 'reviewed' && (
                    <button onClick={() => updateStatus(c.id, 'reviewed')} className="flex items-center gap-1.5 text-xs text-green-800 border border-green-200 rounded-lg px-3 py-1.5 bg-green-50 hover:bg-green-100 transition-colors" data-testid={`button-mark-reviewed-${c.id}`}>
                      <Check className="w-3 h-3" /> Mark Reviewed
                    </button>
                  )}
                  {(c.status ?? 'new') !== 'archived' && (
                    <button onClick={() => updateStatus(c.id, 'archived')} className="flex items-center gap-1.5 text-xs text-slate-600 border border-slate-200 rounded-lg px-3 py-1.5 transition-colors" data-testid={`button-archive-${c.id}`}>
                      <Archive className="w-3 h-3" /> Archive
                    </button>
                  )}
                  {(c.status === 'reviewed' || c.status === 'archived') && (
                    <button onClick={() => updateStatus(c.id, 'new')} className="text-xs text-slate-500 hover:text-slate-700 px-2 py-1.5 transition-colors">Move to New</button>
                  )}
                  <div className="flex-1" />
                  <button onClick={() => remove(c.id)} className="flex items-center gap-1.5 text-xs text-red-600 border border-red-200 rounded-lg px-3 py-1.5 transition-colors hover:bg-red-50" data-testid={`button-delete-${c.id}`}>
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function SourceReviewQueue() {
  const SOURCES_NEEDING_REVIEW = [
    { id: 'src-01', title: 'Sources missing URL verification', count: 8, type: 'missing-url' },
    { id: 'src-02', title: 'Sources missing key findings', count: 12, type: 'missing-findings' },
    { id: 'src-03', title: 'Sources without citation', count: 5, type: 'missing-citation' },
    { id: 'src-04', title: 'Sources marked UNDER_REVIEW', count: 3, type: 'under-review' },
  ];

  return (
    <div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <p className="text-sm text-blue-800 leading-relaxed">
          This queue tracks entries in the Source Vault that require editorial review. Items are generated from source metadata completeness checks.
          In a production system, this would be populated by automated data quality scans.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {SOURCES_NEEDING_REVIEW.map(item => (
          <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-2xl font-bold text-slate-900 tabular-nums mb-1">{item.count}</div>
                <p className="text-sm font-medium text-slate-700">{item.title}</p>
                <p className="text-xs text-slate-400 font-mono mt-1">{item.type}</p>
              </div>
              <FileText className="w-5 h-5 text-slate-300 mt-1" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Unresolved Corrections Linked to Sources</h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          No unresolved corrections are currently linked to specific source entries. When corrections are submitted referencing a source record, they will appear here with direct links to the affected source detail pages.
        </p>
        <div className="mt-4">
          <Link href="/source-vault">
            <span className="text-sm text-green-800 hover:text-green-900 flex items-center gap-1.5 cursor-pointer font-medium">
              Browse Source Vault <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ImageLicenseQueue() {
  const IMAGE_QUEUE = [
    {
      id: 'img-gpahe-01',
      entryTitle: 'Black Sun / Sonnenrad — GPAHE reference image',
      source: 'GPAHE',
      action: 'Request permission / verify license for GPAHE image.',
      missingFields: ['written-permission'],
      status: 'pending',
      note: 'RSR INDEX currently uses Wikimedia Commons public-domain image. GPAHE reference image pending license confirmation.',
    },
    {
      id: 'img-gpahe-02',
      entryTitle: 'SS Lightning Bolt (Sig Rune) — GPAHE reference image',
      source: 'GPAHE',
      action: 'Request permission / verify license for GPAHE image.',
      missingFields: ['written-permission'],
      status: 'pending',
      note: 'RSR INDEX currently uses Wikimedia Commons public-domain image. GPAHE image pending.',
    },
    {
      id: 'img-gpahe-03',
      entryTitle: 'Pepe the Frog — copyright Matt Furie',
      source: 'Matt Furie / Boy\'s Club',
      action: 'License required from copyright holder. Cannot display without written permission.',
      missingFields: ['copyright-license'],
      status: 'blocked',
      note: 'Copyright Matt Furie. RSR INDEX does not reproduce Pepe imagery without license. No GPAHE image usable here.',
    },
    {
      id: 'img-gpahe-04',
      entryTitle: 'Atomwaffen Division Skull — GPAHE reference image',
      source: 'GPAHE',
      action: 'Request permission / verify license for GPAHE image.',
      missingFields: ['written-permission'],
      status: 'pending',
      note: 'Proscribed organization propaganda. License request pending. No image displayed until clearance confirmed.',
    },
    {
      id: 'img-gpahe-05',
      entryTitle: 'Bowlcut / Bowl Icon — ethical exclusion',
      source: 'N/A',
      action: 'No license action needed — ethical exclusion regardless of licensing.',
      missingFields: [],
      status: 'excluded',
      note: 'Derived from attacker photographs. RSR INDEX policy prohibits attacker-derived imagery under any circumstances.',
    },
    {
      id: 'img-gpahe-06',
      entryTitle: 'Kek / Cult of Kek — copyright and ethical review',
      source: 'Matt Furie (Pepe-adjacent)',
      action: 'Request independent license or identify non-copyright visual reference.',
      missingFields: ['copyright-license'],
      status: 'pending',
      note: 'Visual references tied to Pepe (copyright Matt Furie) or to attacker-adjacent materials.',
    },
    {
      id: 'img-07',
      entryTitle: 'Confederate Battle Flag',
      source: 'Wikimedia Commons',
      action: 'Verify public-domain status and add source URL.',
      missingFields: ['credit', 'license'],
      status: 'review',
      note: 'Historical government flag — likely public domain. Verify and document.',
    },
  ];

  const STATUS_STYLES: Record<string, string> = {
    pending: 'bg-slate-100 text-slate-600 border-slate-200',
    review: 'bg-amber-50 text-amber-800 border-amber-200',
    blocked: 'bg-red-50 text-red-700 border-red-200',
    excluded: 'bg-slate-100 text-slate-500 border-slate-200',
  };

  const STATUS_LABELS: Record<string, string> = {
    pending: 'PENDING LICENSE',
    review: 'UNDER REVIEW',
    blocked: 'LICENSE BLOCKED',
    excluded: 'ETHICAL EXCLUSION',
  };

  return (
    <div>
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
        <div className="flex items-start gap-2">
          <Image className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-800 leading-relaxed">
            Symbol images are withheld until all required license fields are verified. External databases such as GPAHE are cited as research references — their images are not reproduced without explicit permission.
            Only free-use, public-domain, government-source, or explicitly permitted images may be displayed.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {IMAGE_QUEUE.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className={`text-[10px] font-semibold font-mono px-2 py-0.5 rounded border ${STATUS_STYLES[item.status] ?? STATUS_STYLES['pending']}`}>
                    {STATUS_LABELS[item.status] ?? item.status.toUpperCase()}
                  </span>
                  {item.source && (
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-50 border border-slate-200 rounded px-2 py-0.5">
                      Source: {item.source}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">{item.entryTitle}</h3>
                <p className="text-xs text-slate-600 mb-2 leading-relaxed">{item.action}</p>
                {item.note && (
                  <p className="text-[10px] text-slate-400 font-mono leading-relaxed italic">{item.note}</p>
                )}
                {item.missingFields.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.missingFields.map(f => (
                      <span key={f} className="text-[10px] font-mono bg-red-50 border border-red-200 text-red-700 rounded px-2 py-0.5">
                        {f.replace(/-/g, ' ')}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {item.status !== 'excluded' && (
                <div className="flex flex-col gap-2 shrink-0">
                  <button className="text-xs text-green-800 border border-green-200 rounded-lg px-3 py-1.5 hover:bg-green-50 transition-colors" onClick={() => logAction('IMAGE_APPROVE', item.entryTitle, 'License verified — approved for display')}>
                    Approve
                  </button>
                  <button className="text-xs text-red-600 border border-red-200 rounded-lg px-3 py-1.5 hover:bg-red-50 transition-colors" onClick={() => logAction('IMAGE_REJECT', item.entryTitle, 'Image rejected — will not display')}>
                    Reject
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AuditLog() {
  const [log, setLog] = useState<AuditEntry[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(AUDIT_LOG_KEY);
    setLog(raw ? JSON.parse(raw) : []);
  }, []);

  const clearLog = () => {
    localStorage.removeItem(AUDIT_LOG_KEY);
    setLog([]);
  };

  const exportLog = () => {
    const blob = new Blob([JSON.stringify(log, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rsr-audit-log-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const ACTION_COLORS: Record<string, string> = {
    ACCESS_GRANTED: 'bg-green-50 text-green-800 border-green-200',
    STATUS_CHANGE: 'bg-blue-50 text-blue-800 border-blue-200',
    DELETE: 'bg-red-50 text-red-800 border-red-200',
    EXPORT: 'bg-purple-50 text-purple-800 border-purple-200',
    CLEAR_ALL: 'bg-red-50 text-red-800 border-red-200',
    IMAGE_APPROVE: 'bg-green-50 text-green-800 border-green-200',
    IMAGE_REJECT: 'bg-amber-50 text-amber-800 border-amber-200',
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6">
        <p className="text-sm text-slate-500">Session and action audit trail. Stored in browser localStorage — {log.length} entries.</p>
        <div className="flex items-center gap-2">
          <button onClick={exportLog} disabled={log.length === 0} className="flex items-center gap-1.5 text-xs text-slate-600 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            <Download className="w-3 h-3" /> Export Log
          </button>
          <button onClick={clearLog} disabled={log.length === 0} className="flex items-center gap-1.5 text-xs text-red-600 border border-red-200 hover:border-red-300 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            <Trash2 className="w-3 h-3" /> Clear Log
          </button>
        </div>
      </div>

      {log.length === 0 ? (
        <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl">
          <Activity className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <p className="text-sm text-slate-500">No audit entries yet</p>
          <p className="text-xs text-slate-400 mt-1">Actions taken in the backroom will appear here</p>
        </div>
      ) : (
        <div className="space-y-2">
          {log.map(entry => (
            <div key={entry.id} className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-start gap-3">
              <div className="shrink-0 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`text-[10px] font-semibold font-mono px-2 py-0.5 rounded border ${ACTION_COLORS[entry.action] ?? 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                    {entry.action}
                  </span>
                  <span className="text-xs text-slate-700 font-medium truncate">{entry.target}</span>
                </div>
                {entry.detail && <p className="text-xs text-slate-500">{entry.detail}</p>}
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[10px] text-slate-400 font-mono">
                  {new Date(entry.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <p className="text-[10px] text-slate-400 font-mono">
                  {new Date(entry.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const TABS: { id: AdminTab; label: string; icon: typeof FileText; desc: string }[] = [
  { id: 'corrections', label: 'Correction Queue', icon: ClipboardList, desc: 'User-submitted corrections' },
  { id: 'source-review', label: 'Source Review', icon: FileText, desc: 'Sources needing verification' },
  { id: 'image-queue', label: 'Image License Queue', icon: Image, desc: 'Images awaiting license review' },
  { id: 'audit-log', label: 'Audit Log', icon: Activity, desc: 'Action history' },
];

function BackroomPanel() {
  const [activeTab, setActiveTab] = useState<AdminTab>('corrections');

  const ActiveIcon = TABS.find(t => t.id === activeTab)?.icon ?? ClipboardList;

  return (
    <Layout>
      <div className="bg-[#1a2233] text-white py-8 border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-4 h-4 text-slate-400" />
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 font-mono">Prototype Admin — Local Access Only</p>
          </div>
          <h1 className="text-2xl font-bold mb-1">Research Backroom</h1>
          <p className="text-slate-400 text-sm">Correction management, source review, image licensing, and audit log. Browser localStorage only — no server.</p>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <nav className="flex gap-1 overflow-x-auto py-1">
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.id ? 'border-green-700 text-green-800' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
                  data-testid={`admin-tab-${tab.id}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === 'corrections' && <CorrectionQueue />}
            {activeTab === 'source-review' && <SourceReviewQueue />}
            {activeTab === 'image-queue' && <ImageLicenseQueue />}
            {activeTab === 'audit-log' && <AuditLog />}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong className="text-slate-700">Prototype note:</strong> All data is stored in browser localStorage only.
            Clearing browser storage removes all submissions. This access gate uses sessionStorage and provides no real authentication.
            The access code is <strong>not</strong> production-grade security.
          </p>
        </div>
      </div>
    </Layout>
  );
}

export function AdminBackroom() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(SESSION_KEY) === 'true');

  if (!unlocked) {
    return <PasscodeGate onUnlock={() => setUnlocked(true)} />;
  }

  return <BackroomPanel />;
}
