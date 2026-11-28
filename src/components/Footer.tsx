import { UI_COPY } from '../constants/translations';
import { CurrencyCode, Language } from '../types/rail';

interface FooterProps {
  language: Language;
  currency: CurrencyCode;
  onLanguageChange: (lang: Language) => void;
  onCurrencyChange: (curr: CurrencyCode) => void;
  onNavigate: (sectionId: string) => void;
  onScrollTop: () => void;
}

export function Footer({
  language,
  currency,
  onLanguageChange,
  onCurrencyChange,
  onNavigate,
  onScrollTop,
}: FooterProps) {
  const f = UI_COPY[language].footer;
  const nav = UI_COPY[language].nav;

  return (
    <footer className="bg-[#0f1712] text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onScrollTop();
              }}
              className="font-display text-2xl font-extrabold tracking-tight text-white inline-block"
            >
              VeloRail
            </a>
            <p className="mt-3 text-sm text-[#a6b8ac] max-w-sm leading-relaxed">
              {f.desc}
            </p>

            {/* Footer language & currency quick controls */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onLanguageChange(language === 'id' ? 'en' : 'id')}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-[#d4dfd7] transition-colors cursor-pointer"
              >
                {language === 'id' ? 'Bahasa: Indonesia' : 'Language: English'}
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange(currency === 'IDR' ? 'USD' : 'IDR')}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-xs font-medium text-[#6ee787] transition-colors cursor-pointer"
              >
                {currency === 'IDR' ? 'IDR (Rp)' : 'USD ($)'}
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display font-bold text-sm text-white mb-3">
              {f.navTitle}
            </h3>
            <ul className="space-y-2 text-sm text-[#a6b8ac]">
              <li>
                <a
                  href="#book"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('book');
                  }}
                  className="hover:text-[#6ee787] transition-colors"
                >
                  {nav.book}
                </a>
              </li>
              <li>
                <a
                  href="#trips"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('trips');
                  }}
                  className="hover:text-[#6ee787] transition-colors"
                >
                  {nav.trips}
                </a>
              </li>
              <li>
                <a
                  href="#routes"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('routes');
                  }}
                  className="hover:text-[#6ee787] transition-colors"
                >
                  {nav.routes}
                </a>
              </li>
              <li>
                <a
                  href="#stations"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('stations');
                  }}
                  className="hover:text-[#6ee787] transition-colors"
                >
                  {nav.stations}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-[#6ee787] transition-colors"
                >
                  {nav.support}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display font-bold text-sm text-white mb-3">
              {f.hubsTitle}
            </h3>
            <p className="text-sm text-[#a6b8ac] leading-relaxed">
              Wroclaw Glowny · Krakow Glowny · Warszawa Centralna · Gdansk Glowny · Poznan Glowny
            </p>
            <p className="mt-3 text-xs text-[#839689]">{f.deskLine}</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#839689]">
          <p>{f.copyright}</p>
          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex items-center gap-1.5 text-[#a6b8ac] hover:text-[#6ee787] transition-colors cursor-pointer"
          >
            <span>{f.returnTop}</span>
            <i className="ri-arrow-up-line" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
