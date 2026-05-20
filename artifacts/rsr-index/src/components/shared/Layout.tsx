import { useState, useCallback } from 'react';
import { Link, useLocation } from 'wouter';
import {
  BookOpen, AlertTriangle, Brain, Network, Globe, Users, Hash,
  Clock, Monitor, FolderOpen, Archive, FlaskConical, ShieldAlert,
  Menu, X, Search, ChevronRight,
} from 'lucide-react';
import { SearchModal } from './SearchModal';

const NAV_ITEMS = [
  { href: '/', label: 'Overview', icon: Globe },
  { href: '/index-library', label: 'INDEX Library', icon: BookOpen },
  { href: '/incident-intelligence', label: 'Incident Intelligence', icon: AlertTriangle },
  { href: '/ideology-archive', label: 'Ideology Archive', icon: Brain },
  { href: '/network-ecosystems', label: 'Network Ecosystems', icon: Network },
  { href: '/internet-culture', label: 'Internet Culture', icon: Monitor },
  { href: '/group-dossiers', label: 'Group Dossiers', icon: Users },
  { href: '/symbol-index', label: 'Symbol Index', icon: Hash },
  { href: '/timeline', label: 'Timeline', icon: Clock },
  { href: '/platform-watch', label: 'Platform Watch', icon: Monitor },
  { href: '/case-files', label: 'Case Files', icon: FolderOpen },
  { href: '/source-vault', label: 'Source Vault', icon: Archive },
  { href: '/methodology', label: 'Methodology', icon: FlaskConical },
  { href: '/ethics', label: 'Ethics & Safety', icon: ShieldAlert },
];

interface Props {
  children: React.ReactNode;
}

export function Layout({ children }: Props) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  return (
    <div className="min-h-screen bg-[#0a0b0d] flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 h-12 bg-[#0a0b0d]/95 backdrop-blur-sm border-b border-white/[0.06] flex items-center px-4 gap-4">
        <button
          className="lg:hidden text-slate-500 hover:text-slate-300"
          onClick={() => setMobileOpen(v => !v)}
          data-testid="button-mobile-menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Link href="/">
          <span className="font-['Orbitron'] text-sm font-bold text-emerald-400 tracking-widest cursor-pointer hover:text-emerald-300 transition-colors">
            RSR INDEX
          </span>
        </Link>
        <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-slate-600">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          SIGNAL ACTIVE
        </div>
        <div className="flex-1" />
        <button
          onClick={openSearch}
          className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.06] hover:border-emerald-500/30 rounded-sm px-3 py-1.5 text-xs font-mono text-slate-500 hover:text-slate-300 transition-all"
          data-testid="button-open-search"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search INDEX...</span>
          <span className="hidden sm:inline text-slate-700 ml-1">⌘K</span>
        </button>
      </header>

      <div className="flex flex-1 pt-12">
        {/* Mobile overlay */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/70 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed top-12 left-0 bottom-0 z-30 w-56 bg-[#0a0b0d] border-r border-white/[0.06] overflow-y-auto transition-transform duration-200 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="py-4">
            {mobileOpen && (
              <button
                className="absolute top-3 right-3 text-slate-600 hover:text-slate-400 lg:hidden"
                onClick={() => setMobileOpen(false)}
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <div className="px-3 pb-3 mb-1">
              <p className="font-mono text-[9px] text-slate-700 tracking-widest uppercase">Navigation</p>
            </div>

            <nav className="space-y-0.5 px-2">
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const isActive = location === href || (href !== '/' && location.startsWith(href));
                return (
                  <Link key={href} href={href}>
                    <div
                      className={`flex items-center gap-2.5 px-2 py-1.5 rounded-sm text-xs cursor-pointer transition-all group ${
                        isActive
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.03]'
                      }`}
                      data-testid={`nav-${label.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-emerald-500' : 'text-slate-600 group-hover:text-slate-400'}`} />
                      <span className="font-mono text-[11px] tracking-wide">{label}</span>
                      {isActive && <ChevronRight className="w-3 h-3 ml-auto text-emerald-600" />}
                    </div>
                  </Link>
                );
              })}
            </nav>

            <div className="px-4 mt-6 pt-4 border-t border-white/[0.04]">
              <p className="font-mono text-[9px] text-slate-700 leading-relaxed">
                PUBLIC RESEARCH SYSTEM<br />
                NO GLORIFICATION<br />
                VICTIM-CENTERED<br />
                SOURCE-VERIFIED
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 lg:ml-56 min-w-0">
          {children}
        </main>
      </div>

      <SearchModal open={searchOpen} onClose={closeSearch} />
    </div>
  );
}
