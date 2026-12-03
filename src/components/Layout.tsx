import { ReactNode, useEffect, useState } from 'react';
import {
  CalendarCheck,
  Home,
  Menu,
  Scale,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { PageRoute } from '../types/aangan';
import { AanganLogo } from './AanganLogo';

interface LayoutProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  children: ReactNode;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'comparison', label: 'Classical vs. Premium' },
  { id: 'booking', label: 'Book a worker' },
  { id: 'hiring', label: 'Hiring Hub' },
  { id: 'safety', label: 'Safety portal' },
];

const MOBILE_TABS: {
  id: PageRoute;
  label: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'comparison', label: 'Plans', icon: Scale },
  { id: 'booking', label: 'Book', icon: CalendarCheck },
  { id: 'hiring', label: 'Hire', icon: Users },
  { id: 'safety', label: 'Safety', icon: ShieldCheck },
];

export function Layout({ currentPage, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased pb-16 md:pb-0">
      {/* Shared Top Navigation */}
      <header className="relative md:sticky md:top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-gutter-xl py-2.5 md:py-3.5 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Clean Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 min-h-[44px] shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-lg"
          >
            <AanganLogo className="w-9 h-9 md:w-10 md:h-10 shrink-0" />
            <span className="font-headline text-title-lg text-on-surface leading-tight whitespace-nowrap shrink-0">
              Aangan
            </span>
          </button>

          {/* Zone 2: Single-Line Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`font-label text-sm lg:text-label-lg py-1.5 whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                    isActive
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-on-surface border-b-2 border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('booking')}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-md lg:px-gutter-lg py-2.5 min-h-[44px] text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Book trial visit</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-on-surface border border-outline-variant active:scale-95 transition-transform"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-outline-variant bg-surface px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-left px-4 min-h-[44px] flex items-center rounded-lg font-label text-label-lg transition-colors ${
                    isActive
                      ? 'bg-surface-variant text-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('terms')}
              className={`text-left px-4 min-h-[44px] flex items-center rounded-lg font-label text-label-lg transition-colors ${
                currentPage === 'terms'
                  ? 'bg-surface-variant text-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              Terms &amp; Conditions
            </button>
            <a
              href="tel:18002024490"
              className="px-4 min-h-[44px] flex items-center font-mono text-mono-sm text-secondary"
            >
              Helpline: 1800-202-4490
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1 flex flex-col">{children}</main>

      {/* Shared Footer */}
      <footer className="bg-surface-container border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-gutter-xl py-8 md:py-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <AanganLogo className="w-9 h-9 shrink-0" />
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-title-md text-on-surface">
                Aangan Home Care
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Verified daily cooks &amp; cleaners exclusively in Purba
                Medinipur district, West Bengal — mainly Haldia &amp; Tamluk.
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-2 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => handleNav('comparison')}
              className="text-left min-h-[40px] font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              Classical vs. Premium
            </button>
            <button
              type="button"
              onClick={() => handleNav('booking')}
              className="text-left min-h-[40px] font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              Book a worker
            </button>
            <button
              type="button"
              onClick={() => handleNav('hiring')}
              className="text-left min-h-[40px] font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              Hiring Hub
            </button>
            <button
              type="button"
              onClick={() => handleNav('safety')}
              className="text-left min-h-[40px] font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              Camera safety portal
            </button>
            <button
              type="button"
              onClick={() => handleNav('terms')}
              className="text-left min-h-[40px] font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              Terms &amp; Conditions
            </button>
            <a
              href="tel:18002024490"
              className="inline-flex items-center min-h-[40px] font-mono text-mono-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
            >
              HELPLINE: 1800-202-4490
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Thumb Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-outline-variant pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-14 items-center">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentPage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNav(tab.id)}
                className={`flex flex-col items-center justify-center min-h-[44px] h-full gap-0.5 transition-colors ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface-variant active:text-on-surface'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.75]'}`}
                  aria-hidden="true"
                />
                <span className="font-label text-[11px] leading-none font-semibold whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
