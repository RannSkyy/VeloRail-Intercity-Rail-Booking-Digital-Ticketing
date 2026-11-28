import { motion } from 'motion/react';
import { UI_COPY } from '../constants/translations';
import { CurrencyCode, Language } from '../types/rail';
import { formatCurrency } from '../utils/booking';
import { SplitTextHeading } from './SplitTextHeading';

interface HeroSectionProps {
  language: Language;
  currency: CurrencyCode;
  onLanguageChange: (lang: Language) => void;
  onCurrencyChange: (curr: CurrencyCode) => void;
  onBookNow: () => void;
  onViewPass: () => void;
  onQuickSelectFeatured: () => void;
}

export function HeroSection({
  language,
  currency,
  onLanguageChange,
  onCurrencyChange,
  onBookNow,
  onViewPass,
  onQuickSelectFeatured,
}: HeroSectionProps) {
  const t = UI_COPY[language].hero;
  const ctrl = UI_COPY[language].controls;

  return (
    <section
      id="top"
      className="relative pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#0f1712]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Utility Preferences Strip: Language (ID/EN) & Currency (IDR/USD) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-7 mb-7 border-b border-[#0f1712]/10">
          <p className="text-xs sm:text-sm font-medium text-[#1e6b3a] tracking-wide">
            {t.network}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label={ctrl.languageLabel}
              className="inline-flex items-center gap-1 p-1 bg-white rounded-xl border border-[#0f1712]/10"
            >
              <span className="px-2 text-[11px] font-medium text-[#55645a] inline-flex items-center gap-1">
                <i className="ri-global-line text-xs" aria-hidden="true" />
                <span className="hidden sm:inline">{ctrl.languageLabel}</span>
              </span>
              <button
                type="button"
                aria-pressed={language === 'id'}
                onClick={() => onLanguageChange('id')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  language === 'id'
                    ? 'bg-[#0f1712] text-white'
                    : 'text-[#4c5b51] hover:text-[#0f1712]'
                }`}
              >
                Indonesia
              </button>
              <button
                type="button"
                aria-pressed={language === 'en'}
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#0f1712] text-white'
                    : 'text-[#4c5b51] hover:text-[#0f1712]'
                }`}
              >
                English
              </button>
            </div>

            {/* Currency Switcher */}
            <div
              role="group"
              aria-label={ctrl.currencyLabel}
              className="inline-flex items-center gap-1 p-1 bg-white rounded-xl border border-[#0f1712]/10"
            >
              <span className="px-2 text-[11px] font-medium text-[#55645a] inline-flex items-center gap-1">
                <i className="ri-coins-line text-xs" aria-hidden="true" />
                <span className="hidden sm:inline">{ctrl.currencyLabel}</span>
              </span>
              <button
                type="button"
                aria-pressed={currency === 'IDR'}
                onClick={() => onCurrencyChange('IDR')}
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  currency === 'IDR'
                    ? 'bg-[#0f1712] text-[#6ee787]'
                    : 'text-[#4c5b51] hover:text-[#0f1712]'
                }`}
              >
                IDR (Rp)
              </button>
              <button
                type="button"
                aria-pressed={currency === 'USD'}
                onClick={() => onCurrencyChange('USD')}
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-[#0f1712] text-[#6ee787]'
                    : 'text-[#4c5b51] hover:text-[#0f1712]'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <SplitTextHeading
                as="h1"
                immediate
                text={t.headline}
                className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[#0f1712] leading-[1.08] max-w-2xl"
              />

              <p className="mt-5 text-base sm:text-lg text-[#435248] leading-relaxed max-w-xl">
                {t.subcopy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookNow}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0f1712] bg-[#5ce686] hover:bg-[#4ad875] active:scale-[0.98] rounded-xl transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6b3a]"
                >
                  <i className="ri-train-line text-lg" aria-hidden="true" />
                  <span>{t.bookNow}</span>
                </button>

                <button
                  type="button"
                  onClick={onViewPass}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0f1712] bg-white hover:bg-[#e7ede5] border border-[#0f1712]/15 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6b3a]"
                >
                  <i className="ri-qr-code-line text-lg text-[#1e6b3a]" aria-hidden="true" />
                  <span>{t.viewPass}</span>
                </button>
              </div>
            </div>

            {/* Clean unboxed key figures row */}
            <div className="mt-10 pt-6 border-t border-[#0f1712]/10 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold tabular-nums text-[#0f1712]">
                  3h 10m
                </div>
                <div className="text-xs text-[#55645a] mt-0.5">{t.statRoute}</div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold tabular-nums text-[#0f1712]">
                  64
                </div>
                <div className="text-xs text-[#55645a] mt-0.5">{t.statSeats}</div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold tabular-nums text-[#0f1712]">
                  98.4%
                </div>
                <div className="text-xs text-[#55645a] mt-0.5">{t.statOnTime}</div>
              </div>
            </div>
          </div>

          {/* Right Featured Live Express Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-[26px] bg-[#0f1712] text-white p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[#1d2c22] text-[#6ee787] font-mono text-xs font-semibold">
                      IC+
                    </span>
                    <span className="text-sm font-medium text-[#d4dfd7]">
                      IC 6120 Express Intercity
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#9cb0a2] tabular-nums">
                    22 Aug
                  </span>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 sm:gap-4">
                  <div className="shrink-0">
                    <div className="font-mono text-xl sm:text-3xl font-bold tabular-nums whitespace-nowrap">
                      7:25 AM
                    </div>
                    <div className="text-xs sm:text-sm text-[#a6b8ac] mt-1">
                      Wroclaw Glowny
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col items-center px-1 sm:px-2 min-w-[68px]">
                    <span className="font-mono text-xs text-[#6ee787] tabular-nums whitespace-nowrap mb-2">
                      3h 10m
                    </span>
                    <div className="w-full flex items-center">
                      <span className="w-2 h-2 rounded-full bg-[#6ee787] shrink-0" />
                      <div className="flex-1 h-px bg-[#6ee787]/50 relative">
                        <i
                          className="ri-train-fill text-[#6ee787] text-sm absolute left-1/2 -translate-x-1/2 -top-2.5 bg-[#0f1712] px-1"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="w-2 h-2 rounded-full border border-[#6ee787] shrink-0" />
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono text-xl sm:text-3xl font-bold tabular-nums whitespace-nowrap">
                      10:35 AM
                    </div>
                    <div className="text-xs sm:text-sm text-[#a6b8ac] mt-1">
                      Krakow Glowny
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <div className="flex items-end justify-between gap-4 mb-5">
                  <div>
                    <div className="text-xs text-[#9cb0a2]">{t.featuredMeta}</div>
                    <div className="text-sm text-[#d4dfd7] mt-1">{t.featuredDesc}</div>
                  </div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-white shrink-0">
                    {formatCurrency(48, currency)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onQuickSelectFeatured}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#5ce686] hover:bg-[#4ad875] text-[#0f1712] text-sm font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce686]"
                >
                  <span>{t.selectSeatBtn}</span>
                  <i className="ri-arrow-right-line text-base" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
