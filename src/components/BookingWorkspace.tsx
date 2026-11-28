import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ADDITIONAL_OPTIONS,
  DATE_OPTIONS,
  STATIONS,
} from '../constants/railData';
import { UI_COPY } from '../constants/translations';
import {
  CabinClass,
  CurrencyCode,
  Language,
  SortFilter,
  Ticket,
  TrainCar,
  TrainService,
  TripType,
} from '../types/rail';
import { formatCurrency, getStationById } from '../utils/booking';
import { SplitTextHeading } from './SplitTextHeading';

interface BookingWorkspaceProps {
  language: Language;
  currency: CurrencyCode;
  tripType: TripType;
  onTripTypeChange: (type: TripType) => void;
  fromStationId: string;
  toStationId: string;
  onFromStationChange: (id: string) => void;
  onToStationChange: (id: string) => void;
  onSwapStations: () => void;
  selectedDateId: string;
  onDateChange: (id: string) => void;
  sortFilter: SortFilter;
  onSortFilterChange: (filter: SortFilter) => void;
  availableTrains: TrainService[];
  selectedTrain: TrainService | undefined;
  onSelectTrain: (trainId: string) => void;
  cabinClass: CabinClass;
  onCabinClassChange: (cabin: CabinClass) => void;
  trainCars: TrainCar[];
  selectedCarNumber: number;
  onSelectCar: (carNumber: number) => void;
  selectedSeatNumber: number | null;
  onSelectSeat: (seatNumber: number) => void;
  selectedOptionIds: string[];
  onToggleOption: (optionId: string) => void;
  totalPrice: number;
  archivedTickets: Ticket[];
  onRebookArchived: (ticket: Ticket) => void;
  onOpenCheckout: () => void;
}

export function BookingWorkspace({
  language,
  currency,
  tripType,
  onTripTypeChange,
  fromStationId,
  toStationId,
  onFromStationChange,
  onToStationChange,
  onSwapStations,
  selectedDateId,
  onDateChange,
  sortFilter,
  onSortFilterChange,
  availableTrains,
  selectedTrain,
  onSelectTrain,
  cabinClass,
  onCabinClassChange,
  trainCars,
  selectedCarNumber,
  onSelectCar,
  selectedSeatNumber,
  onSelectSeat,
  selectedOptionIds,
  onToggleOption,
  totalPrice,
  archivedTickets,
  onRebookArchived,
  onOpenCheckout,
}: BookingWorkspaceProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const t = UI_COPY[language].booking;

  const fromStation = getStationById(fromStationId);
  const toStation = getStationById(toStationId);
  const selectedDate =
    DATE_OPTIONS.find((d) => d.id === selectedDateId) ?? DATE_OPTIONS[2];
  const activeCar =
    trainCars.find((c) => c.carNumber === selectedCarNumber) ?? trainCars[0];
  const availableSeatsInCar = activeCar.seats.filter((s) => s.isAvailable).length;

  const isSameStation = fromStationId === toStationId;
  const canProceedCheckout =
    Boolean(selectedTrain) && selectedSeatNumber !== null && !isSameStation;

  const filterLabels: Record<SortFilter, string> = {
    fastest: t.filterFastest,
    cheapest: t.filterCheapest,
    earliest: t.filterEarliest,
    'express-only': t.filterExpress,
  };

  return (
    <section id="book" className="py-14 sm:py-20 border-b border-[#0f1712]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#1e6b3a] tracking-wide mb-2">
              {t.kicker}
            </p>
            <SplitTextHeading
              as="h2"
              text={t.heading}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f1712]"
            />
          </div>
          <p className="text-sm text-[#4c5b51] max-w-md">{t.subtitle}</p>
        </div>

        {/* Two-column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT PANEL: Book Tickets */}
          <div className="lg:col-span-6 bg-white rounded-[28px] border border-[#0f1712]/10 p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full bg-[#0f1712] text-[#6ee787] font-display font-bold text-sm flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  JC
                </div>
                <div>
                  <div className="text-xs text-[#55645a]">{t.welcome}</div>
                  <div className="font-display font-bold text-base text-[#0f1712]">
                    Jasper Collins
                  </div>
                </div>
              </div>
              <div className="text-xs font-mono text-[#1e6b3a] tabular-nums">
                {selectedDate.day} {selectedDate.month} 2026
              </div>
            </div>

            {/* Trip Type Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Trip type"
              className="grid grid-cols-3 gap-1.5 p-1 bg-[#e7ede5] rounded-2xl mb-6"
            >
              {(
                [
                  { id: 'one-way', label: t.oneWay },
                  { id: 'round-trip', label: t.roundTrip },
                  { id: 'archive', label: t.archive },
                ] as { id: TripType; label: string }[]
              ).map((tab) => {
                const active = tripType === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => onTripTypeChange(tab.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a] ${
                      active
                        ? 'bg-[#0f1712] text-white shadow-sm'
                        : 'text-[#4c5b51] hover:text-[#0f1712]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {tripType === 'archive' ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg text-[#0f1712]">
                    {t.pastJourneys}
                  </h3>
                  <span className="text-xs text-[#55645a]">
                    {archivedTickets.length} {t.archivedCount}
                  </span>
                </div>
                {archivedTickets.length === 0 ? (
                  <div className="py-10 px-4 text-center rounded-2xl bg-[#f2f5f1] border border-[#0f1712]/10">
                    <i
                      className="ri-archive-line text-3xl text-[#55645a]"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-sm font-medium text-[#0f1712]">
                      {t.noArchivedTitle}
                    </p>
                    <p className="text-xs text-[#55645a] mt-1">
                      {t.noArchivedDesc}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {archivedTickets.map((ticket) => (
                      <motion.div
                        key={ticket.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -2 }}
                        className="p-4 rounded-2xl bg-[#f2f5f1] border border-[#0f1712]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="text-xs font-mono text-[#55645a]">
                            {ticket.reference} · {ticket.dateLabel}
                          </div>
                          <div className="font-display font-bold text-base text-[#0f1712] mt-0.5">
                            {ticket.fromStation} → {ticket.toStation}
                          </div>
                          <div className="text-xs text-[#4c5b51] mt-1">
                            {ticket.trainName} · {t.carWord} {ticket.carNumber} ·{' '}
                            {t.seatWord} {ticket.seatNumber}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRebookArchived(ticket)}
                          className="px-4 py-2.5 rounded-xl bg-[#0f1712] hover:bg-[#1e6b3a] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                        >
                          {t.bookAgain}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Origin & Destination Card with Swap */}
                <div className="relative bg-[#e7ede5]/70 border border-[#0f1712]/10 rounded-2xl p-4 mb-5">
                  <div className="flex items-start gap-3">
                    <div
                      className="flex flex-col items-center pt-3 shrink-0"
                      aria-hidden="true"
                    >
                      <span className="w-2.5 h-2.5 rounded-full border-2 border-[#44a862] bg-white" />
                      <span className="w-px h-10 border-l border-dashed border-[#44a862]/70 my-1" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#44a862]" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-3 pr-12">
                      <div>
                        <label
                          htmlFor="from-station-select"
                          className="block text-xs font-medium text-[#55645a] mb-0.5"
                        >
                          {t.from}
                        </label>
                        <select
                          id="from-station-select"
                          value={fromStationId}
                          onChange={(e) => onFromStationChange(e.target.value)}
                          className="w-full bg-transparent font-display font-bold text-base text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a] rounded py-1 cursor-pointer"
                        >
                          {STATIONS.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name} ({s.code})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="h-px bg-[#0f1712]/10" />

                      <div>
                        <label
                          htmlFor="to-station-select"
                          className="block text-xs font-medium text-[#55645a] mb-0.5"
                        >
                          {t.to}
                        </label>
                        <select
                          id="to-station-select"
                          value={toStationId}
                          onChange={(e) => onToStationChange(e.target.value)}
                          className="w-full bg-transparent font-display font-bold text-base text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a] rounded py-1 cursor-pointer"
                        >
                          {STATIONS.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name} ({s.code})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onSwapStations}
                      aria-label={t.swapAria}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white hover:bg-[#0f1712] text-[#0f1712] hover:text-white border border-[#0f1712]/10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a]"
                    >
                      <i className="ri-arrow-up-down-line text-lg" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Date Strip */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-[#55645a]">
                      {t.departureDate}
                    </span>
                    <span className="text-xs font-mono text-[#1e6b3a]">
                      {selectedDate.weekday}, {selectedDate.day} {selectedDate.month}
                    </span>
                  </div>
                  <div
                    role="radiogroup"
                    aria-label={t.departureDate}
                    className="grid grid-cols-7 gap-1.5"
                  >
                    {DATE_OPTIONS.map((date) => {
                      const active = date.id === selectedDateId;
                      return (
                        <button
                          key={date.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onDateChange(date.id)}
                          className={`relative flex flex-col items-center justify-center py-2.5 px-1 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a] ${
                            active
                              ? 'bg-white border-[#0f1712] shadow-sm text-[#0f1712]'
                              : 'bg-[#f2f5f1] border-transparent text-[#55645a] hover:bg-[#e7ede5] hover:text-[#0f1712]'
                          }`}
                        >
                          {active ? (
                            <span
                              aria-hidden="true"
                              className="w-5 h-1 rounded-full bg-[#44a862] mb-1"
                            />
                          ) : null}
                          <span className="font-mono text-sm sm:text-base font-bold tabular-nums leading-tight">
                            {date.day}
                          </span>
                          <span className="text-[11px] leading-tight mt-0.5">
                            {date.month}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Train List Header + Functional Filter Dropdown */}
                <div className="flex items-center justify-between gap-3 mb-4 relative">
                  <h3 className="font-display font-bold text-lg text-[#0f1712]">
                    {filterLabels[sortFilter]}
                  </h3>

                  <div className="relative">
                    <button
                      type="button"
                      aria-expanded={filterOpen}
                      aria-haspopup="listbox"
                      onClick={() => setFilterOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f2f5f1] hover:bg-[#e7ede5] border border-[#0f1712]/10 text-xs font-semibold text-[#0f1712] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a]"
                    >
                      <i className="ri-filter-3-line text-sm" aria-hidden="true" />
                      <span>{t.filter}</span>
                    </button>

                    {filterOpen ? (
                      <div
                        role="listbox"
                        aria-label={t.filter}
                        className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-[#0f1712]/15 shadow-lg py-1.5 z-20"
                      >
                        {(
                          [
                            { id: 'fastest', label: t.filterFastest },
                            { id: 'cheapest', label: t.filterCheapest },
                            { id: 'earliest', label: t.filterEarliest },
                            { id: 'express-only', label: t.filterExpress },
                          ] as { id: SortFilter; label: string }[]
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            role="option"
                            type="button"
                            aria-selected={sortFilter === opt.id}
                            onClick={() => {
                              onSortFilterChange(opt.id);
                              setFilterOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                              sortFilter === opt.id
                                ? 'bg-[#e7ede5] text-[#0f1712] font-semibold'
                                : 'text-[#4c5b51] hover:bg-[#f2f5f1] hover:text-[#0f1712]'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {sortFilter === opt.id ? (
                              <i className="ri-check-line text-[#1e6b3a]" aria-hidden="true" />
                            ) : null}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Train Results */}
                {isSameStation ? (
                  <div className="p-6 rounded-2xl bg-[#fef3c7] border border-[#d97706]/30 text-sm text-[#78350f]">
                    {t.sameStationErr}
                  </div>
                ) : availableTrains.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-[#f2f5f1] border border-[#0f1712]/10 text-center">
                    <p className="text-sm font-semibold text-[#0f1712]">
                      {t.noTrainsErr}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSortFilterChange('fastest')}
                      className="mt-3 px-4 py-2 rounded-xl bg-[#0f1712] text-white text-xs font-semibold cursor-pointer"
                    >
                      {t.resetFilter}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {availableTrains.map((train, index) => {
                      const isSelected = selectedTrain?.id === train.id;
                      const displayPrice =
                        cabinClass === '1st'
                          ? train.firstClassPrice
                          : train.secondClassPrice;
                      const seatsLeft =
                        cabinClass === '1st'
                          ? train.firstClassAvailable
                          : train.secondClassAvailable;

                      return (
                        <motion.button
                          key={train.id}
                          type="button"
                          initial={{ opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          whileHover={{ y: -3 }}
                          onClick={() => onSelectTrain(train.id)}
                          aria-pressed={isSelected}
                          className={`w-full text-left rounded-[22px] p-5 border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6b3a] ${
                            isSelected
                              ? 'bg-[#0f1712] text-white border-[#0f1712]'
                              : 'bg-[#f2f5f1]/70 hover:bg-[#e7ede5] text-[#0f1712] border-[#0f1712]/10'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`px-2 py-0.5 rounded-lg font-mono text-xs font-bold shrink-0 ${
                                  isSelected
                                    ? 'bg-[#1f2e25] text-[#6ee787]'
                                    : 'bg-[#0f1712] text-white'
                                }`}
                              >
                                {train.badge}
                              </span>
                              <span className="font-display font-semibold text-sm truncate">
                                {train.name}
                              </span>
                            </div>
                            <span
                              className={`font-mono text-xs tabular-nums shrink-0 ${
                                isSelected ? 'text-[#9cb0a2]' : 'text-[#55645a]'
                              }`}
                            >
                              {train.durationLabel}
                            </span>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3">
                            <div>
                              <div className="font-mono text-lg font-bold tabular-nums">
                                {train.departureTime}
                              </div>
                              <div
                                className={`text-xs mt-0.5 ${
                                  isSelected ? 'text-[#a6b8ac]' : 'text-[#55645a]'
                                }`}
                              >
                                {fromStation?.name}
                              </div>
                            </div>

                            <div className="flex-1 flex items-center px-2" aria-hidden="true">
                              <span className="w-2 h-2 rounded-full bg-[#44a862]" />
                              <span className="flex-1 h-px border-t border-dashed border-[#44a862]/60 mx-1" />
                              <i
                                className={`ri-train-line text-sm ${
                                  isSelected ? 'text-[#6ee787]' : 'text-[#1e6b3a]'
                                }`}
                              />
                              <span className="flex-1 h-px border-t border-dashed border-[#44a862]/60 mx-1" />
                              <span className="w-2 h-2 rounded-full border border-[#44a862]" />
                            </div>

                            <div className="text-right">
                              <div className="font-mono text-lg font-bold tabular-nums">
                                {train.arrivalTime}
                              </div>
                              <div
                                className={`text-xs mt-0.5 ${
                                  isSelected ? 'text-[#a6b8ac]' : 'text-[#55645a]'
                                }`}
                              >
                                {toStation?.name}
                              </div>
                            </div>
                          </div>

                          <div
                            className={`mt-4 pt-3.5 border-t flex items-center justify-between gap-3 ${
                              isSelected ? 'border-white/10' : 'border-[#0f1712]/10'
                            }`}
                          >
                            <div
                              className={`text-xs ${
                                isSelected ? 'text-[#a6b8ac]' : 'text-[#55645a]'
                              }`}
                            >
                              {cabinClass === '1st' ? t.firstClass : t.secondClass} · {seatsLeft}{' '}
                              {t.seatsAvailable}
                            </div>
                            <div className="font-mono text-lg sm:text-xl font-bold tabular-nums">
                              {formatCurrency(displayPrice, currency)}
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* RIGHT PANEL: Choose a Seat */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-white rounded-[28px] border border-[#0f1712]/10 p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <div className="text-xs font-mono text-[#55645a] tabular-nums">
                  {selectedDate.day} {selectedDate.month},{' '}
                  {selectedTrain?.departureTime ?? '7:25 AM'}
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0f1712] mt-0.5">
                  {fromStation?.city ?? 'Wroclaw'} — {toStation?.city ?? 'Krakow'}
                </h3>
              </div>
              <div className="text-xs font-mono text-[#1e6b3a] font-semibold">
                {selectedTrain?.code ?? 'IC 6120'}
              </div>
            </div>

            {/* Cabin Class Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {(
                [
                  {
                    id: '1st',
                    label: t.firstClass,
                    seats: selectedTrain?.firstClassAvailable ?? 41,
                    price: selectedTrain?.firstClassPrice ?? 48,
                  },
                  {
                    id: '2nd',
                    label: t.secondClass,
                    seats: selectedTrain?.secondClassAvailable ?? 64,
                    price: selectedTrain?.secondClassPrice ?? 32,
                  },
                ] as { id: CabinClass; label: string; seats: number; price: number }[]
              ).map((cabin) => {
                const active = cabinClass === cabin.id;
                return (
                  <button
                    key={cabin.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onCabinClassChange(cabin.id)}
                    className={`p-4 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a] ${
                      active
                        ? 'bg-[#0f1712] text-white border-[#0f1712]'
                        : 'bg-[#f2f5f1] text-[#0f1712] border-[#0f1712]/10 hover:bg-[#e7ede5]'
                    }`}
                  >
                    <div>
                      <div className="font-display font-bold text-sm">{cabin.label}</div>
                      <div
                        className={`text-xs mt-0.5 ${
                          active ? 'text-[#a6b8ac]' : 'text-[#55645a]'
                        }`}
                      >
                        {cabin.seats} {t.seatsLabel}
                      </div>
                    </div>
                    <div className="font-mono text-base sm:text-lg font-bold tabular-nums">
                      {formatCurrency(cabin.price, currency)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Train Car Number Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <div className="font-display font-bold text-base text-[#0f1712]">
                  {t.carWord} {activeCar.carNumber}
                </div>
                <div className="text-xs text-[#55645a]">
                  {availableSeatsInCar}/{activeCar.seats.length} {t.seatsInCar} ·{' '}
                  {t.carLabels[activeCar.carNumber] ?? activeCar.label}
                </div>
              </div>

              <div className="flex items-center gap-1.5" role="group" aria-label={t.trainCar}>
                {trainCars.map((car) => {
                  const active = car.carNumber === activeCar.carNumber;
                  return (
                    <button
                      key={car.carNumber}
                      type="button"
                      aria-label={`${t.carWord} ${car.carNumber}`}
                      aria-pressed={active}
                      onClick={() => onSelectCar(car.carNumber)}
                      className={`w-10 h-10 rounded-xl font-mono text-sm font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a] ${
                        active
                          ? 'bg-[#0f1712] text-white'
                          : 'bg-[#f2f5f1] text-[#0f1712] hover:bg-[#e7ede5]'
                      }`}
                    >
                      {car.carNumber}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Carriage Seat Grid */}
            <div className="bg-[#f2f5f1] border border-[#0f1712]/10 rounded-3xl p-4 sm:p-5 mb-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs text-[#4c5b51]">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 rounded bg-[#6ee787] border border-[#1e6b3a]/30" />
                    {t.available}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 rounded bg-[#0f1712]" />
                    {t.selected}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 rounded bg-[#d7ded8]" />
                    {t.occupied}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#55645a]">
                  {t.frontOfTrain}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5 sm:gap-3 max-w-md mx-auto">
                {activeCar.seats.map((seat) => {
                  const isSelected = selectedSeatNumber === seat.number;
                  return (
                    <button
                      key={seat.number}
                      type="button"
                      disabled={!seat.isAvailable}
                      aria-label={`${t.seatWord} ${seat.number}, ${
                        seat.isWindow ? t.windowWord : t.aisleWord
                      }, ${
                        seat.isAvailable
                          ? isSelected
                            ? t.selected
                            : t.available
                          : t.occupied
                      }`}
                      aria-pressed={isSelected}
                      onClick={() => onSelectSeat(seat.number)}
                      className={`h-12 rounded-xl font-mono text-sm font-bold tabular-nums flex items-center justify-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6b3a] ${
                        !seat.isAvailable
                          ? 'bg-[#dce2dd] text-[#8b988e] cursor-not-allowed line-through'
                          : isSelected
                          ? 'bg-[#0f1712] text-white ring-2 ring-[#5ce686] scale-[1.03] cursor-pointer'
                          : 'bg-[#6ee787] hover:bg-[#52db70] text-[#0f1712] cursor-pointer'
                      } ${seat.col === 'C' ? 'ml-1.5' : seat.col === 'B' ? 'mr-1.5' : ''}`}
                    >
                      {seat.number}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Additional Options */}
            <div className="mb-6">
              <div className="font-display font-bold text-sm text-[#0f1712] mb-3">
                {t.additionalOptions}
              </div>
              <div className="space-y-2.5">
                {ADDITIONAL_OPTIONS.map((opt) => {
                  const enabled = selectedOptionIds.includes(opt.id);
                  const copy = t.optionTitles[opt.id] ?? {
                    title: opt.title,
                    subtitle: opt.subtitle,
                  };
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => onToggleOption(opt.id)}
                      className={`w-full p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a] ${
                        enabled
                          ? 'bg-[#e7ede5] border-[#1e6b3a]/40'
                          : 'bg-[#f2f5f1]/70 border-[#0f1712]/10 hover:bg-[#e7ede5]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 text-left">
                        <div className="w-10 h-10 rounded-xl bg-white border border-[#0f1712]/10 flex items-center justify-center text-[#0f1712] shrink-0">
                          <i className={`${opt.iconClass} text-lg`} aria-hidden="true" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#0f1712]">
                            {copy.title}
                          </div>
                          <div className="text-xs text-[#55645a]">{copy.subtitle}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-xs sm:text-sm font-bold tabular-nums text-[#0f1712]">
                          +{formatCurrency(opt.price, currency)}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors ${
                            enabled
                              ? 'bg-[#0f1712] border-[#0f1712] text-[#6ee787]'
                              : 'bg-white border-[#0f1712]/20 text-transparent'
                          }`}
                        >
                          <i className="ri-check-line text-sm" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Total & Buy Ticket CTA */}
            <div className="pt-5 border-t border-[#0f1712]/10 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xl sm:text-2xl font-extrabold tabular-nums text-[#0f1712]">
                  {formatCurrency(totalPrice, currency, true)}
                </div>
                <div className="text-xs text-[#55645a] mt-0.5">
                  {tripType === 'round-trip' ? t.roundTripLabel : t.ticketSingular} ·{' '}
                  {selectedSeatNumber !== null
                    ? `${t.carWord} ${activeCar.carNumber}, ${t.seatWord} ${selectedSeatNumber}`
                    : t.chooseSeatHint}
                </div>
              </div>

              <button
                type="button"
                disabled={!canProceedCheckout}
                onClick={onOpenCheckout}
                className="px-6 py-3.5 rounded-2xl bg-[#5ce686] hover:bg-[#4ad875] disabled:bg-[#dce2dd] disabled:text-[#7c887f] disabled:cursor-not-allowed text-[#0f1712] font-display font-bold text-sm transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6b3a]"
              >
                {t.buyTicket}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
