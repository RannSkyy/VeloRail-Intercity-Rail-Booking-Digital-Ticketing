import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { POPULAR_CORRIDORS, STATIONS } from '../constants/railData';
import { UI_COPY } from '../constants/translations';
import {
  CorridorRoute,
  CurrencyCode,
  Language,
  RegionFilter,
  Station,
} from '../types/rail';
import { filterStations, formatCurrency } from '../utils/booking';
import { SplitTextHeading } from './SplitTextHeading';

interface RoutesAndStationsProps {
  language: Language;
  currency: CurrencyCode;
  onSelectCorridor: (corridor: CorridorRoute) => void;
  onInspectStation: (station: Station) => void;
}

export function RoutesAndStations({
  language,
  currency,
  onSelectCorridor,
  onInspectStation,
}: RoutesAndStationsProps) {
  const [stationQuery, setStationQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const t = UI_COPY[language].routes;

  const regionTabs: { id: RegionFilter; label: string }[] = [
    { id: 'all', label: t.regions.all },
    { id: 'south', label: t.regions.south },
    { id: 'central', label: t.regions.central },
    { id: 'baltic', label: t.regions.baltic },
  ];

  const filteredStations = useMemo(
    () => filterStations(STATIONS, stationQuery, regionFilter),
    [stationQuery, regionFilter]
  );

  return (
    <>
      {/* Popular Express Corridors */}
      <section id="routes" className="py-14 sm:py-20 border-b border-[#0f1712]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#1e6b3a] tracking-wide mb-2">
                {t.corridorsKicker}
              </p>
              <SplitTextHeading
                as="h2"
                text={t.corridorsHeading}
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f1712]"
              />
            </div>
            <p className="text-sm text-[#4c5b51] max-w-md">{t.corridorsDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {POPULAR_CORRIDORS.map((corridor, idx) => (
              <motion.article
                key={corridor.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-[24px] border border-[#0f1712]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#55645a] mb-3">
                    <span className="font-mono font-semibold text-[#1e6b3a]">
                      {corridor.trainCode}
                    </span>
                    <span className="font-mono tabular-nums">{corridor.durationLabel}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0f1712]">
                    {corridor.title}
                  </h3>
                  <p className="text-xs text-[#4c5b51] mt-1.5">
                    {corridor.highlight} · {corridor.frequency}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0f1712]/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-[#55645a]">{t.fromLabel}</div>
                    <div className="font-mono text-lg sm:text-xl font-extrabold tabular-nums text-[#0f1712]">
                      {formatCurrency(corridor.startingPrice, currency)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCorridor(corridor)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0f1712] hover:bg-[#1e6b3a] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a]"
                  >
                    <span>{t.selectRoute}</span>
                    <i className="ri-arrow-right-up-line text-sm" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Station Directory & Live Departures */}
      <section
        id="stations"
        className="py-14 sm:py-20 bg-[#e7ede5]/45 border-b border-[#0f1712]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-[#1e6b3a] tracking-wide mb-2">
                {t.stationsKicker}
              </p>
              <SplitTextHeading
                as="h2"
                text={t.stationsHeading}
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f1712]"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <label htmlFor="station-search-input" className="sr-only">
                  {t.searchAria}
                </label>
                <i
                  className="ri-search-line text-[#55645a] absolute left-3.5 top-1/2 -translate-y-1/2 text-base"
                  aria-hidden="true"
                />
                <input
                  id="station-search-input"
                  type="search"
                  value={stationQuery}
                  onChange={(e) => setStationQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#0f1712]/15 text-sm text-[#0f1712] placeholder:text-[#6f7e74] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a]"
                />
              </div>

              <div
                role="tablist"
                aria-label={t.stationsHeading}
                className="flex items-center gap-1 p-1 bg-white rounded-xl border border-[#0f1712]/10 overflow-x-auto no-scrollbar"
              >
                {regionTabs.map((tab) => {
                  const active = regionFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setRegionFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0f1712] text-white'
                          : 'text-[#4c5b51] hover:text-[#0f1712]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredStations.length === 0 ? (
            <div className="bg-white rounded-[24px] border border-[#0f1712]/10 p-10 text-center">
              <p className="font-display font-bold text-lg text-[#0f1712]">
                {t.noStationsMatch} &ldquo;{stationQuery}&rdquo;
              </p>
              <p className="text-sm text-[#4c5b51] mt-1">{t.noStationsHint}</p>
              <button
                type="button"
                onClick={() => {
                  setStationQuery('');
                  setRegionFilter('all');
                }}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#0f1712] text-white text-xs font-semibold cursor-pointer"
              >
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredStations.map((station, idx) => (
                <motion.article
                  key={station.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-[24px] border border-[#0f1712]/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="font-mono text-xs font-bold text-[#1e6b3a]">
                        {station.code}
                      </span>
                      <span className="text-xs text-[#55645a] tabular-nums">
                        {station.platforms} {t.platforms} · {station.dailyDepartures}{' '}
                        {t.dailyTrains}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0f1712]">
                      {station.name}
                    </h3>
                    <p className="text-xs text-[#55645a] mt-1">{station.address}</p>

                    <div className="mt-4 pt-4 border-t border-[#0f1712]/10 text-xs text-[#435248] leading-relaxed">
                      {station.amenities.join(' · ')}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <div className="text-xs text-[#55645a]">
                      {t.nextLabel}:{' '}
                      <span className="font-mono font-semibold text-[#0f1712]">
                        {station.nextDepartures[0].time}
                      </span>{' '}
                      {station.nextDepartures[0].trainCode}
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectStation(station)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f2f5f1] hover:bg-[#0f1712] text-[#0f1712] hover:text-white border border-[#0f1712]/10 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a]"
                    >
                      <i className="ri-time-line text-sm" aria-hidden="true" />
                      <span>{t.departuresBtn}</span>
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
