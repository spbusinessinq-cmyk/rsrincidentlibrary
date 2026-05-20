import { useRoute, Link } from 'wouter';
import { Archive, ArrowLeft, ChevronRight, ExternalLink, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Layout } from '@/components/shared/Layout';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { sources } from '@/data/sources';

const LABEL_COLORS: Record<string, string> = {
  DOJ: 'text-blue-800 bg-blue-50 border-blue-200',
  FBI: 'text-blue-700 bg-blue-50 border-blue-200',
  DHS: 'text-green-800 bg-green-50 border-green-200',
  COURT_RECORDS: 'text-purple-800 bg-purple-50 border-purple-200',
  ACADEMIC: 'text-amber-800 bg-amber-50 border-amber-200',
  LOCAL_REPORTING: 'text-slate-700 bg-slate-100 border-slate-200',
  INVESTIGATIVE: 'text-orange-800 bg-orange-50 border-orange-200',
  PUBLIC_STATEMENT: 'text-sky-800 bg-sky-50 border-sky-200',
  ARCHIVE: 'text-slate-600 bg-slate-100 border-slate-200',
  WATCHDOG: 'text-red-800 bg-red-50 border-red-200',
};

const SOURCE_TYPE_DESCRIPTIONS: Record<string, string> = {
  DOJ: 'Department of Justice — official publication or report',
  FBI: 'Federal Bureau of Investigation — official publication or assessment',
  DHS: 'Department of Homeland Security — official publication or threat assessment',
  COURT_RECORDS: 'Judicial record — decision, filing, sentencing document, or testimony',
  ACADEMIC: 'Peer-reviewed or institutionally published academic research',
  LOCAL_REPORTING: 'Local or regional news reporting',
  INVESTIGATIVE: 'Long-form investigative journalism from an established outlet',
  PUBLIC_STATEMENT: 'Government agency public statement, testimony, or accountability report',
  ARCHIVE: 'Historical or archival material',
  WATCHDOG: 'Civil society monitoring organization — NGO, advocacy research institute',
};

export function SourceDetail() {
  const [, params] = useRoute('/sources/:id');
  const src = sources.find(s => s.id === params?.id);

  if (!src) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[50vh] p-6">
          <Archive className="w-10 h-10 text-slate-300 mb-3" />
          <p className="text-slate-500 mb-4">Source record not found</p>
          <Link href="/source-vault">
            <button className="text-sm text-green-800 hover:text-green-700 flex items-center gap-1.5 font-medium">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Source Vault
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  const isCourtRecord = src.label === 'COURT_RECORDS';

  return (
    <Layout>
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center gap-2 text-xs">
        <Link href="/source-vault">
          <span className="text-slate-500 hover:text-slate-700 cursor-pointer transition-colors">Source Vault</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-slate-400">{src.label.replace(/_/g, ' ')}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-green-800 font-medium truncate max-w-[220px]">{src.title}</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Type + year + verification */}
        <div className="flex items-center gap-2.5 mb-4 flex-wrap">
          <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-full border ${LABEL_COLORS[src.label] ?? 'text-slate-600 bg-slate-100 border-slate-200'}`}>
            {src.label.replace(/_/g, ' ')}
          </span>
          <span className="text-sm text-slate-400 font-mono">{src.year}</span>
          <VerificationBadge status={src.verificationStatus} />
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">{src.title}</h1>
        <p className="text-lg text-slate-500 mb-8">{src.organization}</p>

        {/* Source type */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">Source Type</p>
          <p className="text-slate-700">{SOURCE_TYPE_DESCRIPTIONS[src.label] ?? src.label}</p>
          {src.reliability && (
            <p className="text-sm text-slate-500 mt-2 pt-2 border-t border-slate-100 leading-relaxed">{src.reliability}</p>
          )}
        </div>

        {/* Court record details */}
        {isCourtRecord && (
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 mb-6">
            <h2 className="text-xs font-semibold text-purple-700 font-mono uppercase tracking-widest mb-4">Court Record Details</h2>
            <div className="grid grid-cols-2 gap-4">
              {src.courtName && (
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">Court</p>
                  <p className="text-sm font-semibold text-purple-900">{src.courtName}</p>
                </div>
              )}
              {src.caseName && (
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">Case</p>
                  <p className="text-sm font-semibold text-purple-900">{src.caseName}</p>
                </div>
              )}
              {src.docketNumber && (
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">Docket</p>
                  <p className="text-sm text-purple-900 font-mono">{src.docketNumber}</p>
                </div>
              )}
              {src.jurisdiction && (
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">Jurisdiction</p>
                  <p className="text-sm text-purple-900">{src.jurisdiction}</p>
                </div>
              )}
              {src.rulingType && (
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">Filing Type</p>
                  <p className="text-sm text-purple-900">{src.rulingType}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
          <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-3">Summary</h2>
          <p className="text-slate-700 leading-relaxed">{src.summary}</p>
        </div>

        {/* Key findings */}
        {src.keyFindings && src.keyFindings.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6">
            <h2 className="text-xs font-semibold text-green-700 font-mono uppercase tracking-widest mb-3">Key Findings</h2>
            <ul className="space-y-2.5">
              {src.keyFindings.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5 text-green-900">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* PDF viewer */}
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-3">Document Viewer</h2>
          {src.pdfUrl ? (
            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <iframe src={src.pdfUrl} title={src.title} className="w-full h-96" loading="lazy" />
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-6 text-center">
              <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="font-medium text-slate-500 mb-1">Document viewer unavailable</p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm mx-auto">
                A verified public PDF URL has not been attached to this record.
                Use the source link below to access the original document directly.
              </p>
            </div>
          )}
        </div>

        {/* Citation */}
        {src.citation && (
          <div className="mb-6">
            <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-3">Citation</h2>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs text-slate-700 leading-relaxed break-words">
              {src.citation}
            </div>
          </div>
        )}

        {/* Related entries */}
        {src.relatedIds.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xs font-semibold text-slate-500 font-mono uppercase tracking-widest mb-3">Related Library Entries</h2>
            <div className="flex flex-wrap gap-2">
              {src.relatedIds.map(id => (
                <Link key={id} href={`/entry/${id}`}>
                  <span className="text-sm font-mono bg-white border border-slate-200 hover:border-green-300 hover:bg-green-50 text-slate-700 hover:text-green-800 rounded-full px-3 py-1.5 cursor-pointer transition-colors">
                    {id.replace(/-/g, ' ')}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Source URL */}
        {src.url && (
          <div className="mb-6">
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-800 hover:bg-green-900 text-white font-semibold rounded-lg px-5 py-3 text-sm transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Open Original Source
            </a>
          </div>
        )}

        {/* Archive status */}
        {src.archiveStatus && (
          <div className="mb-6">
            <div className={`inline-flex items-center gap-2 text-xs font-mono rounded-lg px-3 py-2 border ${src.archiveStatus === 'ACTIVE' ? 'bg-green-50 border-green-200 text-green-800' : src.archiveStatus === 'ARCHIVED' ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
              {src.archiveStatus === 'ACTIVE' ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
              Source: {src.archiveStatus}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
          <Link href="/source-vault">
            <button className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Source Vault
            </button>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/document-room">
              <button className="text-xs text-slate-500 hover:text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 transition-colors">
                Document Room
              </button>
            </Link>
            <Link href="/corrections">
              <button className="flex items-center gap-1.5 text-xs text-green-800 hover:text-green-900 border border-green-300 rounded-lg px-3 py-1.5 transition-colors hover:bg-green-50">
                <FileText className="w-3 h-3" /> Submit Correction
              </button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
