import { Link } from 'wouter';

export function SiteFooter() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="font-['Orbitron'] text-base font-black text-white tracking-wider">RSR</span>
              <span className="font-['Orbitron'] text-base font-black text-green-400 tracking-wider">INDEX</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              A public research library documenting fringe ideologies, extremist ecosystems, mass-casualty incidents, and digital radicalization patterns.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Sourced Entry', 'Victim-Centered', 'No Glorification'].map(tag => (
                <span key={tag} className="text-[10px] font-mono text-green-500 bg-green-900/30 border border-green-800/40 rounded px-2 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Library */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-300 font-mono mb-3">Library</h4>
            <ul className="space-y-2">
              {[
                { href: '/library', label: 'Browse Library' },
                { href: '/ideologies', label: 'Ideologies' },
                { href: '/incidents', label: 'Incident Intelligence' },
                { href: '/dossiers', label: 'Group Dossiers' },
                { href: '/symbols', label: 'Symbols & Language' },
                { href: '/internet-culture', label: 'Internet Culture' },
                { href: '/case-files', label: 'Case Files' },
                { href: '/map', label: 'Incident Map' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Research */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-300 font-mono mb-3">Research</h4>
            <ul className="space-y-2">
              {[
                { href: '/research-annex', label: 'Research Annex' },
                { href: '/methodology', label: 'Methodology' },
                { href: '/ethics', label: 'Ethics & Safety' },
                { href: '/data-sources', label: 'Data Sources' },
                { href: '/image-ethics', label: 'Image Ethics' },
                { href: '/source-vault', label: 'Source Vault' },
                { href: '/document-room', label: 'Document Room' },
                { href: '/timeline', label: 'Timeline' },
                { href: '/platform-watch', label: 'Platform Watch' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-300 font-mono mb-3">Policy</h4>
            <ul className="space-y-2">
              {[
                { href: '/corrections', label: 'Submit Correction' },
                { href: '/methodology', label: 'Editorial Policy' },
                { href: '/ethics', label: 'No-Glorification Policy' },
                { href: '/image-ethics', label: 'Image Licensing Policy' },
                { href: '/data-sources', label: 'Source Methodology' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <p className="text-xs text-slate-500 font-mono mb-3">Research Archive Open</p>
              <Link href="/admin/corrections">
                <span className="text-[10px] font-mono text-slate-600 hover:text-slate-400 transition-colors cursor-pointer border border-slate-700 hover:border-slate-600 rounded px-2 py-1">
                  Research Backroom
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
            RSR INDEX documents public-source information for research, prevention, and accountability.
            It does not publish private addresses, doxxing material, tactical instructions, or propaganda for recruitment.
            All content is analytical, source-referenced, and victim-centered.
            Intended for researchers, policy analysts, educators, threat assessment professionals, and journalists.
          </p>
          <p className="text-xs text-slate-600 font-mono shrink-0">
            RSR INDEX &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
