import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { LEGAL_NAV, PRIMARY_NAV, SITE_CONFIG } from '../data/siteConfig';
import { TOOLS } from '../data/tools';

export function Layout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FC] text-[#071B46]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#071B46] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Header: strict 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-[#071B46]/8 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Official CreatorClick logo preserved untouched */}
          <Link
            to="/"
            aria-label="CreatorClick Home"
            className="flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-[#4388E8]"
          >
            <img
              src={SITE_CONFIG.logoUrl}
              alt="CreatorClick — Create Better. Click Smarter."
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          {/* Zone 2: Clean single-line text nav links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#071B46] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[#F5222D]'
                      : 'text-[#071B46]/70 hover:text-[#071B46]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile menu button */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/tools"
              className="hidden min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#F5222D] px-5 py-2 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(245,34,45,0.55)] transition-all duration-150 hover:bg-[#D4131E] md:inline-flex"
            >
              Explore Tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#071B46]/12 text-[#071B46] transition-colors hover:bg-[#F5F7FC] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-[#071B46]/8 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
          >
            <ul className="space-y-1">
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#EBF3FE] text-[#071B46]'
                          : 'text-[#071B46]/75 hover:bg-[#F5F7FC] hover:text-[#071B46]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link
              to="/tools"
              className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5222D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#D4131E]"
            >
              Explore Tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer on Deep Navy */}
      <footer className="mt-20 bg-[#071B46] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand column — official logo kept untouched inside clean white plate */}
            <div className="space-y-4">
              <Link
                to="/"
                aria-label="CreatorClick Home"
                className="inline-flex rounded-xl bg-white px-4 py-2.5 shadow-sm"
              >
                <img
                  src={SITE_CONFIG.logoUrl}
                  alt="CreatorClick — Create Better. Click Smarter."
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="font-display text-sm font-semibold text-white/95">
                {SITE_CONFIG.tagline}
              </p>
              <p className="max-w-xs text-sm leading-relaxed text-white/70">
                Free browser-based YouTube tools built for creators worldwide. Zero registration and local image processing for complete privacy.
              </p>
            </div>

            {/* Thumbnail & Title Tools */}
            <div>
              <h2 className="font-display text-sm font-bold text-white">YouTube Tools</h2>
              <ul className="mt-4 space-y-2.5">
                {TOOLS.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      to={tool.path}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explore */}
            <div>
              <h2 className="font-display text-sm font-bold text-white">Explore</h2>
              <ul className="mt-4 space-y-2.5">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="font-display text-sm font-bold text-white">Legal & Trust</h2>
              <ul className="mt-4 space-y-2.5">
                {LEGAL_NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-white/55">
                CreatorClick is an independent utility platform and is not affiliated with or endorsed by YouTube or Google.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} CreatorClick. All rights reserved.</p>
            <p>Local browser processing · No account required</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
