import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { UI_COPY } from '../constants/translations';
import { SectionId } from '../hooks/useLenisScroll';
import { CurrencyCode, Language } from '../types/rail';

interface NavbarProps {
  activeSection: SectionId;
  upcomingCount: number;
  language: Language;
  currency: CurrencyCode;
  onLanguageChange: (lang: Language) => void;
  onCurrencyChange: (curr: CurrencyCode) => void;
  onNavigate: (sectionId: string) => void;
  onScrollTop: () => void;
}

export function Navbar({
  activeSection,
  upcomingCount,
  language,
  currency,
  onLanguageChange,
  onCurrencyChange,
  onNavigate,
  onScrollTop,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[language].nav;
  const ctrl = UI_COPY[language].controls;

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'book', label: t.book },
    { id: 'trips', label: t.trips },
    { id: 'routes', label: t.routes },
    { id: 'stations', label: t.stations },
    { id: 'contact', label: t.support },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#f2f5f1]/90 backdrop-blur-md border-b border-[#0f1712]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onScrollTop();
          }}
          className="font-display text-xl font-extrabold tracking-tight text-[#0f1712] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e6b3a] rounded"
        >
          VeloRail
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e6b3a] rounded ${
                  isActive
                    ? 'text-[#0f1712] font-semibold'
                    : 'text-[#4c5b51] hover:text-[#0f1712]'
                }`}
              >
                {item.label}
                {item.id === 'trips' && upcomingCount > 0 ? (
                  <span className="ml-1.5 font-mono text-xs tabular-nums text-[#1e6b3a]">
                    ({upcomingCount})
                  </span>
                ) : null}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1e6b3a] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('book')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0f1712] hover:bg-[#1e6b3a] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6b3a]"
          >
            <i className="ri-ticket-2-line text-base" aria-hidden="true" />
            <span>{t.bookSeat}</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#0f1712]/15 bg-white text-[#0f1712] hover:bg-[#e7ede5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a]"
          >
            <i
              className={mobileMenuOpen ? 'ri-close-line text-xl' : 'ri-menu-3-line text-xl'}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-white border-t border-[#0f1712]/10"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#e7ede5] text-[#0f1712] font-semibold'
                        : 'text-[#4c5b51] hover:bg-[#f2f5f1] hover:text-[#0f1712]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.id === 'trips' && upcomingCount > 0 ? (
                      <span className="font-mono text-xs tabular-nums text-[#1e6b3a]">
                        {upcomingCount} {t.activeSuffix}
                      </span>
                    ) : (
                      <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              {/* Language & Currency selectors inside mobile drawer */}
              <div className="pt-3 mt-2 border-t border-[#0f1712]/10 grid grid-cols-2 gap-2.5">
                <div>
                  <span className="block text-[11px] font-medium text-[#55645a] mb-1">
                    {ctrl.languageLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#f2f5f1] rounded-xl">
                    <button
                      type="button"
                      onClick={() => onLanguageChange('id')}
                      className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        language === 'id' ? 'bg-[#0f1712] text-white' : 'text-[#4c5b51]'
                      }`}
                    >
                      ID
                    </button>
                    <button
                      type="button"
                      onClick={() => onLanguageChange('en')}
                      className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        language === 'en' ? 'bg-[#0f1712] text-white' : 'text-[#4c5b51]'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-[#55645a] mb-1">
                    {ctrl.currencyLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#f2f5f1] rounded-xl">
                    <button
                      type="button"
                      onClick={() => onCurrencyChange('IDR')}
                      className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        currency === 'IDR' ? 'bg-[#0f1712] text-white' : 'text-[#4c5b51]'
                      }`}
                    >
                      IDR
                    </button>
                    <button
                      type="button"
                      onClick={() => onCurrencyChange('USD')}
                      className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        currency === 'USD' ? 'bg-[#0f1712] text-white' : 'text-[#4c5b51]'
                      }`}
                    >
                      USD
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleNavClick('book')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0f1712] hover:bg-[#1e6b3a] rounded-xl transition-colors cursor-pointer"
                >
                  <i className="ri-ticket-2-line text-base" aria-hidden="true" />
                  <span>{t.bookSeat}</span>
                </button>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
