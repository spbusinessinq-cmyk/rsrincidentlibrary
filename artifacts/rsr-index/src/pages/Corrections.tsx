import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/shared/Layout';
import { CheckCircle, Send, AlertCircle } from 'lucide-react';

type CorrectionType = 'factual-error' | 'outdated-info' | 'source-issue' | 'classification-dispute' | 'missing-context' | 'other';

const CORRECTION_TYPES: { value: CorrectionType; label: string; desc: string }[] = [
  { value: 'factual-error', label: 'Factual Error', desc: 'A stated fact is incorrect or unsupported' },
  { value: 'outdated-info', label: 'Outdated Information', desc: 'Information was accurate but is no longer current' },
  { value: 'source-issue', label: 'Source Issue', desc: 'A citation is wrong, missing, or of poor quality' },
  { value: 'classification-dispute', label: 'Classification Dispute', desc: 'The assigned classification tier is disputed' },
  { value: 'missing-context', label: 'Missing Context', desc: 'Important context is absent from an entry' },
  { value: 'other', label: 'Other', desc: 'Something else that should be addressed' },
];

interface SubmittedCorrection {
  id: string;
  name: string;
  email: string;
  entryTitle: string;
  correctionType: CorrectionType;
  explanation: string;
  sourceLink: string;
  submittedAt: string;
}

export function Corrections() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    entryTitle: '',
    correctionType: '' as CorrectionType | '',
    explanation: '',
    sourceLink: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.entryTitle.trim()) errs.entryTitle = 'Entry title or description is required';
    if (!form.correctionType) errs.correctionType = 'Please select a correction type';
    if (!form.explanation.trim() || form.explanation.trim().length < 20)
      errs.explanation = 'Please provide at least 20 characters of explanation';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const correction: SubmittedCorrection = {
      id: crypto.randomUUID(),
      name: form.name,
      email: form.email,
      entryTitle: form.entryTitle,
      correctionType: form.correctionType as CorrectionType,
      explanation: form.explanation,
      sourceLink: form.sourceLink,
      submittedAt: new Date().toISOString(),
    };
    const existing: SubmittedCorrection[] = JSON.parse(localStorage.getItem('rsr_corrections') || '[]');
    localStorage.setItem('rsr_corrections', JSON.stringify([...existing, correction]));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-7 h-7 text-green-700" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Correction Submitted</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-md mx-auto">
              Thank you. Your correction has been recorded and will be reviewed by the RSR INDEX editorial team.
              If you provided an email address, we may contact you for clarification.
            </p>
            <p className="text-xs text-slate-400 font-mono">
              RSR INDEX does not commit to a correction timeline but reviews all submissions in good faith.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: '', email: '', entryTitle: '', correctionType: '', explanation: '', sourceLink: '' }); setErrors({}); }}
              className="mt-6 text-sm text-green-800 hover:text-green-900 underline underline-offset-4 transition-colors"
            >
              Submit another correction
            </button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Page header */}
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-2">Corrections Policy</p>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Submit a Correction</h1>
          <p className="text-slate-500 text-base leading-relaxed">
            RSR INDEX is committed to accuracy. If you believe an entry contains a factual error,
            outdated information, a source issue, or missing context, please submit a correction below.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Your Name <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Anonymous"
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email Address <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors"
                />
              </div>

              {/* Entry */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Entry Title or Description <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.entryTitle}
                  onChange={e => { setForm(f => ({ ...f, entryTitle: e.target.value })); setErrors(er => ({ ...er, entryTitle: '' })); }}
                  placeholder="e.g., 'Incel Movement' ideology entry, or 2019 El Paso incident"
                  className={`w-full border rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-700/20 transition-colors ${errors.entryTitle ? 'border-red-300 focus:border-red-400' : 'border-slate-200 focus:border-green-700'}`}
                />
                {errors.entryTitle && <p className="text-xs text-red-600 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.entryTitle}</p>}
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Correction Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CORRECTION_TYPES.map(({ value, label, desc }) => (
                    <label
                      key={value}
                      className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                        form.correctionType === value
                          ? 'border-green-700 bg-green-50'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="correctionType"
                        value={value}
                        checked={form.correctionType === value}
                        onChange={() => { setForm(f => ({ ...f, correctionType: value })); setErrors(er => ({ ...er, correctionType: '' })); }}
                        className="mt-0.5 accent-green-800"
                      />
                      <div>
                        <p className="text-sm font-medium text-slate-900">{label}</p>
                        <p className="text-xs text-slate-500">{desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.correctionType && <p className="text-xs text-red-600 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.correctionType}</p>}
              </div>

              {/* Explanation */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Explanation <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={5}
                  value={form.explanation}
                  onChange={e => { setForm(f => ({ ...f, explanation: e.target.value })); setErrors(er => ({ ...er, explanation: '' })); }}
                  placeholder="Describe the error, what the correct information is, and how you know this..."
                  className={`w-full border rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-700/20 transition-colors resize-none ${errors.explanation ? 'border-red-300 focus:border-red-400' : 'border-slate-200 focus:border-green-700'}`}
                />
                <div className="flex items-center justify-between mt-1">
                  {errors.explanation
                    ? <p className="text-xs text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.explanation}</p>
                    : <span />
                  }
                  <span className="text-xs text-slate-400 ml-auto font-mono">{form.explanation.length} chars</span>
                </div>
              </div>

              {/* Source */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Supporting Source Link <span className="text-slate-400 font-normal">(optional but helpful)</span>
                </label>
                <input
                  type="url"
                  value={form.sourceLink}
                  onChange={e => setForm(f => ({ ...f, sourceLink: e.target.value }))}
                  placeholder="https://example.com/source"
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 bg-green-800 hover:bg-green-900 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition-colors w-full sm:w-auto"
                data-testid="button-submit-correction"
              >
                <Send className="w-4 h-4" />
                Submit Correction
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h3 className="font-semibold text-slate-900 text-sm mb-2">Corrections Policy</h3>
              <ul className="text-xs text-slate-500 leading-relaxed space-y-2">
                <li>All corrections are reviewed by the editorial team.</li>
                <li>Submissions with supporting sources are prioritized.</li>
                <li>Anonymous submissions are accepted.</li>
                <li>We do not publish submitter information.</li>
                <li>Corrections may result in entry updates, classification changes, or addition of context notes.</li>
              </ul>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <h3 className="font-semibold text-amber-900 text-sm mb-2">This is not a removal request</h3>
              <p className="text-xs text-amber-800 leading-relaxed">
                RSR INDEX does not remove entries based on subject-preference claims. Corrections address accuracy, not
                editorial decisions or political objections.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
