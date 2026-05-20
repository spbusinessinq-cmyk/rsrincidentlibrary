import { useState, useCallback, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, Menu, X, ChevronDown, ExternalLink } from 'lucide-react';
import { SearchModal } from './SearchModal';
import { SiteFooter } from './SiteFooter';

const PRIMARY_NAV = [
  { href: '/', label: 'Overview' },
  { href: '/library', label: 'Library' },
  { href: '/incidents', label: 'Incidents' },
  { href: '/ideologies', label: 'Ideologies' },
  { href: '/dossiers', label: 'Dossiers' },
  { href: '/map', label: 'Map' },
];

const MORE_NAV = [
  { href: '/internet-culture', label: 'Internet Culture' },
  { href: '/symbols', label: 'Symbols & Language' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/platform-watch', label: 'Platform Watch' },
  { href: '/case-files', label: 'Case Files' },
  { href: '/source-vault', label: 'Source Vault' },
  { href: '/document-room', label: 'Document Room' },
];

const RESEARCH_NAV = [
  { href: '/research-annex', label: 'Research Annex' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/ethics', label: 'Ethics & Safety' },
  { href: '/data-sources', label: 'Data Sources' },
  { href: '/image-ethics', label: 'Image Ethics' },
];

interface Props {
  children: React.ReactNode;
}

export function Layout({ children }: Props) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [researchOpen, setResearchOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
    setResearchOpen(false);
  }, [location]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        openSearch();
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [openSearch]);

  const isActive = (href: string) =>
    href === '/' ? location === '/' : location.startsWith(href);

  const navLinkClass = (href: string) =>
    `text-sm font-medium transition-colors px-1 py-0.5 border-b-2 ${
      isActive(href)
        ? 'text-green-800 border-green-700'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
    }`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center h-14 gap-6">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-baseline gap-2 cursor-pointer shrink-0">
                <span className="font-['Orbitron'] text-lg font-black text-slate-900 tracking-wider">
                  RSR
                </span>
                <span className="font-['Orbitron'] text-lg font-black text-green-800 tracking-wider">
                  INDEX
                </span>
                <span className="hidden sm:inline text-[10px] text-slate-400 font-medium ml-1">
                  Public Research Library
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-5 ml-2">
              {PRIMARY_NAV.map(({ href, label }) => (
                <Link key={href} href={href}>
                  <span className={navLinkClass(href)}>{label}</span>
                </Link>
              ))}

              {/* More dropdown */}
              <div className="relative">
                <button
                  className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-0.5"
                  onClick={() => { setMoreOpen(v => !v); setResearchOpen(false); }}
                  data-testid="nav-more-dropdown"
                >
                  More
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
                </button>
                {moreOpen && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-50">
                    {MORE_NAV.map(({ href, label }) => (
                      <Link key={href} href={href}>
                        <div className={`px-4 py-2 text-sm cursor-pointer transition-colors ${isActive(href) ? 'text-green-800 bg-green-50' : 'text-slate-700 hover:bg-slate-50'}`}>
                          {label}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Research Annex dropdown */}
              <div className="relative">
                <button
                  className={`flex items-center gap-1 text-sm font-medium transition-colors py-0.5 border-b-2 ${
                    isActive('/research-annex') || isActive('/methodology') || isActive('/ethics') || isActive('/data-sources') || isActive('/image-ethics')
                      ? 'text-green-800 border-green-700'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                  onClick={() => { setResearchOpen(v => !v); setMoreOpen(false); }}
                  data-testid="nav-research-annex"
                >
                  Research Annex
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${researchOpen ? 'rotate-180' : ''}`} />
                </button>
                {researchOpen && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-50">
                    {RESEARCH_NAV.map(({ href, label }) => (
                      <Link key={href} href={href}>
                        <div className={`px-4 py-2 text-sm cursor-pointer transition-colors ${isActive(href) ? 'text-green-800 bg-green-50' : 'text-slate-700 hover:bg-slate-50'}`}>
                          {label}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            <div className="flex-1" />

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={openSearch}
                className="flex items-center gap-2 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700 transition-all"
                data-testid="button-open-search"
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden sm:inline text-[10px] bg-white border border-slate-200 rounded px-1 py-0.5 text-slate-400 ml-1">⌘K</kbd>
              </button>
              <Link href="/corrections">
                <button className="hidden sm:flex items-center gap-1.5 bg-green-800 hover:bg-green-900 text-white rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors">
                  Submit Correction
                </button>
              </Link>
              {/* Mobile menu toggle */}
              <button
                className="lg:hidden p-1.5 text-slate-500 hover:text-slate-700 rounded"
                onClick={() => setMobileOpen(v => !v)}
                data-testid="button-mobile-menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white pb-4">
            <div className="max-w-7xl mx-auto px-4 pt-3 space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2 font-mono">Navigation</p>
              {[...PRIMARY_NAV, ...MORE_NAV].map(({ href, label }) => (
                <Link key={href} href={href}>
                  <div
                    className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${
                      isActive(href) ? 'bg-green-50 text-green-800' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </div>
                </Link>
              ))}
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mt-3 mb-2 font-mono pt-2 border-t border-slate-100">Research</p>
              {RESEARCH_NAV.map(({ href, label }) => (
                <Link key={href} href={href}>
                  <div
                    className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${
                      isActive(href) ? 'bg-green-50 text-green-800' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </div>
                </Link>
              ))}
              <div className="pt-3 border-t border-slate-100">
                <Link href="/corrections">
                  <button className="w-full bg-green-800 hover:bg-green-900 text-white rounded-lg px-3 py-2 text-sm font-semibold transition-colors">
                    Submit Correction
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Click outside to close dropdowns */}
      {(moreOpen || researchOpen) && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => { setMoreOpen(false); setResearchOpen(false); }}
        />
      )}

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      <SiteFooter />
      <SearchModal open={searchOpen} onClose={closeSearch} />
    </div>
  );
}
