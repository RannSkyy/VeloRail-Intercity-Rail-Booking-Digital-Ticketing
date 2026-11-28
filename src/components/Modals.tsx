import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { UI_COPY } from '../constants/translations';
import {
  CabinClass,
  CheckoutFormValues,
  CurrencyCode,
  Language,
  Station,
  Ticket,
  TrainService,
  TripType,
} from '../types/rail';
import { formatCurrency, validateCheckoutForm } from '../utils/booking';

interface CheckoutModalProps {
  open: boolean;
  language: Language;
  currency: CurrencyCode;
  onClose: () => void;
  train: TrainService | undefined;
  fromStation: Station | undefined;
  toStation: Station | undefined;
  dateLabel: string;
  carNumber: number;
  seatNumber: number | null;
  cabinClass: CabinClass;
  tripType: TripType;
  extrasLabels: string[];
  totalPrice: number;
  onConfirmPurchase: (values: CheckoutFormValues) => void;
}

export function CheckoutModal({
  open,
  language,
  currency,
  onClose,
  train,
  fromStation,
  toStation,
  dateLabel,
  carNumber,
  seatNumber,
  cabinClass,
  tripType,
  extrasLabels,
  totalPrice,
  onConfirmPurchase,
}: CheckoutModalProps) {
  const m = UI_COPY[language].modals;
  const b = UI_COPY[language].booking;

  const [values, setValues] = useState<CheckoutFormValues>({
    passengerName: 'Jasper Collins',
    passengerEmail: 'jasper.collins@velorail.eu',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CheckoutFormValues, string>>
  >({});
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(values, language);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onConfirmPurchase(values);
    }, 350);
  };

  return (
    <AnimatePresence>
      {open && train && seatNumber !== null ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0f1712]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-[28px] border border-[#0f1712]/10 p-6 sm:p-7 shadow-xl"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <h3
                  id="checkout-modal-title"
                  className="font-display font-bold text-xl text-[#0f1712]"
                >
                  {m.checkoutTitle}
                </h3>
                <p className="text-xs text-[#55645a] mt-0.5">
                  {train.name} · {dateLabel}
                </p>
              </div>
              <button
                type="button"
                aria-label={m.close}
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-[#f2f5f1] hover:bg-[#e7ede5] flex items-center justify-center text-[#0f1712] cursor-pointer"
              >
                <i className="ri-close-line text-lg" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#f2f5f1] border border-[#0f1712]/10 mb-5 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#55645a]">{m.routeLabel}</span>
                <span className="font-semibold text-[#0f1712]">
                  {fromStation?.city} → {toStation?.city}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#55645a]">{m.assignmentLabel}</span>
                <span className="font-mono font-semibold text-[#0f1712]">
                  {cabinClass === '1st' ? b.firstClass : b.secondClass} · {b.carWord}{' '}
                  {carNumber} · {b.seatWord} {seatNumber}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#55645a]">{m.journeyLabel}</span>
                <span className="text-[#0f1712]">
                  {tripType === 'round-trip' ? b.roundTrip : b.oneWay}
                  {extrasLabels.length > 0 ? ` · ${extrasLabels.join(', ')}` : ''}
                </span>
              </div>
              <div className="pt-2 border-t border-[#0f1712]/10 flex items-center justify-between">
                <span className="font-semibold text-[#0f1712]">{m.totalFare}</span>
                <span className="font-mono text-xl font-extrabold tabular-nums text-[#1e6b3a]">
                  {formatCurrency(totalPrice, currency, true)}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="checkout-passenger-name"
                  className="block text-xs font-semibold text-[#0f1712] mb-1.5"
                >
                  {m.passengerName}
                </label>
                <input
                  id="checkout-passenger-name"
                  type="text"
                  value={values.passengerName}
                  onChange={(e) => {
                    setValues({ ...values, passengerName: e.target.value });
                    if (errors.passengerName)
                      setErrors({ ...errors, passengerName: undefined });
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[#f2f5f1] border border-[#0f1712]/15 text-sm text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a]"
                />
                {errors.passengerName ? (
                  <p className="mt-1 text-xs text-[#b91c1c]" role="alert">
                    {errors.passengerName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="checkout-passenger-email"
                  className="block text-xs font-semibold text-[#0f1712] mb-1.5"
                >
                  {m.passengerEmail}
                </label>
                <input
                  id="checkout-passenger-email"
                  type="email"
                  value={values.passengerEmail}
                  onChange={(e) => {
                    setValues({ ...values, passengerEmail: e.target.value });
                    if (errors.passengerEmail)
                      setErrors({ ...errors, passengerEmail: undefined });
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[#f2f5f1] border border-[#0f1712]/15 text-sm text-[#0f1712] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b3a]"
                />
                {errors.passengerEmail ? (
                  <p className="mt-1 text-xs text-[#b91c1c]" role="alert">
                    {errors.passengerEmail}
                  </p>
                ) : null}
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-3 rounded-xl bg-[#f2f5f1] hover:bg-[#e7ede5] text-xs font-semibold text-[#0f1712] cursor-pointer"
                >
                  {m.cancel}
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#5ce686] hover:bg-[#4ad875] text-[#0f1712] font-display font-bold text-sm transition-colors cursor-pointer"
                >
                  {processing ? (
                    <>
                      <i className="ri-loader-4-line animate-spin" aria-hidden="true" />
                      <span>{m.issuing}</span>
                    </>
                  ) : (
                    <>
                      <span>{m.issuePass}</span>
                      <i className="ri-check-line" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

interface StationDeparturesModalProps {
  station: Station | null;
  language: Language;
  onClose: () => void;
  onBookFromStation: (stationId: string) => void;
}

export function StationDeparturesModal({
  station,
  language,
  onClose,
  onBookFromStation,
}: StationDeparturesModalProps) {
  const m = UI_COPY[language].modals;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && station) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [station, onClose]);

  return (
    <AnimatePresence>
      {station ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="station-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0f1712]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-[28px] border border-[#0f1712]/10 p-6 sm:p-7 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="font-mono text-xs font-bold text-[#1e6b3a]">
                  {station.code} · {station.platforms} {m.platformsWord}
                </div>
                <h3
                  id="station-modal-title"
                  className="font-display font-bold text-2xl text-[#0f1712] mt-0.5"
                >
                  {station.name}
                </h3>
                <p className="text-xs text-[#55645a] mt-0.5">{station.address}</p>
              </div>
              <button
                type="button"
                aria-label="Close station departures"
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-[#f2f5f1] hover:bg-[#e7ede5] flex items-center justify-center text-[#0f1712] cursor-pointer"
              >
                <i className="ri-close-line text-lg" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2.5 mb-6">
              {station.nextDepartures.map((dep) => (
                <div
                  key={`${dep.trainCode}-${dep.time}`}
                  className="p-3.5 rounded-2xl bg-[#f2f5f1] border border-[#0f1712]/10 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-mono text-xs font-bold text-[#0f1712]">
                      {dep.time} · {dep.trainCode}
                    </div>
                    <div className="text-sm font-semibold text-[#0f1712] mt-0.5">
                      → {dep.destination}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-semibold text-[#1e6b3a]">{dep.status}</div>
                    <div className="text-xs text-[#55645a]">{dep.platform}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-[#f2f5f1] text-xs font-semibold text-[#0f1712] cursor-pointer"
              >
                {m.close}
              </button>
              <button
                type="button"
                onClick={() => {
                  onBookFromStation(station.id);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0f1712] hover:bg-[#1e6b3a] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {m.departFrom} {station.city}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

interface TicketPreviewModalProps {
  ticket: Ticket | null;
  language: Language;
  currency: CurrencyCode;
  onClose: () => void;
  onDownload: (ticket: Ticket) => void;
}

export function TicketPreviewModal({
  ticket,
  language,
  currency,
  onClose,
  onDownload,
}: TicketPreviewModalProps) {
  const m = UI_COPY[language].modals;
  const tr = UI_COPY[language].trips;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ticket) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ticket, onClose]);

  return (
    <AnimatePresence>
      {ticket ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0f1712]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-[28px] border border-[#0f1712]/10 p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3
                id="preview-modal-title"
                className="font-display font-bold text-lg text-[#0f1712]"
              >
                {m.previewTitle}
              </h3>
              <button
                type="button"
                aria-label={m.close}
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-[#f2f5f1] flex items-center justify-center text-[#0f1712] cursor-pointer"
              >
                <i className="ri-close-line text-lg" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#f2f5f1] border border-[#0f1712]/10 space-y-2.5 text-sm">
              <div className="font-mono text-xs font-bold text-[#1e6b3a]">
                {ticket.reference}
              </div>
              <div className="font-display font-bold text-lg text-[#0f1712]">
                {ticket.passengerName}
              </div>
              <div className="text-xs text-[#4c5b51]">
                {ticket.fromStation} ({ticket.departureTime}) → {ticket.toStation} (
                {ticket.arrivalTime})
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#0f1712]/10 font-mono text-xs">
                <div>
                  <span className="text-[#55645a] block">{tr.train}</span>
                  <strong>{ticket.trainCode}</strong>
                </div>
                <div>
                  <span className="text-[#55645a] block">{tr.trainCar}</span>
                  <strong>{ticket.carNumber}</strong>
                </div>
                <div>
                  <span className="text-[#55645a] block">{tr.seat}</span>
                  <strong>{ticket.seatNumber}</strong>
                </div>
              </div>
              <div className="pt-2 border-t border-[#0f1712]/10 flex justify-between text-xs">
                <span className="text-[#55645a]">
                  {m.addonsLabel}:{' '}
                  {ticket.extras.length ? ticket.extras.join(', ') : m.noneLabel}
                </span>
                <strong className="font-mono">
                  {formatCurrency(ticket.totalPrice, currency, true)}
                </strong>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl bg-[#f2f5f1] hover:bg-[#e7ede5] text-xs font-semibold text-[#0f1712] cursor-pointer"
              >
                {m.printView}
              </button>
              <button
                type="button"
                onClick={() => onDownload(ticket)}
                className="px-5 py-2.5 rounded-xl bg-[#5ce686] hover:bg-[#4ad875] text-xs font-bold text-[#0f1712] cursor-pointer"
              >
                {m.downloadFile}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

interface ConfirmArchiveModalProps {
  ticket: Ticket | null;
  language: Language;
  onClose: () => void;
  onConfirmArchive: (ticketId: string) => void;
}

export function ConfirmArchiveModal({
  ticket,
  language,
  onClose,
  onConfirmArchive,
}: ConfirmArchiveModalProps) {
  const m = UI_COPY[language].modals;

  return (
    <AnimatePresence>
      {ticket ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0f1712]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-[24px] border border-[#0f1712]/10 p-6 shadow-xl"
          >
            <h3
              id="archive-modal-title"
              className="font-display font-bold text-lg text-[#0f1712]"
            >
              {m.archiveTitle}
            </h3>
            <p className="text-sm text-[#435248] mt-2">
              <span className="font-mono font-semibold">{ticket.reference}</span> (
              {ticket.fromCity} → {ticket.toCity}) {m.archiveDesc}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-[#f2f5f1] text-xs font-semibold text-[#0f1712] cursor-pointer"
              >
                {m.keepActive}
              </button>
              <button
                type="button"
                onClick={() => {
                  onConfirmArchive(ticket.id);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0f1712] hover:bg-[#b91c1c] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {m.archiveBtn}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
