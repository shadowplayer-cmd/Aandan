import { useEffect, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { TERMS_CHAPTERS, TERMS_CLAUSES } from '../data/termsData';
import { PageRoute } from '../types/aangan';

interface TermsPageProps {
  focusClauseNumber?: number | null;
  onNavigate: (page: PageRoute) => void;
}

export function TermsPage({ focusClauseNumber, onNavigate }: TermsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<string>('All');

  useEffect(() => {
    if (focusClauseNumber) {
      setSelectedChapter('All');
      setSearchQuery('');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`clause-${focusClauseNumber}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
      return () => window.clearTimeout(timer);
    }
  }, [focusClauseNumber]);

  const q = searchQuery.trim().toLowerCase();
  const filteredClauses = TERMS_CLAUSES.filter((clause) => {
    const matchesChapter =
      selectedChapter === 'All' || clause.chapter === selectedChapter;
    const matchesSearch =
      !q ||
      String(clause.number) === q ||
      clause.title.toLowerCase().includes(q) ||
      clause.body.toLowerCase().includes(q);
    return matchesChapter && matchesSearch;
  });

  return (
    <div className="max-w-6xl w-full mx-auto px-4 md:px-gutter-xl py-6 md:py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Header */}
      <div className="flex flex-col gap-gutter-xs">
        <button
          type="button"
          onClick={() => onNavigate('booking')}
          className="inline-flex items-center gap-1.5 min-h-[44px] font-label text-label-sm text-on-surface-variant hover:text-on-surface hover:underline self-start"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Booking</span>
        </button>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          Terms &amp; Conditions
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant max-w-prose">
          Standard household service agreement governing account registration,
          verification, billing, safety protocols, and general operations.
        </p>
      </div>

      {/* Desktop Two-Column Reading Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        {/* Desktop Sticky Chapter Index */}
        <aside className="hidden lg:flex lg:col-span-3 lg:sticky lg:top-24 flex-col gap-1.5 rounded-lg bg-surface-container-low p-3 border border-outline-variant/50">
          <span className="px-3 py-1 font-label text-label-sm text-on-surface-variant">
            Sections
          </span>
          <button
            type="button"
            onClick={() => setSelectedChapter('All')}
            className={`text-left rounded-md px-3 py-2 font-label text-label-sm transition-colors ${
              selectedChapter === 'All'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
            }`}
          >
            All Sections
          </button>
          {TERMS_CHAPTERS.map((chap) => {
            const active = selectedChapter === chap;
            return (
              <button
                key={chap}
                type="button"
                onClick={() => setSelectedChapter(chap)}
                className={`text-left rounded-md px-3 py-2 font-label text-label-sm transition-colors ${
                  active
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {chap}
              </button>
            );
          })}
        </aside>

        {/* Right Reading Column */}
        <div className="lg:col-span-9 flex flex-col gap-gutter-md">
          {/* Search & Mobile Chapter Filter */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="relative w-full sm:w-80">
                <Search
                  className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search terms..."
                  aria-label="Search terms and conditions"
                  className="w-full rounded-full bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-2 min-h-[44px] text-base md:text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              {selectedChapter !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedChapter('All')}
                  className="min-h-[40px] inline-flex items-center font-label text-label-sm text-on-surface-variant hover:text-on-surface underline self-start sm:self-auto"
                >
                  Show all sections
                </button>
              )}
            </div>

            <div className="flex lg:hidden overflow-x-auto no-scrollbar gap-1.5 pb-1">
              <button
                type="button"
                onClick={() => setSelectedChapter('All')}
                className={`rounded-full px-3.5 min-h-[40px] py-1.5 font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                  selectedChapter === 'All'
                    ? 'bg-surface-container-highest text-on-surface'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                }`}
              >
                All Sections
              </button>
              {TERMS_CHAPTERS.map((chap) => {
                const active = selectedChapter === chap;
                return (
                  <button
                    key={chap}
                    type="button"
                    onClick={() => setSelectedChapter(chap)}
                    className={`rounded-full px-3.5 min-h-[40px] py-1.5 font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-surface-container-highest text-on-surface'
                        : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {chap}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle Standard Legal Document Body */}
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant/50 divide-y divide-outline-variant/40">
            {filteredClauses.length === 0 ? (
              <div className="p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                <p className="font-title text-title-md text-on-surface-variant">
                  No sections match &ldquo;{searchQuery}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedChapter('All');
                  }}
                  className="min-h-[44px] inline-flex items-center font-label text-label-sm text-on-surface-variant underline"
                >
                  Reset search
                </button>
              </div>
            ) : (
              filteredClauses.map((clause) => (
                <article
                  key={clause.number}
                  id={`clause-${clause.number}`}
                  className="px-4 sm:px-gutter-lg py-3.5 sm:py-gutter-md flex flex-col gap-1"
                >
                  <h2 className="font-body font-semibold text-body-sm text-on-surface/80">
                    {clause.number}. {clause.title}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant/85 leading-relaxed">
                    {clause.body}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
