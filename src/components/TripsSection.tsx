import { useMemo } from 'react';
import { motion } from 'motion/react';
import { UI_COPY } from '../constants/translations';
import { CurrencyCode, Language, Ticket } from '../types/rail';
import { formatCurrency } from '../utils/booking';
import { SplitTextHeading } from './SplitTextHeading';

interface TripsSectionProps {
  language: Language;
  currency: CurrencyCode;
  upcomingTickets: Ticket[];
  selectedTicketId: string;
  onSelectTicket: (id: string) => void;
  onDownloadTicket: (ticket: Ticket) => void;
  onPreviewTicket: (ticket: Ticket) => void;
  onRequestCancelTicket: (ticket: Ticket) => void;
  onJumpToBook: () => void;
}

function BoardingBarcode({ seed }: { seed: string }) {
  const cells = useMemo(() => {
    const grid: boolean[] = [];
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    for (let i = 0; i < 168; i++) {
      hash ^= i + 31;
      hash = Math.imul(hash, 16777619);
      grid.push((hash >>> 0) % 10 > 4);
    }
    return grid;
  }, [seed]);

  return (
    <div
      className="flex items-center justify-center gap-2 py-2"
      aria-label={`Digital boarding barcode for reference ${seed}`}
    >
      <div className="flex items-stretch gap-1 h-12">
        <span className="w-1 bg-[#0f1712]" />
        <span className="w-0.5 bg-[#0f1712]" />
        <span className="w-1.5 bg-[#0f1712]" />
      </div>

      <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-[1.5px] bg-white p-1">
        {cells.map((filled, idx) => (
          <span
            key={idx}
            className={`w-[5px] h-[5px] ${filled ? 'bg-[#0f1712]' : 'bg-transparent'}`}
          />
        ))}
      </div>

      <div className="flex items-stretch gap-1 h-12">
        <span className="w-1.5 bg-[#0f1712]" />
        <span className="w-0.5 bg-[#0f1712]" />
        <span className="w-1 bg-[#0f1712]" />
      </div>
    </div>
  );
}

export function TripsSection({
  language,
  currency,
  upcomingTickets,
  selectedTicketId,
  onSelectTicket,
  onDownloadTicket,
  onPreviewTicket,
  onRequestCancelTicket,
  onJumpToBook,
}: TripsSectionProps) {
  const t = UI_COPY[language].trips;
  const b = UI_COPY[language].booking;
  const activeTicket =
    upcomingTickets.find((tk) => tk.id === selectedTicketId) ?? upcomingTickets[0];

  return (
    <section
      id="trips"
      className="py-14 sm:py-20 bg-[#e7ede5]/55 border-b border-[#0f1712]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        {upcomingTickets.length === 0 ? (
          <div className="bg-white rounded-[28px] border border-[#0f1712]/10 p-10 text-center max-w-2xl mx-auto">
            <i className="ri-ticket-line text-4xl text-[#55645a]" aria-hidden="true" />
            <h3 className="font-display font-bold text-xl text-[#0f1712] mt-3">
              {t.emptyTitle}
            </h3>
            <p className="text-sm text-[#4c5b51] mt-1.5">{t.emptyDesc}</p>
            <button
              type="button"
              onClick={onJumpToBook}
              className="mt-5 px-6 py-3 rounded-xl bg-[#0f1712] hover:bg-[#1e6b3a] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.bookBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Dark Obsidian Boarding Pass Frame */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 bg-[#0f1712] text-white rounded-[30px] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <div className="text-xs text-[#9cb0a2] font-mono tabular-nums">
                    {activeTicket.dateLabel}
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-0.5">
                    {activeTicket.fromCity} — {activeTicket.toCity}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#6ee787] font-semibold">
                  {t.upcomingBadge}
                </span>
              </div>

              {/* White Perforated Ticket Stub */}
              <div className="bg-white text-[#0f1712] rounded-[24px] p-6 ticket-notch-left ticket-notch-right">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#55645a]">{t.passenger}</div>
                    <div className="font-display font-bold text-xl text-[#0f1712] mt-0.5">
                      {activeTicket.passengerName}
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#1e6b3a]">
                    {activeTicket.cabinClass === '1st' ? b.firstClass : b.secondClass}
                  </span>
                </div>

                {/* Timeline */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-mono text-[#55645a] tabular-nums mb-2">
                    <span>{activeTicket.departureTime}</span>
                    <span className="font-semibold text-[#0f1712]">
                      {activeTicket.durationLabel}
                    </span>
                    <span>{activeTicket.arrivalTime}</span>
                  </div>

                  <div className="flex items-center mb-3" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0f1712]" />
                    <span className="flex-1 h-0.5 bg-[#0f1712]" />
                    <i className="ri-train-fill text-base text-[#0f1712] mx-1.5" />
                    <span className="flex-1 h-px border-t border-dashed border-[#0f1712]/40" />
                    <span className="w-2.5 h-2.5 rounded-full border-2 border-[#0f1712]" />
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-display font-bold text-lg text-[#0f1712]">
                        {activeTicket.fromCity}
                      </div>
                      <div className="text-xs text-[#55645a]">
                        {activeTicket.fromStation}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display font-bold text-lg text-[#0f1712]">
                        {activeTicket.toCity}
                      </div>
                      <div className="text-xs text-[#55645a]">
                        {activeTicket.toStation}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-dashed border-[#0f1712]/15">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs text-[#55645a]">{t.bookingRef}</div>
                      <div className="font-mono text-lg font-extrabold tracking-wide text-[#0f1712] mt-0.5 tabular-nums">
                        {activeTicket.reference}
                      </div>
                    </div>
                    <div className="font-mono text-base font-bold text-[#1e6b3a] tabular-nums">
                      {formatCurrency(activeTicket.totalPrice, currency, true)}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3 text-center bg-[#f2f5f1] rounded-2xl p-3">
                    <div>
                      <div className="text-[11px] text-[#55645a]">{t.trainCar}</div>
                      <div className="font-mono text-lg font-bold tabular-nums text-[#0f1712]">
                        {activeTicket.carNumber}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#55645a]">{t.train}</div>
                      <div className="font-mono text-lg font-bold tabular-nums text-[#0f1712]">
                        {activeTicket.trainCode}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#55645a]">{t.seat}</div>
                      <div className="font-mono text-lg font-bold tabular-nums text-[#0f1712]">
                        {activeTicket.seatNumber}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-dashed border-[#0f1712]/20 overflow-hidden">
                  <BoardingBarcode seed={activeTicket.reference} />
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onDownloadTicket(activeTicket)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-[#5ce686] hover:bg-[#4ad875] text-[#0f1712] font-display font-bold text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5ce686]"
                >
                  <i className="ri-download-2-line text-lg" aria-hidden="true" />
                  <span>{t.downloadPdf}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onPreviewTicket(activeTicket)}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-[#1d2c22] hover:bg-[#273c2e] text-white font-semibold text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <i className="ri-printer-line text-base" aria-hidden="true" />
                  <span>{t.preview}</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column: Active Trips Switcher */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white rounded-[28px] border border-[#0f1712]/10 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#0f1712]">
                      {t.activeReservations} ({upcomingTickets.length})
                    </h3>
                    <p className="text-xs text-[#55645a] mt-0.5">
                      {t.selectInspectHint}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onJumpToBook}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f2f5f1] hover:bg-[#e7ede5] text-xs font-semibold text-[#0f1712] transition-colors cursor-pointer"
                  >
                    <i className="ri-add-line text-sm" aria-hidden="true" />
                    <span>{t.newTrip}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {upcomingTickets.map((ticket) => {
                    const isSelected = ticket.id === activeTicket.id;
                    return (
                      <motion.div
                        key={ticket.id}
                        whileHover={{ y: -2 }}
                        className={`p-4 rounded-2xl border transition-colors ${
                          isSelected
                            ? 'bg-[#e7ede5] border-[#1e6b3a]/40'
                            : 'bg-[#f2f5f1]/60 border-[#0f1712]/10 hover:bg-[#e7ede5]/50'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => onSelectTicket(ticket.id)}
                            className="text-left flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1e6b3a] rounded"
                          >
                            <div className="font-mono text-xs text-[#1e6b3a] font-semibold tabular-nums">
                              {ticket.reference} · {ticket.dateLabel}
                            </div>
                            <div className="font-display font-bold text-base text-[#0f1712] mt-0.5">
                              {ticket.fromStation} → {ticket.toStation}
                            </div>
                            <div className="text-xs text-[#4c5b51] mt-1">
                              {ticket.passengerName} · {t.trainCar} {ticket.carNumber},{' '}
                              {t.seat} {ticket.seatNumber} ·{' '}
                              {formatCurrency(ticket.totalPrice, currency, true)}
                            </div>
                          </button>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onSelectTicket(ticket.id)}
                              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#0f1712] text-white'
                                  : 'bg-white border border-[#0f1712]/15 text-[#0f1712] hover:bg-[#0f1712] hover:text-white'
                              }`}
                            >
                              {isSelected ? t.viewing : t.inspect}
                            </button>

                            <button
                              type="button"
                              aria-label={`Archive trip ${ticket.reference}`}
                              onClick={() => onRequestCancelTicket(ticket)}
                              className="w-9 h-9 rounded-xl bg-white border border-[#0f1712]/15 text-[#55645a] hover:text-[#b91c1c] hover:border-[#b91c1c]/30 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <i className="ri-archive-line text-sm" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
